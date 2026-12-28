import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`CarFly API draait op http://localhost:${port}`);
});
