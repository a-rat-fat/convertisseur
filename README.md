# 🚚 Convertisseur Segment 4 - Déploiement Railway

Outil de conversion et de suivi des livraisons Segment 4, prêt à être déployé sur Railway.

## 🚀 Déploiement

1. Crée un dépôt GitHub et y place ce dossier complet.
2. Sur [Railway.app](https://railway.app), clique sur **New Project → Deploy from GitHub repo**.
3. Sélectionne ton dépôt, Railway installera automatiquement Express et lancera `node server.js`.
4. L'application sera disponible à une URL publique du type :
   `https://convertisseur-segment4.up.railway.app`

## 📁 Structure
```
convertisseur-segment4/
├─ public/
│   └─ convertisseur_segment4.html
├─ server.js
├─ package.json
├─ railway.toml
└─ README.md
```

## 💡 Utilisation locale
```bash
npm install
npm start
```
Puis ouvre http://localhost:3000/
