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

## Vluchtresultaten

Bewaar een voltooid vluchtresultaat:

```bash
curl -X POST http://localhost:3000/flights \
  -H "Content-Type: application/json" \
  -d '{
    "destination": {"lat": 51.028, "lng": 4.479},
    "durationSec": 120,
    "topSpeedKmh": 180,
    "distanceM": 2500,
    "maxAltitudeM": 85,
    "landingErrorM": 12.5,
    "score": 7400
  }'
```

De response heeft HTTP-status `201` en bevat naast de verzonden gegevens een unieke `id`.

Haal alle opgeslagen resultaten op:

```bash
curl http://localhost:3000/flights
```

De gegevens worden alleen in het geheugen van de server bewaard en verdwijnen na een herstart. Er is nog geen database of frontendkoppeling toegevoegd.
