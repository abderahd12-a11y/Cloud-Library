const mongoose = require('mongoose');

// On utilise l'adresse qu'on a forcée tout à l'heure
const mongoURI = "mongodb://127.0.0.1:27017/cloud-library";

const livres = [
    { titre: "React pour les Débutants", auteur: "Jean Codeur", categorie: "Informatique" },
    { titre: "Maîtriser Node.js", auteur: "Sarah Tech", categorie: "Informatique" },
    { titre: "Introduction à MongoDB", auteur: "Paul Data", categorie: "Base de données" }
];

const seedDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("Connexion pour le remplissage...");
        
        // Remplace 'Livre' par le nom de ton modèle si nécessaire
        const Livre = mongoose.model('Livre', new mongoose.Schema({
            titre: String,
            auteur: String,
            categorie: String
        }));

        await Livre.insertMany(livres);
        console.log("✅ 3 livres ont été ajoutés !");
        mongoose.connection.close();
    } catch (err) {
        console.log(err);
    }
};

seedDB();