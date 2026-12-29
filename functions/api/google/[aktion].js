/* Google-Verbindung dauerhaft halten (Cloudflare Pages Function, läuft auf dem Server, nicht im Spiel).
   GET  /api/google/verbinden   → weiter zur Google-Anmeldung
   GET  /api/google/rueckkehr   → Google schickt hierher zurück; die Dauer-Erlaubnis kommt verschlüsselt in ein Cookie
   POST /api/google/erneuern    → neue kurze Erlaubnis (rund 1 Stunde) für den Browser
   POST /api/google/trennen     → Cookie löschen (Gerät abmelden; andere Geräte bleiben verbunden)
   Der Server speichert nichts. Der Spielstand läuft nicht hierüber, sondern direkt vom Gerät zu Google Drive.
   Nötig im Cloudflare-Projekt: Geheimnis GOOGLE_CLIENT_SECRET. Daraus wird auch der Schlüssel für das Cookie abgeleitet;
   wird das Geheimnis ersetzt, müssen sich alle Spieler einmal neu verbinden. Einrichtung: LIESMICH.md. */
const CLIENT_ID = '891249767746-gh4boaidggb433q0q95atbf4rr683mtq.apps.googleusercontent.com';
const SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const PFAD = '/api/google';
const DAUER = 'ws_google', VORGANG = 'ws_vorgang';
const TAGE_400 = 400 * 86400; // längste Laufzeit, die Browser für Cookies zulassen; jede Erneuerung verlängert sie

const cookie = (name, wert, alter, same) => `${name}=${wert}; Path=${PFAD}; Max-Age=${alter}; HttpOnly; Secure; SameSite=${same}`;
const lesen = (anfrage, name) => {
  for (const teil of (anfrage.headers.get('Cookie') || '').split(';')) {
    const i = teil.indexOf('='); if (teil.slice(0, i).trim() === name) return teil.slice(i + 1).trim();
  }
  return null;
};
const antwort = (status, inhalt, cookies = []) => {
  const h = new Headers({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  cookies.forEach(c => h.append('Set-Cookie', c));
  return new Response(JSON.stringify(inhalt), { status, headers: h });
};
const weiter = (ziel, cookies = []) => {
  const h = new Headers({ Location: ziel, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' });
  cookies.forEach(c => h.append('Set-Cookie', c));
  return new Response(null, { status: 302, headers: h });
};

const zuText = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const zuBytes = text => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), z => z.charCodeAt(0));
async function schluessel(geheimnis) {
  const roh = await crypto.subtle.importKey('raw', new TextEncoder().encode(geheimnis), 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(), info: new TextEncoder().encode('wunderstube google-cookie v1') },
    roh, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function verschluesseln(text, geheimnis) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await schluessel(geheimnis), new TextEncoder().encode(text)));
  return zuText(iv) + '.' + zuText(c);
}
async function entschluesseln(wert, geheimnis) {
  try {
    const [iv, c] = wert.split('.').map(zuBytes);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await schluessel(geheimnis), c));
  } catch (e) { return null; } // verändert oder mit altem Geheimnis verschlüsselt
}
async function google(felder, geheimnis) {
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(Object.assign({ client_id: CLIENT_ID, client_secret: geheimnis }, felder)).toString() });
  let j = {}; try { j = await r.json(); } catch (e) { /* keine lesbare Antwort */ }
  return { ok: r.ok, j };
}

export async function onRequest({ request, env, params }) {
  const url = new URL(request.url), geheimnis = (env.GOOGLE_CLIENT_SECRET || '').trim(), aktion = params.aktion, art = request.method;
  const zurueck = `${url.origin}${PFAD}/rueckkehr`;

  if (art === 'GET' && aktion === 'verbinden') {
    if (!geheimnis) return weiter('/#google=fehler');
    const vorgang = zuText(crypto.getRandomValues(new Uint8Array(24)));
    const ziel = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    // access_type=offline + prompt=consent: nur so gibt Google sicher eine Dauer-Erlaubnis heraus
    ziel.search = new URLSearchParams({ client_id: CLIENT_ID, redirect_uri: zurueck, response_type: 'code', scope: SCOPE, access_type: 'offline', prompt: 'consent', state: vorgang }).toString();
    return weiter(ziel.href, [cookie(VORGANG, vorgang, 900, 'Lax')]);
  }

  if (art === 'GET' && aktion === 'rueckkehr') {
    const weg = cookie(VORGANG, '', 0, 'Lax'), vorgang = lesen(request, VORGANG);
    const ende = (grund, mehr = []) => weiter('/#google=' + grund, [weg, ...mehr]);
    if (!geheimnis || !vorgang || vorgang !== url.searchParams.get('state')) return ende('fehler');
    if (url.searchParams.get('error')) return ende(url.searchParams.get('error') === 'access_denied' ? 'abgebrochen' : 'fehler');
    const { ok, j } = await google({ grant_type: 'authorization_code', code: url.searchParams.get('code') || '', redirect_uri: zurueck }, geheimnis);
    // schluessel: GOOGLE_CLIENT_SECRET stimmt nicht; schluessel-form: sieht nicht wie ein Google-Schlüssel aus (z. B. verdeckt mit Sternchen kopiert)
    if (!ok) { console.log('Google lehnt den Code ab:', j.error); return ende(j.error === 'invalid_client' ? (/^GOCSPX-[\w-]{20,}$/.test(geheimnis) ? 'schluessel' : 'schluessel-form') : 'fehler'); }
    if (!(j.scope || '').split(' ').includes(SCOPE)) return ende('ohne-ordner');
    if (!j.refresh_token) return ende('fehler');
    return ende('verbunden', [cookie(DAUER, await verschluesseln(j.refresh_token, geheimnis), TAGE_400, 'Strict')]);
  }

  if (art === 'POST' && (aktion === 'erneuern' || aktion === 'trennen')) {
    // Nur das Spiel selbst darf fragen (fremde Seiten können diesen Kopf nicht setzen, dazu SameSite=Strict)
    if (request.headers.get('X-Requested-With') !== 'Wunderstube' || request.headers.get('Origin') !== url.origin) return antwort(403, { fehler: 'verboten' });
    const weg = cookie(DAUER, '', 0, 'Strict');
    if (aktion === 'trennen') return antwort(200, { ok: true }, [weg]);
    if (!geheimnis) return antwort(503, { fehler: 'nicht_eingerichtet' });
    const wert = lesen(request, DAUER), dauer = wert && await entschluesseln(wert, geheimnis);
    if (!dauer) return antwort(401, { fehler: 'neu_verbinden' }, wert ? [weg] : []);
    const { ok, j } = await google({ grant_type: 'refresh_token', refresh_token: dauer }, geheimnis);
    if (!ok) {
      if (j.error === 'invalid_grant') return antwort(401, { fehler: 'neu_verbinden' }, [weg]); // Zugriff entzogen oder abgelaufen
      console.log('Google erneuert nicht:', j.error); return antwort(502, { fehler: 'google' });
    }
    return antwort(200, { token: j.access_token, gueltig: j.expires_in || 3600 },
      [cookie(DAUER, await verschluesseln(j.refresh_token || dauer, geheimnis), TAGE_400, 'Strict')]);
  }
  return antwort(404, { fehler: 'unbekannt' });
}
