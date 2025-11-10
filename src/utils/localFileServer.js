import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const tempDir = path.resolve(".temp-glb");
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);

app.get("/ar/:file", (req, res) => {
  const file = path.join(tempDir, req.params.file);
  if (fs.existsSync(file)) res.sendFile(file);
  else res.status(404).send("Not found");
});

export function startLocalServer() {
  const port = 5174; // anything free
  app.listen(port, () => console.log(`GLB server → http://localhost:${port}`));
  return { tempDir, port };
}
