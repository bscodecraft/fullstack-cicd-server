// Express application (exported separately from server.js so tests can use it
// without opening a real network port).
const express = require("express");
const { parseNumber, add, multiply } = require("./lib/calculator");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello from the Session 7 CI/CD server" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// GET /api/add?a=2&b=3  ->  { "result": 5 }
app.get("/api/add", (req, res) => {
  const a = parseNumber(req.query.a);
  const b = parseNumber(req.query.b);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return res.status(400).json({ error: "Query parameters a and b must be numbers" });
  }
  res.json({ result: add(a, b) });
});

// POST /api/multiply  { "a": 4, "b": 5 }  ->  { "result": 20 }
app.post("/api/multiply", (req, res) => {
  const { a, b } = req.body || {};
  if (typeof a !== "number" || typeof b !== "number") {
    return res.status(400).json({ error: "Body must contain numbers a and b" });
  }
  res.json({ result: multiply(a, b) });
});

// Anything else -> 404
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

module.exports = app;
