const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // ON FORCE L'ADRESSE ICI (Plus besoin du .env pour la DB)
    const localURI = "mongodb://127.0.0.1:27017/cloud-library";
    
    console.log("--- Tentative de connexion forcée ---");

    const conn = await mongoose.connect(localURI);

    console.log(`✅ MongoDB connecté avec succès : ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ ERREUR CRITIQUE :");
    console.error(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;