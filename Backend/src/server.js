const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");
const app = require("./app");

// Start server
const startServer = async () => {
  try {
    // 1. Connexion à la DB (que tu as déjà fixée dans db.js)
    await connectDB();

    // 2. CORRECTION : On donne une valeur par défaut (5000) 
    // car ton fichier .env n'est pas détecté.
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`✅ Serveur lancé sur http://localhost:${PORT}`);
      console.log("🚀 Tu peux maintenant rafraîchir ta page React !");
    });
  } catch (error) {
    console.error("❌ Impossible de démarrer le serveur :");
    console.error(error.message);
  }
};

startServer();