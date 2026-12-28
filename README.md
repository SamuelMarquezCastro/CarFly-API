# CarFly-API

Een minimale Node.js- en Express-basis voor de backend van CarFly.

## Vereisten

- Node.js 18 of hoger
- npm

## Installeren

```bash
npm install
```

## Starten

```bash
npm run dev
```

De server start lokaal op `http://localhost:3000`. De terminal toont de URL.

Voor een normale start zonder automatische herstart:

```bash
npm start
```

Controleer of de API bereikbaar is:

```bash
curl http://localhost:3000/health
```

Dit geeft als antwoord `{"status":"ok"}`. Dit project bevat nog geen database.
