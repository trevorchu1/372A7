import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jokeRoutes from "./routes/jokeRoutes.js";

dotenv.config();
const app = express();

// Parse JSON bodies BEFORE routes
app.use(cors());
app.use(express.json());
app.use((req, _res, next) => {
  console.log("REQ", {
    method: req.method,
    url: req.url,
    httpVersion: req.httpVersion,
    host: req.headers.host,
    upgrade: req.headers.upgrade || null,
    connection: req.headers.connection || null,
    via: req.headers.via || null,
    forwarded: req.headers.forwarded || null,
    xForwardedProto: req.headers["x-forwarded-proto"] || null,
  });
  next();
});


// Simple request logger (helps debug)
app.use((req, _res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Serve frontend from /public
app.use(express.static("public"));

// API routes
app.use("/jokebook", jokeRoutes);

// Health check
app.get("/health", (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
