const mongoose = require("mongoose");

const mongoURI = "mongodb://127.0.0.1:27017/cloud-library";

const seed = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("✅ Connexion à MongoDB réussie.");

        // 1. On crée ou récupère une catégorie pour satisfaire la validation
        const Categorie = mongoose.model("Categorie", new mongoose.Schema({ nom: String }));
        let maCat = await Categorie.findOne({ nom: "Informatique" });
        if (!maCat) {
            maCat = await Categorie.create({ nom: "Informatique" });
        }

        // 2. On définit le modèle Livre (doit correspondre à ton livre.js)
        const Livre = mongoose.model("Livre", new mongoose.Schema({
            titre: String,
            auteur: String,
            isbn: String,
            categorie: mongoose.Schema.Types.ObjectId,
            quantite: Number,
            exemplairesDisponibles: Number,
            isActive: Boolean
        }), "livres");

        // 3. Nettoyage
        await Livre.deleteMany({});
        console.log("🗑️  Anciens livres supprimés.");

        // 4. Insertion des données conformes
        const listeDeLivres = [
            {
                titre: "React.js Mastery",
                auteur: "Houdoud Abderahman",
                isbn: "978-0123456789",
                categorie: maCat._id,
                quantite: 10,
                exemplairesDisponibles: 10,
                isActive: true
            },
            {
                titre: "Node.js Guide",
                auteur: "Expert Backend",
                isbn: "978-0987654321",
                categorie: maCat._id,
                quantite: 5,
                exemplairesDisponibles: 5,
                isActive: true
            },
            {
                titre: "MongoDB pour tous",
                auteur: "Data Master",
                isbn: "978-1122334455",
                categorie: maCat._id,
                quantite: 8,
                exemplairesDisponibles: 8,
                isActive: true
            }
        ];

        await Livre.insertMany(listeDeLivres);
        console.log("📚 3 livres conformes ajoutés avec succès !");

        mongoose.connection.close();
        console.log("--- Mission terminée ---");
        process.exit(0);

    } catch (error) {
        console.error("❌ Erreur :", error.message);
        process.exit(1);
    }
};

seed();