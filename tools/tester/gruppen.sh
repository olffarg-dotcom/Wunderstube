#!/bin/sh
# Alle Buchlevel in drei parallelen Teilen (je etwa eine Minute). Weitere Schalter werden durchgereicht, z. B. --geraet=tablet
cd "$(dirname "$0")/../.." || exit 1
A=${AUS:-/tmp/spieltest}; mkdir -p "$A"
for g in sherlock-holmes,seewolf,alice,sturmhoehe,hund-der-baskervilles,dracula,frankenstein,sinn-und-sinnlichkeit silbersee,brief,maelstroem,goldkaefer nautilus1,nautilus2,schatzinsel,zeitmaschine,cthulhu tom-sawyer,robinson,jane-eyre,auf-zwei-planeten stolz-und-vorurteil,blindsicht,farbe,dunwich,innsmouth; do
  node tools/tester/buecher.cjs --buch="$g" --seiten=5 --aus="$A/$(echo $g | cut -d, -f1)" "$@" > /dev/null 2> "$A/$(echo $g | cut -d, -f1).err" &
done
wait
