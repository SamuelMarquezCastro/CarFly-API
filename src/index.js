import express from "express";
import { randomUUID } from "node:crypto";
import "dotenv/config";
import { MongoClient } from "mongodb";

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("MONGODB_URI is niet geconfigureerd");
}

const mongoClient = new MongoClient(mongoUri);
const database = mongoClient.db("carfly");
const flights = database.collection("flights");

app.use(express.json());

app.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

app.post("/flights", async (request, response, next) => {
  const body = request.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return response.status(400).json({
      error: "De request-body moet een JSON-object zijn",
    });
  }

  const requiredFields = [
    "destination",
    "durationSec",
    "topSpeedKmh",
    "distanceM",
    "maxAltitudeM",
    "landingErrorM",
    "score",
  ];

  const missingField = requiredFields.find((field) => body[field] === undefined);
  if (missingField) {
    return response.status(400).json({
      error: `Ontbrekend verplicht veld: ${missingField}`,
    });
  }

  const destination = body.destination;
  if (
    !destination ||
    typeof destination !== "object" ||
    !Number.isFinite(destination.lat) ||
    !Number.isFinite(destination.lng)
  ) {
    return response.status(400).json({
      error: "destination moet lat en lng bevatten als getallen",
    });
  }

  const numericFields = [
    "durationSec",
    "topSpeedKmh",
    "distanceM",
    "maxAltitudeM",
    "landingErrorM",
    "score",
  ];
  const invalidField = numericFields.find(
    (field) => typeof body[field] !== "number" || !Number.isFinite(body[field]),
  );
  if (invalidField) {
    return response.status(400).json({
      error: `${invalidField} moet een geldig getal zijn`,
    });
  }

  const flight = {
    id: randomUUID(),
    destination: {
      lat: destination.lat,
      lng: destination.lng,
    },
    durationSec: body.durationSec,
    topSpeedKmh: body.topSpeedKmh,
    distanceM: body.distanceM,
    maxAltitudeM: body.maxAltitudeM,
    landingErrorM: body.landingErrorM,
    score: body.score,
  };

  try {
    await flights.insertOne({ ...flight });
    return response.status(201).json(flight);
  } catch (error) {
    return next(error);
  }
});

app.get("/flights", async (_request, response, next) => {
  try {
    const results = await flights.find({}, { projection: { _id: 0 } }).toArray();
    return response.status(200).json(results);
  } catch (error) {
    return next(error);
  }
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && error.status === 400) {
    return response.status(400).json({
      error: "Ongeldige JSON in de request-body",
    });
  }

  return response.status(500).json({
    error: "Onverwachte serverfout",
  });
});

async function start() {
  await mongoClient.connect();
  app.listen(port, () => {
    console.log(`CarFly API draait op http://localhost:${port}`);
  });
}

async function shutdown() {
  await mongoClient.close();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

start().catch((error) => {
  console.error("Kan geen verbinding maken met MongoDB:", error.message);
  process.exit(1);
});
