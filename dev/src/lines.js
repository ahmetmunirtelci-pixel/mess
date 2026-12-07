// Repertoire-Daten. side = Farbe des Lernenden.
// Kommentar {Text [marks]} gehört zum vorherigen Zug. marks: "c4f7r" = Pfeil c4→f7 (r=rot, g=grün, b=blau), "d5b" = Feld markieren.
// Kommentare gelten pro Zugfolge: steht ein Kommentar einmal in einer Linie, wird er für alle Linien mit derselben Zugfolge verwendet.
const ANTI_SIC = [
  { name: 'Alapin 2.c3',
    pgn: `1.e4 c5 2.c3 {Alapin: Weiß will mit d4 ein Bauernzentrum aufbauen und auf c3 zurücknehmen. [c3d4g]} Nf6 {Greift sofort e4 an – der Bauer kann nicht bequem gedeckt werden, weil c3 für den Springer fehlt.} 3.e5 {Vertreibt den Springer mit Raumgewinn.} Nd5 {Zentraler Springer, schwer anzugreifen.} 4.d4 {Baut das Zentrum aus.} cxd4 {Tausche den Druck auf d4 auf.} 5.Nf3 {Entwickelt und greift d4 an.} Nc6 {Entwickelt und greift e5 an.} 6.cxd4 {Weiß hat ein schönes Zentrum – das ist dein Ziel.} d6 {Untergrabe die Spitze e5.} 7.Bc4 {Greift deinen Springer d5 an.} Nb6 {Weicht mit Tempo aus.} 8.Bb5 {Fesselt den Sc6, damit er e5 nicht mehr angreift. [b5c6r c6e5b]} dxe5 {Jetzt schlagen – das Zentrum wird aufgelöst.} 9.Nxe5 {Springer zentral, droht Lxc6+.} Bd7 {Deckt c6 und bietet den Tausch an – ausgeglichen.}` },
  { name: 'Moskauer Variante 3.Lb5+',
    pgn: `1.e4 c5 2.Nf3 {Entwickelt und bereitet d4 vor.} d6 {Kontrolliert e5 und öffnet dem Lc8 die Diagonale.} 3.Bb5+ {Moskauer Variante: Schach statt offener Sizilianer. [b5e8r]} Bd7 {Einfach dazwischen ziehen – der Läuferabtausch nimmt Weiß Angriffspotenzial.} 4.Bxd7+ {Weiß tauscht.} Qxd7 {Die Dame nimmt und bleibt beweglich.} 5.O-O {König in Sicherheit, Weiß plant c3 und d4.} Nc6 {Entwickelt und kontrolliert d4.} 6.c3 {Bereitet d4 vor.} Nf6 {Entwickelt mit Angriff auf e4.} 7.Re1 {Deckt e4.} e6 {Bereitet ...d5 vor und öffnet den Lf8.} 8.d4 {Weiß öffnet das Zentrum.} cxd4 {Tauschen.} 9.cxd4 {Weiß hat ein Bauernzentrum.} d5 {Gegenschlag gegen e4 – das Zentrum wird nicht zu groß. [d5e4r]} 10.e5 {Vertreibt den Springer.} Ne4 {Der Springer steht stark und ist schwer zu vertreiben.}` },
  { name: 'Smith-Morra-Gambit ablehnen',
    pgn: `1.e4 c5 2.d4 {Weiß bietet sofort den Abtausch im Zentrum an.} cxd4 {Natürlich nehmen.} 3.c3 {Smith-Morra-Gambit: Weiß opfert einen Bauern für schnelle Entwicklung. [c3d4r]} Nf6 {Ablehnen! Angriff auf e4, du landest in einer Alapin-Stellung. [f6e4r]} 4.e5 {Vertreibt den Springer.} Nd5 {Zentral und stabil.} 5.Nf3 {Entwickelt, deckt e5.} Nc6 {Druck auf e5 und d4.} 6.cxd4 {Weiß holt den Bauern zurück.} d6 {Untergrabe e5.} 7.Bc4 {Greift den Sd5 an.} Nb6 {Mit Tempo zurück.} 8.Bb5 {Fesselt den Sc6.} dxe5 {Auflösen des Zentrums.} 9.Nxe5 {Springer zentral.} Bd7 {Deckt c6 – ausgeglichen.}` }
];

export const OPENINGS = [
{
  id: 'drache', short: 'Drache', name: 'Sizilianisch: Drache', side: 'b', icon: '🐉',
  intro: 'Dein Hauptrepertoire mit Schwarz. Der Lg7 ist der „Drache“ – er zielt über die lange Diagonale auf d4, c3 und b2.',
  lines: [
  { name: 'Jugoslawischer Angriff – Hauptvariante 12.h4 Sc4',
    pgn: `1.e4 {Weiß besetzt das Zentrum und öffnet Wege für Dame und Läufer.} c5 {Sizilianisch: Der c-Bauer kämpft um d4 – ohne die Symmetrie von 1...e5.} 2.Nf3 {Entwickelt und bereitet d4 vor.} d6 {Kontrolliert e5 und öffnet dem Lc8 die Diagonale.} 3.d4 {Weiß öffnet das Zentrum.} cxd4 {Du tauschst einen Flügelbauern gegen einen Zentralbauern und bekommst die halboffene c-Linie. [c7c2g]} 4.Nxd4 {Weiß nimmt zurück und hat einen Entwicklungsvorsprung.} Nf6 {Greift e4 an und zwingt Weiß, den Bauern zu decken.} 5.Nc3 {Deckt e4.} g6 {Der Drache! Gleich kommt Lg7 auf die lange Diagonale. [f8g7g g7a1g]} 6.Be3 {Jugoslawischer Angriff: Der Läufer deckt d4 und will später nach h6, um deinen Drachenläufer zu tauschen. [e3d4b e3h6r]} Bg7 {Der Drachenläufer zielt auf d4 und den weißen Damenflügel.} 7.f3 {Stützt e4, verhindert ...Sg4 (Angriff auf Le3) und bereitet g4 vor. [f6g4r g2g4g]} O-O {König in Sicherheit – danach beginnt dein Gegenspiel.} 8.Qd2 {Plan: Lh6 tauscht den Drachen, dann 0-0-0 und Bauernsturm. [e3h6r d2h6r]} Nc6 {Entwickelt mit Druck auf d4.} 9.Bc4 {Hält ...d5 auf und zielt auf f7. [c4d5b c4f7r]} Bd7 {Verbindet die Türme und macht c8 frei für den Turm.} 10.O-O-O {Lange Rochade: Jetzt beginnt das Angriffsrennen auf entgegengesetzten Flügeln.} Rc8 {Turm auf die halboffene c-Linie – direkt Richtung weißer König. [c8c4r c8c3r]} 11.Bb3 {Der Läufer bringt sich vor ...Txc4 und ...Se5 in Sicherheit und zielt weiter auf f7.} Ne5 {Der Springer will nach c4, um Läufer, Dame oder den Le3 anzugreifen. [e5c4g]} 12.h4 {Bauernsturm: h4–h5 soll die h-Linie gegen deinen König öffnen. [h4h5g h5g6r]} Nc4 {Greift Dame und Läufer an.} 13.Bxc4 {Weiß tauscht den Störenfried.} Rxc4 {Der Turm auf c4 ist ein Klassiker: Druck auf c3, ein Qualitätsopfer liegt in der Luft. [c4c3r c4e4r]} 14.h5 {Weiß öffnet die h-Linie.} Nxh5 {Nimmt den Bauern und hält die h-Linie geschlossen.} 15.g4 {Vertreibt den Springer mit Tempo.} Nf6 {Zurück zur Verteidigung von h7.}` },
  { name: 'Jugoslawischer Angriff – Soltis 12...h5',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.Bc4 Bd7 10.O-O-O Rc8 11.Bb3 Ne5 12.h4 h5 {Soltis-Variante: Du stoppst den h-Bauern sofort, die h-Linie bleibt zu. [h5h4r]} 13.Bg5 {Greift den Sf6 an – Weiß will ihn tauschen und mit g4 die Linie öffnen. [g5f6r g2g4g]} Rc5 {Der Turm verteidigt entlang der 5. Reihe und greift g5 an.} 14.Kb1 {Bringt den König aus der Diagonale und deckt a2.} b5 {Gegenangriff am Damenflügel: ...b4 vertreibt den Sc3. [b5b4g b4c3r]}` },
  { name: 'Jugoslawischer Angriff 9.0-0-0 – sofort 9...d5!',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.O-O-O {Sofort lang rochiert, ohne Lc4 – damit ist d5 nicht mehr kontrolliert.} d5 {Der Befreiungsschlag im Zentrum öffnet die Linien zum weißen König. [d5e4r]} 10.exd5 {Weiß nimmt.} Nxd5 {Zurückschlagen – jetzt sieht der Lg7 den Sd4 und c3.} 11.Nxc6 {Weiß tauscht, bevor der Sd4 hängt.} bxc6 {Die b-Linie öffnet sich gegen den weißen König. [b8b2g]} 12.Bd4 {Will den Drachenläufer tauschen. [d4g7r]} e5 {Gewinnt ein Tempo am Läufer und besetzt das Zentrum.} 13.Bc5 {Greift den Tf8 an. [c5f8r]} Be6 {Bewusstes Qualitätsopfer: Der Tf8 bleibt angegriffen! Schwarz entwickelt lieber und deckt d5. Nimmt Weiß mit Lxf8, hat Schwarz Läuferpaar, offene b-Linie und starken Angriff auf den König auf c1 – Zeit zählt hier mehr als Material. [c5f8r b8b2g]} 14.Ne4 {Weiß lehnt das Opfer ab – die übliche Wahl starker Spieler. Der Springer zielt auf c5 und f6. [e4f6r]} Re8 {Der Turm weicht aus – Schwarz hat starkes Spiel für die Bauernschwächen.}` },
  { name: 'Jugoslawischer Angriff 9.0-0-0 d5 10.Sxc6 – Zwischenzug',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.O-O-O d5 10.Nxc6 {Weiß tauscht zuerst auf c6.} bxc6 {Zurücknehmen – die b-Linie öffnet sich.} 11.exd5 {Jetzt nimmt Weiß auf d5.} Nxd5 {Der Lg7 dominiert die lange Diagonale.} 12.Bd4 {Will den Drachen tauschen.} e5 {Tempo am Läufer.} 13.Bc5 {Angriff auf den Tf8. [c5f8r]} Be6 {Bewusstes Qualitätsopfer: Der Tf8 bleibt angegriffen! Schwarz entwickelt lieber und deckt d5. Nimmt Weiß mit Lxf8, hat Schwarz Läuferpaar, offene b-Linie und starken Angriff auf den König auf c1 – Zeit zählt hier mehr als Material. [c5f8r b8b2g]}` },
  { name: 'Klassisch 6.Le2',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be2 {Ruhiges, klassisches System mit kurzer Rochade.} Bg7 {Der Drachenläufer auf die lange Diagonale.} 7.O-O {Kurze Rochade – weniger Angriffsrennen als im Jugoslawen.} O-O {König in Sicherheit.} 8.Be3 {Deckt d4.} Nc6 {Druck auf d4.} 9.Nb3 {Weicht dem Tausch aus.} Be6 {Kämpft um c4 und d5.} 10.f4 {Weiß droht f5 mit Läuferjagd. [f4f5r]} Qc8 {Die Dame deckt e6 und plant ...Lg4 bzw. ...Td8.}` },
  { name: 'Levenfish 6.f4',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.f4 {Weiß droht e5 und vertreibt deinen Springer.} Nbd7 {Deckt f6 und e5 – NICHT 6...Lg7? 7.e5! [d7e5b d7f6b]} 7.Nf3 {Unterstützt e5.} Qc7 {Kontrolliert e5 endgültig, danach ...Lg7 und ...0-0.}` },
  { name: 'Fianchetto 6.g3',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.g3 {Weiß stellt den Läufer nach g2.} Nc6 {Druck auf d4.} 7.Nde2 {Weicht dem Tausch aus.} Bg7 {Drachenläufer auf die Diagonale.} 8.Bg2 {Kontrolliert d5.} O-O {König in Sicherheit.} 9.O-O {Beide Könige stehen kurz.} Rb8 {Plan: ...b5–b4 am Damenflügel. [b7b5g b5b4g]}` },
  ...ANTI_SIC.map(l => ({ ...l })),
  { name: 'Geschlossen 2.Sc3 + g3',
    pgn: `1.e4 c5 2.Nc3 {Geschlossener Sizilianer: Weiß verzichtet auf d4.} Nc6 {Kontrolliert d4.} 3.g3 {Läufer nach g2.} g6 {Spiegelbildlicher Aufbau.} 4.Bg2 {Zielt auf b7.} Bg7 {Zielt auf b2 und c3.} 5.d3 {Stützt e4.} d6 {Kontrolliert e5.} 6.f4 {Weiß plant f5 und Königsangriff. [f4f5g]} e6 {Hält f5 unter Kontrolle.} 7.Nf3 {Entwickelt.} Nge7 {Der Springer auf e7 lässt den Lg7 frei und deckt f5.} 8.O-O {König in Sicherheit.} O-O {Plan: ...Tb8 und ...b5–b4 am Damenflügel.}` },
  { name: 'Grand-Prix-Angriff 3.f4',
    pgn: `1.e4 c5 2.Nc3 Nc6 3.f4 {Grand-Prix-Angriff: Weiß plant Sf3, Lc4 und f5. [f4f5g]} g6 {Fianchetto.} 4.Nf3 {Entwickelt.} Bg7 {Zielt auf b2 und e5.} 5.Bc4 {Der Läufer zielt auf f7. [c4f7r]} e6 {Neutralisiert den Lc4 und bereitet ...d5 vor.} 6.O-O {Kurze Rochade.} Nge7 {Deckt d5 und f5.} 7.d3 {Stützt e4.} d5 {Der Befreiungsschlag mit Tempo auf den Läufer! [d5c4r]} 8.Bb3 {Der Läufer weicht aus.} O-O {Gutes Spiel für Schwarz.}` },
  { name: 'Jugoslawischer Angriff 9.0-0-0 d5 – Qualitätsopfer 14.Lxf8',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.O-O-O d5 10.exd5 Nxd5 11.Nxc6 bxc6 12.Bd4 e5 13.Bc5 Be6 14.Bxf8 {Weiß nimmt das Opfer an und gewinnt die Qualität (Turm gegen Läufer). [c5f8r]} Qxf8 {Die Dame nimmt zurück und zielt über die Diagonale f8–a3 auf den weißen Damenflügel. Schwarz hat jetzt das Läuferpaar, die offene b-Linie (...Tb8) und den starken Sd5, der nach b4 oder c3 springen kann – Weiß fehlt der schwarzfeldrige Läufer zur Verteidigung. [f8a3r d5b4g a8b8g]}` },
  ]
},
{
  id: 'najdorf', short: 'Najdorf', name: 'Sizilianisch: Najdorf', side: 'b', icon: '⚔️',
  intro: 'Die beliebteste Sizilianisch-Variante. Mit 5...a6 kontrollierst du b5 und hältst dir ...e5 und ...e6 offen.',
  lines: [
  { name: 'Englischer Angriff 6.Le3 e5',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 {Der Najdorf! Verhindert Sb5 und Lb5 und bereitet ...e5 oder ...b5 vor. [a6b5b b7b5g]} 6.Be3 {Englischer Angriff: Weiß plant f3, Dd2, 0-0-0 und g4.} e5 {Vertreibt den Springer aus dem Zentrum.} 7.Nb3 {Der Springer weicht aus.} Be6 {Kämpft um d5 – das wichtigste Feld der Stellung. [e6d5b]} 8.f3 {Stützt e4 und bereitet g4 vor.} Be7 {Entwickelt, bereitet die Rochade vor.} 9.Qd2 {Verbindet die Türme für die lange Rochade.} O-O {König in Sicherheit.} 10.O-O-O {Lange Rochade – Angriffsrennen auf entgegengesetzten Flügeln.} Nbd7 {Deckt f6 und kann über b6 nach c4 oder a4.} 11.g4 {Bauernsturm: g5 vertreibt den Sf6. [g4g5g g5f6r]} b5 {Dein Sturm: ...b4 vertreibt den Sc3. [b5b4g]} 12.g5 {Angriff auf den Sf6.} b4 {Gegenangriff auf den Sc3 statt passiver Verteidigung. [b4c3r]} 13.Ne2 {Der Springer weicht aus.} Ne8 {Der Springer weicht aus und kann über c7 oder g7 wieder ins Spiel kommen.}` },
  { name: 'Englischer Angriff 7.Sf3',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e5 7.Nf3 {Der Springer kehrt zurück und zielt auf g5.} Be7 {Entwickelt und deckt g5.} 8.Bc4 {Läufer auf die Diagonale nach d5 und f7.} O-O {König in Sicherheit.} 9.O-O {Kurze Rochade.} Be6 {Tausche den starken Lc4 ab. [e6c4r]}` },
  { name: 'Klassisch 6.Lg5 e6',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Bg5 {Die schärfste Hauptvariante: Fesselung des Sf6. [g5f6r]} e6 {Deckt d5 und öffnet den Lf8.} 7.f4 {Weiß droht e5. [e4e5r]} Be7 {Löst die Fesselung solide.} 8.Qf3 {Die Dame unterstützt e5 und plant 0-0-0.} Qc7 {Kontrolliert e5.} 9.O-O-O {Lange Rochade, die Türme zielen auf d6.} Nbd7 {Deckt f6 doppelt und e5.} 10.g4 {Bauernsturm: g5 vertreibt den Sf6. [g4g5g]} b5 {Gegenspiel am Damenflügel – ...b4 und ...Lb7 folgen.}` },
  { name: 'Opocensky 6.Le2',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be2 {Ruhiges, positionelles System.} e5 {Vertreibt den Springer.} 7.Nb3 {Der Springer weicht aus.} Be7 {Entwickelt.} 8.O-O {Kurze Rochade.} O-O {König in Sicherheit.} 9.Be3 {Kontrolliert b6 und c5.} Be6 {Kampf um d5.} 10.Qd2 {Verbindet die Türme.} Nbd7 {Kann über b6 nach c4.} 11.a4 {Verhindert ...b5. [a4b5r]} Rc8 {Druck über die c-Linie auf c3 und c2.}` },
  { name: 'Fischer-Sozin 6.Lc4',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Bc4 {Der Läufer zielt auf e6 und f7.} e6 {Schließt die Diagonale.} 7.Bb3 {Weicht ...d5 und ...b5 aus.} b5 {Raum am Damenflügel, ...b4 droht.} 8.O-O {Kurze Rochade.} Be7 {Entwickelt.} 9.Qf3 {Droht e5 mit Angriff auf a8. [f3a8r]} Qc7 {Hält e5 auf und deckt c6 gegen Taktiken auf der Diagonale.} 10.Qg3 {Druck auf g7.} O-O {König in Sicherheit – g7 ist durch den König gedeckt.}` },
  { name: 'Adams-Angriff 6.h3',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.h3 {Weiß will g4 spielen.} e5 {Vertreibt den Springer.} 7.Nde2 {Der Springer weicht aus.} h5 {Verhindert g4 ein für alle Mal. [h5g4r]}` },
  { name: '6.f4',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.f4 {Weiß droht e5. [e4e5r]} e5 {Greift den Springer an und stellt f4 in Frage. [e5d4r e5f4r]} 7.Nf3 {Der Springer weicht aus.} Nbd7 {Kontrolliert e5.} 8.a4 {Verhindert ...b5. [a4b5r]} Be7 {Entwickelt.} 9.Bd3 {Deckt e4.} O-O {König in Sicherheit.} 10.O-O {Beide Seiten stehen solide.}` },
  { name: 'Fianchetto 6.g3',
    pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.g3 {Läufer nach g2.} e5 {Vertreibt den Springer.} 7.Nde2 {Der Springer weicht aus.} Be7 {Entwickelt.} 8.Bg2 {Kontrolliert d5.} O-O {König in Sicherheit.} 9.O-O {Kurze Rochade.} b5 {Raum am Damenflügel, Lb7 folgt.}` },
  ...ANTI_SIC.map(l => ({ ...l }))
  ]
},
{
  id: 'italienisch', short: 'Italienisch', name: 'Italienisch', side: 'w', icon: '🇮🇹',
  intro: 'Dein Repertoire mit Weiß: 1.e4 e5 2.Sf3 Sc6 3.Lc4 – der Läufer zielt auf f7.',
  lines: [
  { name: 'Giuoco Pianissimo – Hauptplan',
    pgn: `1.e4 e5 {Schwarz antwortet symmetrisch und kämpft um d4.} 2.Nf3 {Entwickelt mit Angriff auf e5.} Nc6 {Deckt e5.} 3.Bc4 {Italienisch: Läufer auf die Diagonale nach f7, den schwächsten Punkt. [c4f7r]} Bc5 {Spiegelbild: Der Läufer zielt auf f2. [c5f2r]} 4.c3 {Bereitet d4 vor und nimmt dem Springer d4. [c3d4g c3d4b]} Nf6 {Entwickelt mit Angriff auf e4.} 5.d3 {Pianissimo: Deckt e4 – ruhig, solide, langfristiger Plan.} d6 {Deckt e5.} 6.O-O {König in Sicherheit.} O-O {Auch Schwarz rochiert.} 7.Bb3 {Weicht ...Sa5 und ...d5 mit Tempo aus, zielt weiter auf f7.} a6 {Gibt dem Lc5 ein Rückzugsfeld auf a7.} 8.Nbd2 {Der Springer startet sein Manöver nach g3. [d2f1g f1g3g]} Ba7 {Der Läufer bleibt auf der Diagonale nach f2.} 9.h3 {Verhindert ...Lg4 und ...Sg4. [h3g4b]} h6 {Schwarz verhindert ebenso Lg5.} 10.Re1 {Deckt e4 und macht f1 für den Springer frei.} Re8 {Schwarz deckt e5.} 11.Nf1 {Das typische Manöver Sb1–d2–f1–g3. [f1g3g]} Be6 {Bietet den Läufertausch an.} 12.Ng3 {Der Springer zielt auf f5. [g3f5g]}` },
  { name: 'Pianissimo mit 5...a6 und a4',
    pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3 a6 {Schwarz macht a7 frei für den Läufer und bereitet ...b5 vor.} 6.O-O {König in Sicherheit.} d6 {Deckt e5.} 7.a4 {Raum am Damenflügel und verhindert ...b5. [a4b5r]} Ba7 {Der Läufer zieht sich zurück.} 8.Re1 {Deckt e4, macht f1 frei.} O-O {König in Sicherheit.} 9.h3 {Verhindert ...Lg4.} h6 {Verhindert Lg5.} 10.Nbd2 {Der Springer startet Richtung f1–g3.}` },
  { name: 'Zweispringer 4.d3 → Pianissimo',
    pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 {Zweispringerspiel: Angriff auf e4.} 4.d3 {Ruhig: Deckt e4 und vermeidet die scharfe Theorie nach 4.Sg5.} Bc5 {Der Läufer zielt auf f2.} 5.c3 {Zugumstellung ins Pianissimo, bereitet d4 vor.} d6 {Deckt e5.} 6.O-O {König in Sicherheit.} O-O {Auch Schwarz rochiert.} 7.Bb3 {Weicht ...Sa5 aus.} a6 {Rückzugsfeld a7 für den Läufer.} 8.Nbd2 {Richtung f1–g3.} Ba7 {Läufer zurück.} 9.h3 {Verhindert ...Lg4.}` },
  { name: 'Zweispringer 4.d3 Le7',
    pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.d3 Be7 {Solide, aber passiver Aufbau.} 5.O-O {König in Sicherheit.} O-O {Auch Schwarz rochiert.} 6.Re1 {Deckt e4.} d6 {Deckt e5.} 7.c3 {Bereitet d4 vor und gibt dem Läufer c2.} Na5 {Will den starken Lc4 tauschen. [a5c4r]} 8.Bb5 {Der Läufer weicht aus und bleibt aktiv.} a6 {Vertreibt den Läufer.} 9.Ba4 {Weiter Richtung c2.} b5 {Jagt den Läufer weiter.} 10.Bc2 {Der Läufer bleibt erhalten und zielt auf den Königsflügel.} c5 {Schwarz gewinnt Raum am Damenflügel.}` },
  { name: 'Zweispringer 4.Sg5 – scharf',
    pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 {Angriff auf f7 mit Springer und Läufer! [g5f7r c4f7r]} d5 {Blockiert die Diagonale.} 5.exd5 {Weiß nimmt.} Na5 {Beste Antwort: Greift den Lc4 an. [a5c4r]} 6.Bb5+ {Schach mit Tempo.} c6 {Dazwischen.} 7.dxc6 {Weiß nimmt einen weiteren Bauern.} bxc6 {Schwarz öffnet Linien für die Läufer.} 8.Be2 {Der Läufer zieht sich zurück.} h6 {Vertreibt den Sg5.} 9.Nf3 {Der Springer geht zurück.} e4 {Vertreibt den Springer erneut.} 10.Ne5 {Zentraler Springer – Weiß hat einen Bauern mehr, Schwarz Initiative.}` },
  { name: 'Falle: 4.Sg5 d5 5.exd5 Sxd5? 6.d4!',
    pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5? {Ein Fehler: Der Sd5 hängt in der Luft, f7 ist schwach. [c4d5r g5f7r]} 6.d4! {Öffnet das Zentrum, während der schwarze König noch in der Mitte steht. [d4e5r]}` },
  { name: 'Falle: Blackburne-Shilling 3...Sd4',
    pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 {Eine Falle! Nach 4.Sxe5? Dg5! wird es für Weiß gefährlich. [f3e5r d8g5r]} 4.Nxd4 {Einfach tauschen.} exd4 {Schwarz nimmt zurück.} 5.c3 {Öffnet die Linie und baut das Zentrum.}` },
  { name: 'Ungarisch 3...Le7',
    pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Be7 {Ungarisch: passiv, Schwarz verzichtet auf Druck gegen f2.} 4.d4 {Bestrafe die Passivität mit Zentrumsraum. [d4e5r]} exd4 {Schwarz gibt das Zentrum auf.} 5.Nxd4 {Springer zentral.} Nf6 {Angriff auf e4.} 6.Nc3 {Deckt e4.} d6 {Schwarz steht eng.} 7.O-O {König in Sicherheit.} O-O {Weiß hat freies Spiel und mehr Raum.}` },
  { name: '3...d6 – passiv',
    pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 d6 {Passiv: Schwarz sperrt den eigenen Lf8 ein.} 4.c3 {Bereitet d4 vor.} Nf6 {Angriff auf e4.} 5.d4 {Das ideale Zentrum.}` }
  ]
},
{
  id: 'skandi', short: 'vs. Skandinavisch', name: 'Gegen Skandinavisch', side: 'w', icon: '❄️',
  intro: '1.e4 d5 – die schwarze Dame kommt früh ins Spiel. Entwickle mit Tempo auf sie!',
  lines: [
  { name: '3...Da5 – Hauptvariante',
    pgn: `1.e4 d5 {Skandinavisch: Schwarz greift e4 sofort an.} 2.exd5 {Nimm den Bauern.} Qxd5 {Die Dame kommt früh ins Spiel – ein Ziel für deine Figuren.} 3.Nc3 {Entwicklung mit Tempo auf die Dame. [c3d5r]} Qa5 {Die Dame weicht auf die a5–e1-Diagonale aus.} 4.d4 {Zentrum besetzen.} Nf6 {Entwickelt.} 5.Nf3 {Entwickelt, kontrolliert e5.} c6 {Gibt der Dame ein Rückzugsfeld auf c7.} 6.Bc4 {Läufer aktiv auf die Diagonale nach f7.} Bf5 {Der Läufer zielt auf c2.} 7.Bd2 {Achtung: Zieht der Sc3 weg, greift Ld2 die Dame an! [d2a5r]} e6 {Öffnet den Lf8, deckt d5.} 8.Qe2 {Bereitet 0-0-0 vor.} Bb4 {Fesselt den Sc3. [b4c3r]} 9.O-O-O {Lange Rochade, dann d4–d5. [d4d5g]} Nbd7 {Entwickelt.} 10.a3 {Stellt den Läufer zur Rede.}` },
  { name: '3...Da5 6...Lg4',
    pgn: `1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5 4.d4 Nf6 5.Nf3 c6 6.Bc4 Bg4 {Fesselt den Sf3.} 7.h3 {Stellt den Läufer zur Rede.} Bh5 {Hält die Fesselung.} 8.g4 {Jage den Läufer. [g4h5r]} Bg6 {Der Läufer weicht aus.} 9.Ne5 {Starker Springer: Druck auf f7 und Angriff auf g6. [e5f7r e5g6r]}` },
  { name: '3...Dd6',
    pgn: `1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd6 {Die Dame steht zentral, kann aber von Sb5 angegriffen werden. [c3b5g]} 4.d4 {Zentrum.} Nf6 {Entwickelt.} 5.Nf3 {Entwickelt.} a6 {Verhindert Sb5.} 6.g3 {Der Läufer nach g2 drückt auf b7.} Bg4 {Fesselt den Sf3.} 7.Bg2 {Lange Diagonale.} Nc6 {Druck auf d4.} 8.O-O {König in Sicherheit.} O-O-O {Schwarz rochiert lang und greift d4 an.} 9.h3 {Stellt den Läufer zur Rede.}` },
  { name: '3...Dd8',
    pgn: `1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd8 {Die Dame zieht sich ganz zurück – sicher, aber passiv.} 4.d4 {Zentrum.} Nf6 {Entwickelt.} 5.Nf3 {Entwickelt.} Bg4 {Fesselt den Sf3.} 6.h3 {Stellt den Läufer zur Rede.} Bxf3 {Schwarz gibt den Läufer.} 7.Qxf3 {Läuferpaar für Weiß, die Dame zielt auf b7. [f3b7r]} c6 {Deckt b7 indirekt und d5.} 8.Be3 {Entwickelt, deckt d4.} e6 {Solide.} 9.Bd3 {Läufer zielt auf h7.} Nbd7 {Entwickelt.} 10.O-O {Raum und Läuferpaar – angenehm für Weiß.}` },
  { name: '3...De5+',
    pgn: `1.e4 d5 2.exd5 Qxd5 3.Nc3 Qe5+ {Schach – aber die Dame wird gleich wieder angegriffen. [e5e1r]} 4.Be2 {Einfach dazwischen.} c6 {Gibt der Dame c7.} 5.Nf3 {Entwicklung mit Tempo. [f3e5r]} Qc7 {Die Dame weicht aus.} 6.d4 {Zentrum + Entwicklungsvorsprung.}` },
  { name: '2...Sf6 3...Sxd5',
    pgn: `1.e4 d5 2.exd5 Nf6 {Moderne Variante: Schwarz holt den Bauern mit dem Springer zurück.} 3.d4 {Zentrum.} Nxd5 {Springer zentral.} 4.Nf3 {Entwickelt.} Bg4 {Fesselt den Sf3.} 5.Be2 {Löst die Fesselung.} e6 {Solide.} 6.O-O {König in Sicherheit.} Nc6 {Druck auf d4.} 7.c4 {Vertreibt den Springer, Raum im Zentrum. [c4d5r]} Nb6 {Der Springer weicht aus.} 8.Nc3 {Entwickelt – Raumvorteil für Weiß.}` },
  { name: '2...Sf6 3...Lg4 (Portugiesisch)',
    pgn: `1.e4 d5 2.exd5 Nf6 3.d4 Bg4 {Portugiesisch: Schwarz opfert Zeit für Entwicklung.} 4.f3 {Vertreibt den Läufer.} Bf5 {Der Läufer weicht aus.} 5.Bb5+ {Schach mit Tempo.} Nbd7 {Dazwischen.} 6.c4 {Halte den Mehrbauern auf d5 fest. [c4d5b]}` }
  ]
},
{
  id: 'kid', short: 'Königsindisch', name: 'Königsindisch gegen 1.d4', side: 'b', icon: '👑',
  intro: 'Ein System: Sf6, g6, Lg7, 0-0, d6 – dann ...e5 oder ...c5. Funktioniert gegen fast alles nach 1.d4.',
  lines: [
  { name: 'Klassisch 9.Se1 – Königsangriff',
    pgn: `1.d4 {Damenbauer: Weiß kontrolliert e5 und c5.} Nf6 {Flexibel: Kontrolliert e4 und verhindert e4.} 2.c4 {Raum am Damenflügel, Kontrolle über d5.} g6 {Königsindisch: Der Läufer kommt nach g7.} 3.Nc3 {Bereitet e4 vor.} Bg7 {Der Läufer zielt auf d4 und die lange Diagonale.} 4.e4 {Weiß baut ein großes Zentrum – du greifst es später an.} d6 {Kontrolliert e5 und bereitet ...e5 vor.} 5.Nf3 {Entwickelt.} O-O {König in Sicherheit.} 6.Be2 {Entwickelt, bereitet die Rochade vor.} e5 {Der klassische Zentrumsschlag. [e5d4r]} 7.O-O {König in Sicherheit.} Nc6 {Erhöht den Druck auf d4.} 8.d5 {Weiß schließt das Zentrum. [d5c6r]} Ne7 {Der Springer geht Richtung Königsflügel.} 9.Ne1 {Der Springer will nach d3 und unterstützt c5. [e1d3g]} Nd7 {Macht den Weg frei für ...f5. [f7f5g]} 10.Be3 {Entwickelt, zielt auf den Damenflügel.} f5 {Angriff auf e4 – der typische Hebel. [f5e4r]} 11.f3 {Stützt e4.} f4 {Gewinnt Raum und greift den Le3 an. [f4e3r]} 12.Bf2 {Der Läufer weicht aus.} g5 {Bauernsturm! ...g4 folgt. Weiß spielt c5 am Damenflügel. [g5g4g]}` },
  { name: 'Abtauschvariante 7.dxe5',
    pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 {Abtauschvariante: Weiß will ein ruhiges Endspiel.} dxe5 {Zurücknehmen.} 8.Qxd8 {Damentausch.} Rxd8 {Der Turm übernimmt die d-Linie.} 9.Bg5 {Fesselt den Sf6 an den Td8.} Re8 {Weicht aus der Fesselung.} 10.Nd5 {Droht Sxc7. [d5c7r]} Nxd5 {Tauschen.} 11.cxd5 {Weiß nimmt zurück.} c6 {Löst den Bauern d5 auf – ausgeglichen.}` },
  { name: 'Petrosjan 7.d5',
    pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 {Weiß schließt sofort das Zentrum.} a5 {Hält b4 auf und sichert c5 für den Springer.} 8.Bg5 {Fesselt den Sf6.} h6 {Stellt den Läufer zur Rede.} 9.Bh4 {Hält die Fesselung.} Na6 {Der Springer will nach c5. [a6c5g]}` },
  { name: 'Gligoric 7.Le3',
    pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.Be3 {Gligoric: Der Läufer deckt d4.} Ng4 {Greift den Läufer an. [g4e3r]} 8.Bg5 {Der Läufer weicht mit Angriff auf die Dame aus.} f6 {Vertreibt den Läufer.} 9.Bh4 {Der Läufer bleibt auf der Diagonale.} Nc6 {Druck auf d4.} 10.d5 {Weiß schließt das Zentrum.} Ne7 {Richtung Königsflügel.}` },
  { name: 'Sämisch 5.f3',
    pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 {Sämisch: Weiß festigt e4 und plant Le3, Dd2 und eventuell g4.} O-O {König in Sicherheit.} 6.Be3 {Entwickelt.} e5 {Zentrumsschlag.} 7.Nge2 {Unterstützt d4.} c6 {Bereitet ...b5 oder ...d5 vor.} 8.Qd2 {Verbindet die Türme.} Nbd7 {Entwickelt, deckt e5.}` },
  { name: 'Vierbauernangriff 5.f4',
    pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 {Vierbauernangriff: Weiß will e5 spielen.} O-O {König in Sicherheit.} 6.Nf3 {Entwickelt.} c5 {Greif das Zentrum sofort an! [c5d4r]} 7.d5 {Weiß gewinnt Raum.} e6 {Untergräbt d5. [e6d5r]} 8.Be2 {Entwickelt.} exd5 {Öffnet die e-Linie.} 9.cxd5 {Weiß nimmt zurück.} Re8 {Druck auf e4.}` },
  { name: 'Fianchetto-Variante',
    pgn: `1.d4 Nf6 2.c4 g6 3.Nf3 {Flexibel: Weiß hält sich verschiedene Aufbauten offen.} Bg7 {Lange Diagonale.} 4.g3 {Weiß stellt den Läufer ebenfalls nach g2.} O-O {König in Sicherheit.} 5.Bg2 {Lange Diagonale nach b7.} d6 {Bereitet ...e5 vor.} 6.O-O {König in Sicherheit.} Nbd7 {Unterstützt ...e5.} 7.Nc3 {Entwickelt.} e5 {Zentrumsschlag.} 8.e4 {Weiß baut das Zentrum aus.} c6 {Kontrolliert d5.} 9.h3 {Verhindert ...Sg4.} Qb6 {Druck auf d4 und b2. [b6d4r b6b2r]}` },
  { name: 'London-System',
    pgn: `1.d4 Nf6 2.Bf4 {London-System: Der Läufer kontrolliert e5.} g6 {Fianchetto.} 3.e3 {Stützt d4.} Bg7 {Lange Diagonale.} 4.Nf3 {Entwickelt.} O-O {König in Sicherheit.} 5.Be2 {Entwickelt.} d6 {Bereitet ...e5 oder ...c5 vor.} 6.h3 {Gibt dem Lf4 ein Rückzugsfeld und verhindert ...Sh5/...Lg4.} c5 {Der Schlag gegen d4! [c5d4r]} 7.c3 {Stützt d4.} Qb6 {Angriff auf b2! [b6b2r]} 8.Qb3 {Deckt b2.} Be6 {Tempo auf die Dame. [e6b3r]} 9.Qxb6 {Damentausch.} axb6 {Die a-Linie ist offen – angenehm für Schwarz. [a8a2r]}` },
  { name: 'London über 2.Sf3',
    pgn: `1.d4 Nf6 2.Nf3 {Flexibel – London, Colle oder 3.c4 sind möglich.} g6 {Fianchetto.} 3.Bf4 {London-System.} Bg7 {Lange Diagonale.} 4.e3 {Stützt d4.} O-O {König in Sicherheit.} 5.Be2 {Entwickelt.} d6 {Bereitet ...c5 vor.} 6.h3 {Rückzugsfeld für den Lf4.} c5 {Angriff auf d4. [c5d4r]} 7.c3 {Stützt d4.} Qb6 {Angriff auf b2. [b6b2r]} 8.Qb3 {Deckt b2.} Be6 {Tempo auf die Dame. [e6b3r]}` },
  { name: 'Trompowsky 2.Lg5',
    pgn: `1.d4 Nf6 2.Bg5 {Trompowsky: Weiß droht, deinen Springer zu tauschen. [g5f6r]} e6 {Wenn Weiß tauscht, nimmt die Dame zurück.} 3.e4 {Zentrum.} h6 {Stellt den Läufer zur Rede.} 4.Bxf6 {Weiß tauscht.} Qxf6 {Du hast das Läuferpaar.} 5.Nc3 {Entwickelt.} d6 {Solide – ...g6 und ...Lg7 folgen.}` },
  { name: 'Colle-System',
    pgn: `1.d4 Nf6 2.Nf3 g6 3.e3 {Colle: Weiß baut solide auf.} Bg7 {Lange Diagonale.} 4.Bd3 {Der Läufer zielt auf h7.} O-O {König in Sicherheit.} 5.O-O {König in Sicherheit.} d6 {Bereitet ...e5 vor.} 6.c3 {Stützt d4.} Nbd7 {Unterstützt ...e5.} 7.Nbd2 {Entwickelt.} e5 {Zentrum öffnen – der Lg7 wird stark. [e5d4r]}` }
  ]
}
];

// ---------- Abzweigungen ----------
// Schlüssel: Zugfolge (englische Notation) bis VOR der Abzweigung. text = worum es geht, opts = Erklärung je Fortsetzung.
const SIC_START = {
  text: 'Gegen Sizilianisch muss Weiß sich früh entscheiden: offener Sizilianer mit d4 (scharf, viel Theorie) oder ein Anti-Sizilianer, mit dem Weiß deiner Theorie ausweichen will.',
  opts: {
    Nf3: 'Der Hauptweg: Weiß bereitet d4 vor und will das Zentrum öffnen – oder nach 2...d6 mit 3.Lb5+ ausweichen.',
    c3: 'Alapin: Weiß will mit d4 ein Bauernzentrum bauen und auf c3 zurücknehmen. Du antwortest ...Sf6, weil Weiß e4 nicht mehr mit Sc3 decken kann.',
    d4: 'Smith-Morra-Gambit: Weiß opfert einen Bauern für schnelle Entwicklung. Du lehnst mit ...Sf6 ab und landest in einer Alapin-Stellung – so umgehst du die gefährlichen Gambit-Angriffe.',
    Nc3: 'Weiß verzichtet erst einmal auf d4: entweder Königsangriff mit f4 (Grand Prix) oder ruhig mit g3 (Geschlossen). ...Sc6 und ...g6 passen gegen beides.'
  }
};
const SIC_D6 = {
  text: 'Nach 2...d6 entscheidet Weiß, ob er in den offenen Sizilianer geht oder lieber ruhig spielt.',
  opts: {
    d4: 'Offener Sizilianer: Weiß tauscht auf d4 und bekommt freie Entwicklung. Du bekommst dafür die halboffene c-Linie und zwei Zentralbauern (d und e) gegen einen.',
    'Bb5+': 'Moskauer Variante: Weiß weicht der Theorie aus und tauscht Läufer. Nach ...Ld7 wird es ruhiger – du stehst solide und spielst später ...e6 und ...d5.'
  }
};
export const BRANCHES = {
  drache: {
    'e4 c5': SIC_START,
    'e4 c5 Nf3 d6': SIC_D6,
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6': {
      text: 'Der wichtigste Moment im Drachen: Hier entscheidet Weiß, wie aggressiv die Partie wird. Davon hängt ab, welchen Plan du verfolgst.',
      opts: {
        Be3: 'Jugoslawischer Angriff – die gefährlichste Antwort. Weiß plant f3, Dd2, 0-0-0 und den Bauernsturm h4–h5. Es wird ein Rennen: Dein Gegenangriff über die c-Linie muss schneller sein.',
        Be2: 'Klassisch: Weiß rochiert kurz und spielt ruhig. Es gibt keinen direkten Königsangriff, deshalb kämpfst du in Ruhe mit ...Le6, ...Dc8 und ...Td8 um das Zentrum.',
        f4: 'Levenfish: Weiß droht sofort e5 und will deinen Springer vertreiben. Darum zuerst ...Sbd7 und ...Dc7, die e5 kontrollieren – das normale ...Lg7 wäre hier ein Fehler wegen e5!',
        g3: 'Fianchetto: Der Läufer auf g2 kontrolliert d5. Ruhiges Spiel – dein Plan ist der Damenflügel mit ...Tb8 und ...b5–b4.'
      }
    },
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6': {
      text: 'Weiß muss entscheiden, wie er ...d5 verhindert. Das ist im Drachen der Befreiungszug: Gelingt er dir, öffnet sich das Zentrum, bevor Weiß angreifen kann.',
      opts: {
        Bc4: 'Der Läufer kontrolliert d5 und verhindert ...d5. Dafür kostet er Zeit, und du greifst ihn mit ...Ld7, ...Tc8 und ...Se5–c4 an. Der Hauptweg.',
        'O-O-O': 'Weiß rochiert sofort. Ohne Lc4 ist d5 nicht kontrolliert – deshalb schlägst du sofort mit 9...d5! zu und öffnest das Zentrum gegen den weißen König.'
      }
    },
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5 h4': {
      text: 'Nach 12.h4 entscheidest du, wie du auf den h-Bauern reagierst. Beide Züge sind gut, führen aber zu ganz verschiedenen Stellungen.',
      opts: {
        Nc4: 'Hauptvariante: Du ignorierst den Angriff und setzt auf Gegenspiel. Nach dem Tausch steht dein Turm stark auf c4, Weiß öffnet dafür mit h5 die h-Linie. Ein scharfes Rennen, in dem du genau rechnen musst.',
        h5: 'Soltis: Du stoppst den h-Bauern sofort, sodass sich die h-Linie nicht öffnen kann. Weiß muss mühsam mit Lg5 und g4 hebeln. Ruhiger und leichter zu spielen – gut, wenn du den Angriff gar nicht erst zulassen willst.'
      }
    },
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5': {
      text: 'Weiß hat zwei Möglichkeiten gegen 9...d5. Es entsteht fast dieselbe Stellung, nur die Zugreihenfolge ist anders.',
      opts: {
        exd5: 'Weiß nimmt zuerst auf d5. Nach ...Sxd5 tauscht er auf c6, und deine b-Linie öffnet sich.',
        Nxc6: 'Weiß tauscht zuerst auf c6, damit dein Springer nicht auf d4 drückt. Nach ...bxc6 und exd5 Sxd5 hast du dieselbe Struktur.'
      }
    },
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5 exd5 Nxd5 Nxc6 bxc6 Bd4 e5 Bc5 Be6': {
      text: 'Schwarz hat den Tf8 stehen lassen – ein bewusstes Qualitätsopfer. Jetzt entscheidet Weiß, ob er es annimmt.',
      opts: {
        Ne4: 'Weiß lehnt ab: Das ist die Hauptvariante. Er bringt den Springer ins Spiel, und du ziehst den Turm mit ...Te8 in Sicherheit.',
        Bxf8: 'Weiß nimmt an und gewinnt Turm gegen Läufer. Dafür bekommst du Läuferpaar, offene b-Linie und Angriff auf den König auf c1 – praktisch sehr gefährlich für Weiß.'
      }
    },
    'e4 c5 Nc3 Nc6': {
      text: 'Nach 2.Sc3 zeigt Weiß jetzt, welcher Aufbau kommt.',
      opts: {
        g3: 'Geschlossen: ruhiger Aufbau mit g3, Lg2, d3 und später f4. Du spielst spiegelbildlich und suchst Gegenspiel am Damenflügel mit ...Tb8 und ...b5.',
        f4: 'Grand Prix: Weiß will schnell f5 und einen Königsangriff. Deshalb ...e6 und ...Sge7 – du kontrollierst f5 und befreist dich dann mit ...d5.'
      }
    }
  },
  najdorf: {
    'e4 c5': { text: SIC_START.text, opts: { Nf3: SIC_START.opts.Nf3, c3: SIC_START.opts.c3, d4: SIC_START.opts.d4 } },
    'e4 c5 Nf3 d6': SIC_D6,
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6': {
      text: 'Gegen den Najdorf gibt es viele Systeme. Faustregel: Gegen ruhige Systeme spielst du meist ...e5, gegen aggressive Läuferzüge (Lg5, Lc4) meist ...e6.',
      opts: {
        Be3: 'Englischer Angriff: Weiß plant f3, Dd2, 0-0-0 und g4–g5. Du spielst ...e5, kämpfst um d5 und startest den Gegenangriff mit ...b5–b4.',
        Bg5: 'Die schärfste Variante: Lg5 fesselt den Sf6, f4 droht e5. Hier ist ...e6 besser als ...e5, weil dein Springer Halt braucht und e5 sonst zur Schwäche würde.',
        Be2: 'Ruhiges System mit kurzer Rochade. Du antwortest ...e5 – beide kämpfen positionell um das Feld d5.',
        Bc4: 'Der Läufer zielt auf f7 und e6. Mit ...e6 schließt du die Diagonale, danach kommt ...b5 mit Tempo auf den Läufer.',
        h3: 'Weiß will g4 spielen und deinen Springer vertreiben. Du antwortest ...e5 und verhinderst g4 dauerhaft mit ...h5.',
        f4: 'Weiß droht e5. Mit ...e5 stellst du sofort den Springer und den Bauern f4 in Frage.',
        g3: 'Fianchetto: Der Lg2 kontrolliert d5. Du spielst ...e5, entwickelst dich und gewinnst mit ...b5 Raum am Damenflügel.'
      }
    },
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5': {
      text: 'Dein ...e5 vertreibt den Springer. Wohin er geht, bestimmt den Charakter der Partie.',
      opts: {
        Nb3: 'Der klassische Rückzug: Weiß bleibt beim Plan f3, Dd2, 0-0-0, g4. Du bringst den Lc8 nach e6, um d5 zu kontrollieren.',
        Nf3: 'Weiß bleibt flexibel und zielt mit Lc4 und Sg5 auf d5 und f7. Du deckst g5 mit ...Le7 und tauschst den Lc4 mit ...Le6.'
      }
    }
  },
  italienisch: {
    'e4 e5 Nf3 Nc6 Bc4': {
      text: 'Schwarz hat mehrere Antworten auf 3.Lc4. Zwei sind echte Hauptzüge (...Lc5, ...Sf6), die anderen sind passiv oder eine Falle.',
      opts: {
        Bc5: 'Giuoco Piano: Schwarz spiegelt deinen Aufbau. Du spielst c3 und d3 und baust langsam auf – das Manöver Sd2–f1–g3 ist der Kern deines Plans.',
        Nf6: 'Zweispringerspiel: Schwarz greift sofort e4 an. Du kannst ruhig mit d3 decken oder scharf mit Sg5 auf f7 losgehen.',
        Nd4: 'Eine Falle (Blackburne-Shilling)! Nicht Sxe5?, sondern einfach Sxd4 – danach steht Schwarz schlechter.',
        Be7: 'Ungarisch: passiv. Du bestrafst das mit d4 und mehr Raum im Zentrum.',
        d6: 'Passiv: Der Lf8 ist eingesperrt. Du baust mit c3 und d4 das ideale Zentrum.'
      }
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3': {
      text: 'Im Pianissimo hat Schwarz zwei normale Fortsetzungen. Dein Plan bleibt gleich, nur ein Detail ändert sich.',
      opts: {
        d6: 'Schwarz deckt e5 und entwickelt normal. Du spielst den Standardplan: 0-0, Lb3, Sbd2–f1–g3.',
        a6: 'Schwarz macht a7 frei, damit sein Läufer sicher steht, und will ...b5 spielen. Deshalb antwortest du mit a4 – das verhindert ...b5 und gewinnt Raum.'
      }
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6': {
      text: 'Hier entscheidest du selbst: ruhig oder scharf.',
      opts: {
        d3: 'Ruhig: Du deckst e4 und kommst in Pianissimo-Stellungen mit bekanntem Plan. Die Empfehlung für den Alltag.',
        Ng5: 'Scharf: Du greifst f7 mit Springer und Läufer an. Schwarz muss genau spielen (5...Sa5!), sonst gewinnst du schnell. Lohnt sich gegen Gegner, die die Theorie nicht kennen.'
      }
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 d3': {
      text: 'Nach deinem ruhigen 4.d3 wählt Schwarz seinen Aufbau.',
      opts: {
        Bc5: 'Schwarz geht in die Giuoco-Stellung – mit c3 landest du im Pianissimo.',
        Be7: 'Solider, aber passiver. Schwarz will mit ...Sa5 deinen Läufer tauschen – deshalb weichst du mit Lb5–a4–c2 aus.'
      }
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5': {
      text: 'Nach 5.exd5 entscheidet sich, ob Schwarz die Theorie kennt.',
      opts: {
        Na5: 'Die richtige Antwort: Schwarz greift deinen Läufer an und opfert dafür einen Bauern für schnelle Entwicklung.',
        Nxd5: 'Ein Fehler: Der Springer auf d5 steht ungedeckt, f7 ist schwach. Mit 6.d4! öffnest du das Zentrum, während der schwarze König noch in der Mitte steht.'
      }
    }
  },
  skandi: {
    'e4 d5 exd5': {
      text: 'Schwarz muss den Bauern zurückholen – mit der Dame oder mit dem Springer.',
      opts: {
        Qxd5: 'Klassisch: Die Dame nimmt sofort, steht aber früh im Spiel. Dein Plan: Sc3 mit Tempo und schnelle Entwicklung.',
        Nf6: 'Modern: Schwarz holt den Bauern mit dem Springer, ohne die Dame zu zeigen. Du spielst d4 und nimmst später mit c4 Raum.'
      }
    },
    'e4 d5 exd5 Qxd5 Nc3': {
      text: 'Wohin mit der Dame? Jedes Feld hat Vor- und Nachteile, und dein Plan richtet sich danach.',
      opts: {
        Qa5: 'Hauptvariante: Die Dame steht aktiv, ist aber auf der Diagonale a5–e1 anfällig für Abzugsangriffe (Ld2 und dann ein Springerzug).',
        Qd6: 'Die Dame steht zentral, aber Sb5 kann sie angreifen. Nach ...a6 spielst du g3 und Lg2.',
        Qd8: 'Sehr solide, aber passiv. Du gewinnst Raum und holst dir mit h3 das Läuferpaar.',
        'Qe5+': 'Schach, aber kein guter Zug: Nach Le2 und Sf3 gewinnst du Tempo auf die Dame.'
      }
    },
    'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4': {
      text: 'Wohin kommt der schwarze Läufer? Davon hängt dein nächster Plan ab.',
      opts: {
        Bf5: 'Der Läufer zielt auf c2. Du spielst Ld2, De2 und die lange Rochade, danach d4–d5.',
        Bg4: 'Der Läufer fesselt deinen Sf3. Mit h3 und g4 jagst du ihn und spielst dann Se5 mit Druck auf f7.'
      }
    },
    'e4 d5 exd5 Nf6 d4': {
      text: 'Holt Schwarz den Bauern sofort zurück oder opfert er ihn?',
      opts: {
        Nxd5: 'Normal: Der Springer kommt zurück ins Zentrum. Mit c4 vertreibst du ihn später und gewinnst Raum.',
        Bg4: 'Portugiesisch: Schwarz opfert den Bauern für Entwicklung. Du hältst ihn mit f3, Lb5+ und c4 fest.'
      }
    }
  },
  kid: {
    'd4 Nf6': {
      text: 'Weiß wählt sein System. Dein Aufbau Sf6–g6–Lg7–0-0–d6 bleibt fast immer gleich – nur der Zentrumsschlag (...e5 oder ...c5) hängt vom System ab.',
      opts: {
        c4: 'Der Hauptweg: Weiß will mit c4, Sc3 und e4 ein großes Zentrum. Du greifst es später mit ...e5 an.',
        Bf4: 'London-System: solider Aufbau mit Lf4, e3, c3. Hier wirkt ...c5 mit ...Db6 besonders gut, weil b2 ungedeckt ist.',
        Nf3: 'Flexibel: Weiß kann London, Colle oder doch c4 spielen. Du spielst einfach ...g6 weiter.',
        Bg5: 'Trompowsky: Weiß droht Lxf6 und will deine Bauern verdoppeln. Mit ...e6 kann deine Dame zurücknehmen.'
      }
    },
    'd4 Nf6 c4 g6': {
      text: 'Wie entwickelt Weiß den Springer?',
      opts: {
        Nc3: 'Weiß bereitet e4 vor – das große Zentrum kommt.',
        Nf3: 'Weiß stellt den Läufer mit g3 nach g2. Ruhigeres Spiel: Du bereitest ...e5 mit ...Sbd7 vor.'
      }
    },
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6': {
      text: 'Wie baut Weiß sein Zentrum aus? Davon hängt ab, ob du mit ...e5 oder ...c5 zuschlägst.',
      opts: {
        Nf3: 'Klassisch: natürliche Entwicklung. Du spielst ...0-0 und dann ...e5.',
        f3: 'Sämisch: Weiß festigt e4 und plant oft die lange Rochade. Du spielst ...e5 und ...c6, um mit ...b5 Gegenspiel zu bekommen.',
        f4: 'Vierbauernangriff: Weiß hat ein riesiges Zentrum und droht e5. Deshalb sofort ...c5 – ein großes Zentrum musst du angreifen, bevor es dich erdrückt.'
      }
    },
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5': {
      text: 'Nach 6...e5 muss Weiß klären, was mit der Spannung im Zentrum passiert. Jede Antwort führt zu einem anderen Stellungstyp.',
      opts: {
        'O-O': 'Weiß hält die Spannung. Du erhöhst mit ...Sc6 den Druck, Weiß schließt mit d5 – dann folgt der klassische Königsangriff mit ...f5.',
        dxe5: 'Weiß tauscht ins Endspiel. Keine Angst, das ist ausgeglichen. Dein Ziel ist Aktivität, zum Beispiel ...c6 gegen Sd5.',
        d5: 'Weiß schließt das Zentrum sofort. Du spielst ...a5 und ...Sa6–c5 – der Springer steht dort ideal.',
        Be3: 'Gligoric: Der Läufer deckt d4. Du greifst ihn mit ...Sg4 an und gewinnst Tempo.'
      }
    },
    'd4 Nf6 Nf3 g6': {
      text: 'Nach 2.Sf3 zeigt Weiß jetzt, welchen ruhigen Aufbau er wählt.',
      opts: {
        Bf4: 'London-Aufbau: Auch hier hilft ...c5 mit ...Db6 gegen b2.',
        e3: 'Colle: sehr ruhig. Du bereitest mit ...Sbd7 den Hebel ...e5 vor.'
      }
    }
  }
};
