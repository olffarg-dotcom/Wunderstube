#!/bin/sh
# Alle Minispiel-Level in vier parallelen Teilen. Weitere Schalter werden durchgereicht (z. B. --von=1 --bis=70 --geraet=tablet)
cd "$(dirname "$0")/../.." || exit 1
A=${AUS:-/tmp/spieltest}; mkdir -p "$A"
for g in edelsteine,goldschmied,erinnerung brunnen,hof,truhe,spiegel schatzkammer,traenke burghof,woerter,drachen,runen; do
  node tools/tester/minispiele.cjs --spiel="$g" --seiten=3 --aus="$A/$(echo $g | cut -d, -f1)" "$@" > /dev/null 2> "$A/$(echo $g | cut -d, -f1).err" &
done
wait
