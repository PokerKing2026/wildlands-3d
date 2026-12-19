# Wildlands — 3D Open World
Browserbasiertes 3D-Erkundungsspiel mit Solo- und Online-Modus.

## Lokal starten
1. Node.js 20+ installieren.
2. Im Projektordner Terminal öffnen.
3. `npm install`
4. `npm start`
5. `http://localhost:10000` öffnen.

## Render veröffentlichen
GitHub-Repository verbinden, Render **Web Service** wählen:
- Runtime: Node
- Root Directory: leer
- Build Command: `npm install`
- Start Command: `npm start`

## Steuerung
WASD bewegen · Maus umsehen · Leertaste springen · Shift sprinten · ESC Menü.

Der Online-Modus synchronisiert Spielerpositionen über Socket.IO. Solo funktioniert ohne Serververbindung.
