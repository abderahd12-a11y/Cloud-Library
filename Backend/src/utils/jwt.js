const jwt = require("jsonwebtoken");

// CORRECTION : On définit des clés de secours car le .env n'est pas chargé
const ACCESS_SECRET = process.env.JWT_SECRET || "ma_cle_secrete_access_123";
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "ma_cle_secrete_refresh_456";

// Génération des tokens
const generateAccessToken = (id, role) =>
    jwt.sign({ id, role }, ACCESS_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "15m",
    });

const generateRefreshToken = (id, role) =>
    jwt.sign({ id, role }, REFRESH_SECRET, {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
    });

// Vérification
const verifyAccessToken = (token) => {
    try {
        return jwt.verify(token, ACCESS_SECRET);
    } catch {
        return null;
    }
};

const verifyRefreshToken = (token) => {
    try {
        return jwt.verify(token, REFRESH_SECRET);
    } catch {
        return null;
    }
};

// Décodage (sans vérification)
const decodeToken = (token) => {
    try {
        return jwt.decode(token);
    } catch {
        return null;
    }
};

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    verifyAccessToken,
    verifyRefreshToken,
    decodeToken,
};