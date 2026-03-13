const express = require("express");
const { Client } = require("pg");

const app = express();
const port = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.send("Final Project is running");
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    app: "final-project",
    time: new Date().toISOString(),
  });
});

app.get("/db-check", async (req, res) => {
  const client = new Client({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: {
      rejectUnauthorized: false,
    },
  });

  try {
    await client.connect();
    const result = await client.query("SELECT NOW() as now");
    await client.end();

    res.json({
      status: "ok",
      db: "connected",
      server_time: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      db: "failed",
      message: error.message,
    });
  }
});

app.get("/cpu-test", (req, res) => {
  const end = Date.now() + 15000;
  while (Date.now() < end) {}
  res.send("CPU test finished");
});

app.listen(port, () => {
  console.log(`App started on port ${port}`);
});
