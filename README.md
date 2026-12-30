# Muff

Ein kleiner Deutsch-Ungarisch-Trainer. Reine Web-App ohne Server und ohne Build. Der Fortschritt bleibt im Browser.

- `index.html`: die App. Mit `?vorschau` sind alle Kapitel offen, mit eigenem Spielstand.
- `studio.html`: Sätze einsprechen und Texte korrigieren. Die heruntergeladene `aufnahmen.json` ersetzt die Datei in diesem Ordner.
- `content.js`: alle Wörter, Sätze, Geschichten und Grammatik. Neues immer hinten anfügen.
- `fotos/<kapitel>.jpg`: optionale Bilder für die Erinnerungen. Das Kapitel dafür in `index.html` bei `window.FOTOS` eintragen.
