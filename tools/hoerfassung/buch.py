"""Hörbuch eines Spielbuchs im Batch-Verfahren vertonen.
  python3 tools/hoerfassung/buch.py HOERTEXTE.json AUSGABEORDNER [STATUSDATEI]
HOERTEXTE.json: {levelId: {szene, aufloesung, szeneTeile: [{s, t, stil?}], aufloesungTeile: [...]}} (ohne Teile liest der Erzähler) (buecher/<buch>/hoertexte.json)
Ausgabe: <levelId>_szene.m4a / _aufloesung.m4a (AAC mono 48 kbit/s). Besetzung laut knowledge/claude/hoerfassung-stimmen-v0.1.md."""
import hashlib, json, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts

STIMMEN = {'Erzähler': 'Charon', 'Arronax': 'Iapetus', 'Conseil': 'Umbriel', 'Ned': 'Algenib', 'Nemo': 'Alnilam', 'Neben': 'Orus'}


def main(quelle, ziel, statusdatei='/tmp/buch-batch.json', zeichen_je_batch=15000):
    d = json.load(open(quelle, encoding='utf-8'))
    os.makedirs(ziel, exist_ok=True)
    index_pfad = os.path.join(ziel, 'index.json')
    index = json.load(open(index_pfad)) if os.path.exists(index_pfad) else {}
    status = json.load(open(statusdatei)) if os.path.exists(statusdatei) else {'batches': [], 'jobs': {}}
    if not status['batches']:
        gruppen, akt, laenge = [], [], 0
        for lid, v in d.items():
            for teil in ('szene', 'aufloesung'):
                T = v.get(teil + 'Teile') or ([{'s': 'Erzähler', 't': v[teil]}] if v.get(teil) else None)
                if not T: continue  # ohne Teile: reiner Erzähltext
                turns = [(x['s'], x['t']) for x in T]
                h = hashlib.sha1(json.dumps([turns, STIMMEN, tts.MODELL], ensure_ascii=False).encode()).hexdigest()[:12]
                datei = f'{lid}_{teil}.m4a'
                if index.get(datei, {}).get('hash') == h and os.path.exists(os.path.join(ziel, datei)): continue
                j = {'id': f'{lid}_{teil}', 'turns': turns, 'stimmen': STIMMEN}
                status['jobs'][j['id']] = {'datei': datei, 'hash': h, 'schluessel': [k for k, _ in tts.batch_auftraege([j])]}
                akt.append(j); laenge += sum(len(t) for _, t in turns)
                if laenge > zeichen_je_batch: gruppen.append(akt); akt, laenge = [], 0
        if akt: gruppen.append(akt)
        for i, g in enumerate(gruppen):
            status['batches'].append({'name': tts.batch_senden(tts.batch_auftraege(g), f'buch-{i}'), 'fertig': False})
        json.dump(status, open(statusdatei, 'w'))
        print(len(status['jobs']), 'Abschnitte in', len(gruppen), 'Batches')
    tokens, puffer = 0, {}
    while not all(b['fertig'] for b in status['batches']):
        for b in status['batches']:
            if b['fertig']: continue
            r, zustand, _ = tts.batch_status(b['name'])
            if zustand not in ('BATCH_STATE_SUCCEEDED', 'BATCH_STATE_FAILED', 'BATCH_STATE_CANCELLED', 'BATCH_STATE_EXPIRED'): continue
            ok, fehler, tok = tts.batch_ergebnisse(r); tokens += tok; puffer.update(ok); b['fertig'] = True
            print(b['name'], zustand, len(ok), 'ok', len(fehler), 'Fehler', list(fehler.items())[:2], flush=True)
            for jid, j in status['jobs'].items():
                if j.get('erledigt') or not all(k in puffer for k in j['schluessel']): continue
                sek = tts.zusammenfuegen([(k.split('|')[2], puffer[k]) for k in j['schluessel']], os.path.join(ziel, j['datei']), codec='m4a')
                index[j['datei']] = {'hash': j['hash'], 'sek': sek}; j['erledigt'] = True
            json.dump(status, open(statusdatei, 'w')); json.dump(index, open(index_pfad, 'w'), indent=0)
        time.sleep(45)
    print(f'Tokens: {tokens} ≈ {tokens * 4.5 / 1e6:.2f} $ (Batch bis 31.12.2026)')
    print('nicht fertig:', [k for k, j in status['jobs'].items() if not j.get('erledigt')])


if __name__ == '__main__':
    main(*sys.argv[1:4])
