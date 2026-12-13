# Baustein für Bild-Prompts nach bildstil-v0.2 (Stil, Figuren, Negativblock). Ausgabe: Markdown mit Dateiname über jedem Prompt.
STIL = ("19th-century wood engraving illustration in the style of the original 1870s Jules Verne editions (Alphonse de Neuville, Édouard Riou), "
        "delicately hand-colored: fine black engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor "
        "washes in a muted period palette (sea blues, grey-greens, ochre, faded brick red), warm aged-paper tone in the highlights, period-accurate 1860s "
        "ships and clothing. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from edge to edge, "
        "no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
NEG = ("text, letters, numbers, ship names, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "violence, fighting, weapons in use, horror, deformed hands, extra fingers, distorted faces, cluttered composition")
GAST = "trousers and waistcoat of an unusual shining, silky fibrous fabric in a muted dark antique purple-red, plain light shirt underneath, no coat, no cap"
FIG = {
 'arronax': f"a French naturalist professor, about 40, slim, greying hair, neatly trimmed full beard, attentive, curious expression, wearing {GAST}",
 'conseil': f"his Flemish manservant, 30, strong muscular build, clean-shaven, short light-brown hair, calm formal posture, wearing {GAST}",
 'ned': f"a French-Canadian harpooner, about 40, very tall, powerfully built, serious face, short dark beard, bareheaded, wearing {GAST}",
 'nemo': ("a tall man of uncertain age (between 35 and 50), broad forehead, straight nose, clearly defined mouth, long slender hands, black eyes set "
          "somewhat wide apart, calm, proud, self-assured gaze, short black beard, upright commanding posture, close-fitting clean dark blue-grey clothes "
          "of an unusual fabric, sea boots of sealskin"),
}
REF = {'arronax': 'ref_arronax', 'conseil': 'ref_conseil', 'ned': 'ref_ned-land', 'nemo': 'ref_nemo'}
def prompt(name, figuren, szene, kamera, licht, komposition, ecken, extra_neg, refs_extra=(), motiv='', quelle='', mutze=None):
    teile = [STIL]
    refs = [REF[f] for f in figuren if REF.get(f)] + list(refs_extra)
    if any(REF.get(f) for f in figuren):
        teile.append("Use the uploaded images as references for the characters' faces only; clothing as described below.")
    if figuren:
        teile.append('Characters: ' + '; '.join(f'({i}) {FIG[f]}' for i, f in enumerate(figuren, 1)) + '.')
    teile += [f'Scene: {szene}', f'Camera: {kamera}. Lighting: {licht}. Composition: {komposition}.',
              f'All four corners show only {ecken}: no initials, no signatures, no marks.', f'Avoid: {NEG}, {extra_neg}.']
    kopf = f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'}" + (f' · {quelle}' if quelle else '')
    return kopf + '\n' + (f'Motiv: {motiv}\n' if motiv else '') + '```\n' + ' '.join(teile) + '\n```\n'
