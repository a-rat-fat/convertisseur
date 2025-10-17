import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

const PORT = process.env.PORT || 3000;

// Serve static files from /public
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "convertisseur_segment4.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur Convertisseur Segment4 en ligne sur http://localhost:${PORT}`);
});
