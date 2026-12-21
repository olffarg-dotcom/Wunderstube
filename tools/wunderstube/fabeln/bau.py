import json,re,sys
import os
Q=os.path.join(os.path.dirname(os.path.abspath(__file__)),'quellen')+'/'
pg=Q; gr=Q
def entdashes(t): return t.replace('--','—')
def prosa(t):
    ps=[re.sub(r'\s*\n\s*',' ',p.strip()) for p in re.split(r'\n\s*\n',t) if p.strip()]
    ps=[re.sub(r' {2,}',' ',p) for p in ps]
    return entdashes('\n\n'.join(ps))
def vers(t):
    t=re.sub(r'\n-{4}\n','\n* * *\n',t)
    ls=[re.sub(r' {2,}',' ',l.rstrip()) for l in t.split('\n')]
    return entdashes(re.sub(r'\n{3,}','\n\n','\n'.join(ls)).strip())
# Lessing
L={o['titel']:o for o in json.load(open(pg+'lessing.json',encoding='utf-8'))}
raus={'Die Geschichte des alten Wolfs','Der Esel und der Wolf'}
fix={'"Un du,':'"Und du,','antworibete':'antwortete'}
lessing=[]
for t,o in L.items():
    if t in raus: continue
    x=o['text']
    for a,b in fix.items(): x=x.replace(a,b)
    lessing.append({'titel':t,'autor':'Gotthold Ephraim Lessing','quelle':'Fabeln. Drei Bücher, 1759 · Text: Projekt Gutenberg Nr. 9375','text':prosa(x)})
# Gellert
G={o['titel']:o for o in json.load(open(pg+'gellert.json',encoding='utf-8'))}
gw=['Der Tanzbär','Das Pferd und die Bremse','Der Blinde und der Lahme','Das Heupferd, oder der Grashüpfer','Das Pferd und der Esel','Der Kuckuck','Die Nachtigall und der Kuckuck','Das Kutschpferd','Die junge Ente','Der Zeisig','Das Land der Hinkenden','Das Kartenhaus']
gellert=[{'titel':t,'autor':'Christian Fürchtegott Gellert','quelle':'Fabeln und Erzählungen, 1746–48 · Text: Projekt Gutenberg Nr. 9335','text':vers(G[t]['text'])} for t in gw]
# Grimm
grimm=[]
for o in json.load(open(gr+'grimm2.json',encoding='utf-8')):
    if o['titel'] in ('Die Brosamen auf dem Tisch','Lieb und Leid theilen'): continue
    grimm.append({'titel':o['titel'],'autor':'Brüder Grimm','quelle':f"Kinder- und Haus-Märchen, {o['band']}, 7. Aufl. 1857, S. {o['seiten']} · Text: Wikisource",'text':o['text']})
# Max und Moritz
s=open(pg+'max-und-moritz-pg17161.txt',encoding='utf-8').read().replace('\r','')
s=s.split('_VORWORT._')[1].split('*** END OF')[0]
s=s.replace('Alles fliegt in [im] Pulverblitz.','Alles fliegt im Pulverblitz.')
s=s.replace("»Danke, wohl bekomm' es euch!« --\n[»Danke,« - »wohl bekomm' es euch!« --]","»Danke,« - »wohl bekomm' es euch!« --")
s=re.sub(r'\n\[Illustration:[^\]]*\]\n','\n',s)
assert '[' not in s, re.findall(r'.*\[.*',s)
teile=re.split(r'\n_([^_\n]+)_\n',s)
namen=['Vorwort']+teile[1::2]; texte=teile[0::2]
mm=[]
for n,t in zip(namen,texte):
    n=n.strip().rstrip('.')
    n={'SCHLUSS':'Schluß'}.get(n,n)
    mm.append({'titel':'Max und Moritz – '+n,'autor':'Wilhelm Busch','quelle':'Max und Moritz. Eine Bubengeschichte in sieben Streichen, 1865 · 53. Aufl. München 1906 · Text: Projekt Gutenberg Nr. 17161','text':vers(t)})
print(len(lessing),len(gellert),len(grimm),len(mm),[m['titel'] for m in mm])
# Reihenfolge: kurze zuerst, Autoren abwechselnd; Max und Moritz zusammenhängend ab Seite 41
k=lambda e:len(e['text'])
lessing.sort(key=k); grimm.sort(key=k); gellert.sort(key=k)
n_l=80-len(mm)-len(grimm)-len(gellert)
lessing_rest=lessing[n_l:]
lessing=lessing[:n_l]
pools=[lessing,grimm,lessing,gellert]
rest=[];i=0
while any(pools):
    p=pools[i%4]
    if p: rest.append(p.pop(0))
    i+=1
alle=rest[:40]+mm+rest[40:]
assert len(alle)==80,len(alle)
# Seiten 81–120 (für die Spiele 9–12). Reihenfolge der Seiten 1–80 bleibt unverändert.
gw2=['Die Guttat','Der gütige Besuch','Der junge Prinz','Der Tod der Fliege und der Mücke','Der Knabe','Der Bettler','Der Wuchrer','Der junge Gelehrte','Die Ente','Der Lügner','Der Affe','Die Spinne','Der Reisende','Der gute Rat','Der Maler']
gellert2=[{'titel':t,'autor':'Christian Fürchtegott Gellert','quelle':'Fabeln und Erzählungen, 1746–48 · Text: Projekt Gutenberg Nr. 9335','text':vers(G[t]['text'])} for t in gw2]
grimm2=[]
for o in json.load(open(gr+'grimm_neu.json',encoding='utf-8')):
    if o['titel'] in ('Die Rübe',): continue
    grimm2.append({'titel':o['titel'],'autor':'Brüder Grimm','quelle':f"Kinder- und Haus-Märchen, {o['band']}, 7. Aufl. 1857, S. {o['seiten']} · Text: Wikisource",'text':o['text']})
hey=[{'titel':o['titel'],'autor':'Wilhelm Hey','quelle':f"Fünfzig Fabeln für Kinder (1833), Ausgabe Braunschweig 1920, S. {o['seite']} · Text: Wikisource",'text':o['text']} for o in json.load(open(pg+'hey.json',encoding='utf-8'))]
for l in (lessing_rest,gellert2,grimm2,hey): l.sort(key=k)
pools=[hey,lessing_rest,grimm2,gellert2]; extra=[]; i=0
while any(pools):
    p=pools[i%4]
    if p: extra.append(p.pop(0))
    i+=1
alle+=extra
assert len(alle)==120,len(alle)
# Seiten 121–260 (für 13 Spiele × 20 Siegel, Dez. 2026). Reihenfolge der Seiten 1–120 bleibt unverändert.
schon={f['titel'] for f in alle}
hey3=[{'titel':o['titel'],'autor':'Wilhelm Hey','quelle':f"Fünfzig Fabeln für Kinder (1833), Ausgabe Braunschweig 1920, S. {o['seite']} · Text: Wikisource",'text':o['text']}
      for o in json.load(open(pg+'hey_alle.json',encoding='utf-8')) if o['titel'] not in schon]
gw3=['Emil','Der Greis','Das Vermächtnis','Elpin','Der unsterbliche Autor','Der Kandidat','Till','Der Arme und der Reiche','Der Polyhistor','Der Schatz','Der glückliche Dichter','Das Füllen','Cotill','Die beiden Wächter','Der grüne Esel','Die beiden Schwalben','Die beiden Knaben','Die Bauern und der Amtmann','Die beiden Hunde','Der Fuchs und die Elster','Das Gespenst','Die Biene und die Henne','Der Kranke','Der arme Schiffer','Die Fliege','Die Reise','Der Jüngling','Der Hund','Der Bauer und sein Sohn','Der wunderbare Traum','Der arme Greis','Semnon und das Orakel','Damokles']
gellert3=[{'titel':t,'autor':'Christian Fürchtegott Gellert','quelle':'Fabeln und Erzählungen, 1746–48 · Text: Projekt Gutenberg Nr. 9335','text':vers(G[t]['text'].replace('Gaubt','Glaubt'))} for t in gw3]
def lessing_vers(t):
    t=re.sub(r'^Eine (?:Fabel|Erzählung)\.\s*','',t.strip())
    t=re.sub(r'\n\s*L\.\s*$','',t)
    t=re.sub(r'\n\*\n','\n* * *\n',t)
    return vers(t)
# Titel eindeutig halten (Hörfassungen sind nach Titel abgelegt): Gellert hat schon „Der Tanzbär“
lessing3=[{'titel':o['titel']+(' (Lessing)' if o['titel']=='Der Tanzbär' else ''),'autor':'Gotthold Ephraim Lessing','quelle':'Fabeln und Erzählungen (Verse) · Text: Projekt Gutenberg Nr. 9158','text':lessing_vers(o['text'])}
          for o in json.load(open(pg+'lessing9158.json',encoding='utf-8'))]
grimm3=[{'titel':o['titel'],'autor':'Brüder Grimm','quelle':f"Kinder- und Haus-Märchen, {o['band']}, 7. Aufl. 1857, S. {o['seiten']} · Text: Wikisource",'text':o['text']}
        for o in json.load(open(gr+'grimm3.json',encoding='utf-8'))]
bechstein=[{'titel':o['titel'],'autor':'Ludwig Bechstein','quelle':'Ludwig Bechsteins Märchenbuch, Leipzig: Hesse & Becker · Text: Projekt Gutenberg Nr. 63465','text':prosa(o['text'].replace('_',''))}
           for o in json.load(open(pg+'bechstein.json',encoding='utf-8'))]
for l in (hey3,gellert3,lessing3,grimm3,bechstein): l.sort(key=k)
pools=[hey3,grimm3,gellert3,bechstein,hey3,lessing3,grimm3,gellert3]; extra=[]; i=0
while any(pools):
    p=pools[i%len(pools)]
    if p: extra.append(p.pop(0))
    i+=1
alle+=extra
assert len(alle)==260,len(alle)
from collections import Counter as _C; _d=[x for x,c in _C((f["titel"],f["autor"]) for f in alle).items() if c>1]; assert not _d,_d
# Fußtext der Gutenberg-Vorlage abschneiden (hing an der letzten Lessing-Fabel „Zeus und das Pferd“)
for f in alle:
    f['text']=re.split(r'\s*(?:Ende dieses Projekt Gutenberg|End of (?:the )?Project Gutenberg|\*\*\* ?(?:START|END))',f['text'])[0].rstrip()
    assert not re.search(r'Gutenberg|Etext|Project|http|www\.',f['text']),f['titel']
js='/* Fabelbuch der Wunderstube: 260 gemeinfreie Texte im Originalwortlaut.\n   Erzeugt mit tools/wunderstube/fabeln/bau.py – nicht von Hand bearbeiten.\n   Eingriffe: Zeilenumbrüche der Vorlagen zusammengeführt, „--“ als Gedankenstrich, Kopfzeilen und\n   Bildhinweise entfernt, offensichtliche Satzfehler der Vorlagen berichtigt (siehe bau.py). */\nwindow.WUNDERSTUBE_FABELN = '+json.dumps(alle,ensure_ascii=False,indent=1)+';\n'
open(sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../js/zeitvertreib/daten/fabeln.js'),'w',encoding='utf-8').write(js)
from collections import Counter
print(Counter(e['autor'] for e in alle), max(map(k,alle)))
