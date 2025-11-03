import express from "express";
const app = express();

app.get("/healthz", (_req, res) => res.json({ ok: true, service: "hello-api" }));
app.get("/", (_req, res) => res.json({ message: "Hello, DevOps!" }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`hello-api listening on :${port}`));
