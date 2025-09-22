import fs from "fs";
import path from "path";

export default function handler(req, res) {
  if (req.method === "POST") {
    try {
      const dataPath = path.join(process.cwd(), "data.json");

      // Lire le fichier existant ou créer un tableau vide si inexistant
      let existing = [];
      if (fs.existsSync(dataPath)) {
        existing = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
      }

      const newData = req.body;
      existing.push(newData);

      fs.writeFileSync(dataPath, JSON.stringify(existing, null, 2));
      res.status(200).json({ status: "Données envoyées ✅" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ status: "Erreur serveur ❌" });
    }
  } else {
    res.status(405).json({ error: "Méthode non autorisée" });
  }
}