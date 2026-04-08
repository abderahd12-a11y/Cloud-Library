const express = require("express");
const cors = require("cors");

const app = express();

// CORRECTION : On force les origines par défaut si le .env est absent
const defaultOrigins = "http://localhost:5173,http://localhost:3000";
const rawOrigins = process.env.CORS_ORIGIN || defaultOrigins;

const originesAutorisees = rawOrigins
  .split(",")
  .map((origine) => origine.trim())
  .filter(Boolean);

const optionsCors = {
  origin: (origin, callback) => {
    // Si on est en développement local, on peut être plus souple
    if (!origin || originesAutorisees.includes(origin)) {
      return callback(null, true);
    }

    return callback(
      new Error(`Origine CORS non autorisee: ${origin}`)
    );
  },
  credentials: true,
};

// Middleware
app.use(cors(optionsCors)); // Appliquer CORS avec les options fixées
app.use(express.json());

// Routes
const routes = require("./routes");
app.use("/api", routes);

// Route test
app.get("/", (req, res) => {
  res.send("API Bibliothèque fonctionne 🚀");
});

module.exports = app;