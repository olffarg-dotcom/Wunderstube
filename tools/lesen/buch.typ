// Satz der Buchausgaben (PDF). Daten: buch.json, erzeugt von tools/lesen/buecher_bauen.py
#let d = json(sys.inputs.daten)
#let akzent = rgb(d.farbe)
#let breite = 120mm
#let hoehe = 210mm
#let rand = (left: 13mm, right: 13mm, top: 15mm, bottom: 17mm)
#set document(title: d.titel, author: d.autor, date: none)
#set text(font: "Libertinus Serif", size: 11pt, lang: "de", region: "DE", hyphenate: true, number-type: "old-style")
#set par(justify: true, leading: 0.62em, spacing: 0.62em, first-line-indent: 1.3em)

#let lauf(z) = z.map(((t, k)) => if k { emph(t) } else { t }).join()
#let voll(pfad, alt) = image(pfad, width: breite, height: hoehe, fit: "cover", alt: alt)
#let zierde(g: 11pt) = align(center, text(fill: akzent, size: g, sym.floral))

// ---------- Umschlag, Titel, Impressum, Vorbemerkung, Inhalt ----------
#set page(width: breite, height: hoehe, margin: 0mm)
#place(top + left, voll(d.umschlag, "Umschlagbild"))
#place(top + left, rect(width: 100%, height: 45%, stroke: none, fill: gradient.linear(rgb(14, 9, 5, 235), rgb(14, 9, 5, 190), rgb(14, 9, 5, 0), angle: 90deg)))
#place(bottom + left, rect(width: 100%, height: 14%, stroke: none, fill: gradient.linear(rgb(14, 9, 5, 0), rgb(14, 9, 5, 210), angle: 90deg)))
#place(top + center, dy: 15mm, block(width: 100mm, {
  set par(justify: false, first-line-indent: 0em, leading: 0.4em)
  set text(fill: rgb("#f3e3bd"), hyphenate: false)
  align(center, {
    text(size: 13pt, tracking: 0.08em, d.autor)
    v(5mm, weak: true)
    text(size: d.titelgroesse * 1pt, d.titel)
    if d.band != "" { v(4mm, weak: true); text(size: 14pt, style: "italic", d.band) }
    v(5mm, weak: true)
    text(size: 13pt, sym.floral)
  })
}))
#place(bottom + center, dy: -9mm, text(fill: rgb("#f3e3bd"), size: 9.5pt, tracking: 0.12em, "WUNDERSTUBE"))
#pagebreak()

#set page(margin: rand, footer: context {
  let hier = here().page()
  if query(<vollbild>).any(b => b.location().page() == hier) or query(<ohnezahl>).any(b => b.location().page() == hier) { return }
  align(center, text(size: 9pt, fill: luma(90), str(hier)))
})
#[#metadata(none) <ohnezahl>
  #set par(justify: false, first-line-indent: 0em)
  #set text(hyphenate: false)
  #align(center, {
    v(24mm)
    text(size: 13pt, d.autor)
    v(6mm)
    text(size: d.titelgroesse * 0.85pt, d.titel)
    if d.band != "" { v(1mm); text(size: 14pt, style: "italic", d.band) }
    v(7mm)
    zierde(g: 15pt)
    v(7mm)
    for z in d.titelzeilen { text(size: 11pt, z); linebreak() }
  })]
#pagebreak()
#[#metadata(none) <ohnezahl>
  #set par(justify: false, first-line-indent: 0em, spacing: 0.9em)
  #set text(size: 8.8pt, hyphenate: false)
  #v(1fr)
  #for z in d.impressum { par(z) }]
#if d.vorbemerkung.len() > 0 {
  pagebreak()
  v(22mm)
  align(center, text(size: 15pt, "Vorbemerkung"))
  v(6mm)
  set par(first-line-indent: 0em, spacing: 0.9em)
  for z in d.vorbemerkung { par(z) }
}
#if d.inhalt {
  pagebreak()
  v(12mm)
  align(center, text(size: 15pt, "Inhalt"))
  v(5mm)
  set par(justify: false, first-line-indent: 0em)
  set text(size: 10pt, hyphenate: false)
  let zeile(marke, nummer, titel) = context {
    let ort = locate(marke)
    link(ort, block(width: 100%, spacing: 0.62em, grid(columns: (6mm, 1fr, auto), column-gutter: 2mm, align(right, text(fill: akzent, nummer)), titel, str(ort.page()))))
  }
  for (i, k) in d.kapitel.enumerate() {
    if k.teil != "" { block(above: 1.4em, below: 0.8em, sticky: true, text(fill: akzent, k.teil)) }
    if d.kapitel.len() > 1 { zeile(label("k" + str(i)), k.nummer, k.titel) }
    else { for (j, a) in k.abs.filter(a => a.at(0) == "h").enumerate() { zeile(label("k0-" + str(j)), "", a.at(1)) } }
  }
  v(0.8em)
  zeile(<register>, "", "Personen und Orte")
}

// ---------- Text ----------
#show heading: set text(weight: "regular", hyphenate: false)
#show heading: set par(justify: false, first-line-indent: 0em)
#show heading.where(level: 1): set text(size: if d.teile { 20pt } else { 18pt })
#show heading.where(level: 2): set text(size: if d.teile { 18pt } else { 13pt })
#show heading.where(level: 3): set text(size: 13pt)
#let kapitelstufe = if d.teile { 2 } else { 1 }
#let kapitelkopf(ueber, titel, marke) = {
  pagebreak(weak: true)
  v(20mm)
  if ueber != "" { align(center, text(size: 9.5pt, fill: akzent, tracking: 0.14em, upper(ueber))); v(3mm, weak: true) }
  align(center, [#heading(level: kapitelstufe, titel)#marke])
  v(3.5mm, weak: true)
  zierde()
  v(9mm, weak: true)
}
#for (i, k) in d.kapitel.enumerate() {
  if k.teil != "" {
    pagebreak(weak: true)
    [#metadata(none) <ohnezahl>]
    v(1fr)
    align(center, { heading(level: 1, k.teil); v(4mm); zierde(g: 15pt) })
    v(2fr)
    pagebreak()
  }
  if k.titel != "" { kapitelkopf(k.ueber, k.titel, label("k" + str(i))) }
  let anfang = true
  let zwischen = 0
  for a in k.abs {
    let art = a.at(0)
    if art == "p" {
      if anfang { par(first-line-indent: 0em, lauf(a.at(1))) } else { par(first-line-indent: (amount: 1.3em, all: true), lauf(a.at(1))) }
      anfang = false
    } else if art == "b" {
      if a.at(3) { align(center, image(a.at(1), width: 55%, alt: a.at(2))); v(1em, weak: true) }
      else { place(top, float: true, clearance: 0pt, block(width: 100%, height: 100%, [#metadata(none) <vollbild>#place(top + left, dx: -rand.left, dy: -rand.top, voll(a.at(1), a.at(2)))])) }
    } else if art == "t" {
      block(above: 1.2em, below: 1.2em, width: 100%, align(center, text(fill: akzent, sym.ast + h(0.6em) + sym.ast + h(0.6em) + sym.ast)))
      anfang = true
    } else if art == "h" {
      block(above: 2em, below: 1em, width: 100%, sticky: true, align(center, [#heading(level: kapitelstufe + 1, a.at(1))#label("k" + str(i) + "-" + str(zwischen))]))
      zwischen += 1
      anfang = true
    } else if art == "m" {
      block(above: 0.8em, below: 1.6em, inset: (left: 12mm, right: 4mm), {
        set par(first-line-indent: 0em, justify: false)
        set text(size: 10pt, style: "italic")
        lauf(a.at(1))
        if a.at(2).len() > 0 { linebreak(); align(right, text(style: "normal", { "– "; lauf(a.at(2)) })) }
      })
      anfang = true
    } else if art == "v" {
      block(above: 1em, below: 1em, inset: (left: 9mm), breakable: a.at(1).len() > 8, {
        set par(first-line-indent: 0em, justify: false, hanging-indent: 1.5em)
        for z in a.at(1) { par(lauf(z)) }
      })
      anfang = false
    } else if art == "n" {
      block(above: 0.6em, below: 1.6em, inset: (left: 6mm, right: 6mm), { set par(first-line-indent: 0em); text(size: 9.5pt, style: "italic", a.at(1)) })
    }
  }
}
#v(8mm)
#zierde(g: 15pt)

// ---------- Personen und Orte ----------
#if d.register.len() > 0 {
  pagebreak(weak: true)
  v(12mm)
  align(center, [#heading(level: 1, "Personen und Orte")<register>])
  v(5mm, weak: true)
  set par(justify: false, first-line-indent: 0em)
  set text(hyphenate: false)
  align(center, text(size: 9.5pt, style: "italic", d.registerHinweis))
  for (titel, liste) in d.register {
    block(above: 2em, below: 1em, sticky: true, text(size: 13pt, fill: akzent, titel))
    for (name, was) in liste { block(above: 0.9em, below: 0.9em, breakable: false, { text(weight: "bold", name); linebreak(); was }) }
  }
}
