// server.js
import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(cors());

// Storage for uploaded GLB files
const tempDir = path.join(__dirname, "temp-glb");
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, tempDir),
  filename: (req, file, cb) => cb(null, file.originalname),
});
const upload = multer({ storage });

// Endpoint to receive uploaded GLB
app.post("/upload", upload.single("file"), (req, res) => {
  res.json({ url: `http://localhost:5174/ar/${req.file.filename}` });
});

// Serve static files so <model-viewer> can fetch them
app.use("/ar", express.static(tempDir));

app.get("/proxy", async (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).send("Missing ?url param");

  try {
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();
    res.setHeader("Content-Type", response.headers.get("content-type") || "image/jpeg");
    res.send(Buffer.from(buffer));
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).send("Failed to fetch image");
  }
});

app.listen(5174, () =>
  console.log("✅ AR backend running on http://localhost:5174/ar")
);
