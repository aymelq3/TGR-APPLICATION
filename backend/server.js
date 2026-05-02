const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'signup'
});

db.connect((err) => {
  if (err) {
    console.error('Erreur de connexion à la base de données MySQL :', err);
  } else {
    console.log('Connexion à la base de données MySQL réussie');
  }
});

    app.post('/signup', (req, res) => {
  const { nom, prenom, email, password } = req.body;
  const sql = "INSERT INTO login (nom, prenom, email, password) VALUES (?, ?, ?, ?)";
  const values = [nom, prenom, email, password];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Erreur lors de l\'insertion des données :', err);
      res.status(500).json({ error: 'Erreur lors de l\'inscription' });
    } else {
      console.log('Données insérées avec succès');
      res.status(200).json({ message: 'Inscription réussie' });
    }
  });
});

    app.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: "Veuillez fournir une adresse e-mail et un mot de passe." });
  }

  const sql = "SELECT * FROM login WHERE email = ?";
  db.query(sql, [email], (err, results) => {
    if (err) {
      console.error('Erreur lors de la recherche de l\'utilisateur :', err);
      return res.status(500).json({ error: "Erreur lors de la recherche de l'utilisateur." });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: "Utilisateur non trouvé." });
    }
    
    const user = results[0];
    
    if (user.password !== password) {
      return res.status(401).json({ error: "Mot de passe incorrect." });
    }

    // Si l'email et le mot de passe correspondent, vous pouvez autoriser l'accès.
    res.status(200).json({ message: "Connexion réussie." });
  });
});
    app.post('/ajouter-pret', (req, res) => {
  const { dateCreation, objet, soldeCourant, observation, preteur, devise, nombreTranche, dateEchange, montantCapital, montantTinieret, montantCommission } = req.body;

  if (!dateCreation || !objet || !soldeCourant || !observation || !preteur || !devise || !nombreTranche || !dateEchange || !montantCapital || !montantTinieret || !montantCommission) {
    return res.status(400).json({ error: 'Veuillez fournir toutes les valeurs nécessaires.' });
  }

  const sql = `INSERT INTO pret (dateCreation, objet, soldeCourant, observation, preteur, devise, nombreTranche, dateEchange, montantCapital, montantTinieret, montantCommission) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [dateCreation, objet, soldeCourant, observation, preteur, devise, nombreTranche, dateEchange, montantCapital, montantTinieret, montantCommission], (err, result) => {
    if (err) {
      console.error('Erreur lors de l\'insertion des données :', err);
      return res.status(500).json({ error: 'Erreur lors de l\'insertion des données.' });
    }
    console.log('Données insérées avec succès');
    res.status(200).json({ message: 'Données insérées avec succès' });
  });
});
   app.get('/afficher-pret', (req, res) => {
  const sql = 'SELECT * FROM pret'; // Sélectionnez toutes les colonnes de la table "pret"
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Erreur lors de la récupération des données des prêts :', err);
      return res.status(500).json({ error: 'Erreur lors de la récupération des données des prêts.' });
    }
    res.status(200).json(results); // Renvoie les données des prêts sous forme de réponse JSON
  });
});
   app.delete('/supprimer-pret/:id', (req, res) => {
  const pretId = req.params.id;

  const sql = 'DELETE FROM pret WHERE id = ?';

  db.query(sql, pretId, (err, result) => {
    if (err) {
      console.error('Erreur lors de la suppression du prêt :', err);
      return res.status(500).json({ error: 'Erreur lors de la suppression du prêt.' });
    }
    console.log('Prêt supprimé avec succès');
    res.status(200).json({ message: 'Prêt supprimé avec succès' });
  });
});
   app.get('/rechercher-pret/:preteur', (req, res) => {
  const preteur = req.params.preteur;

  const sql = 'SELECT * FROM pret WHERE preteur = ?';

  db.query(sql, preteur, (err, results) => {
    if (err) {
      console.error('Erreur lors de la récupération des prêts du prêteur :', err);
      return res.status(500).json({ error: 'Erreur lors de la récupération des prêts du prêteur.' });
    }
    res.status(200).json(results);
  });
}); 
  app.put('/modifier-pret/:id', (req, res) => {
  const id = req.params.id;
  const { objet, soldeCourant, observation, devise, nombreTranche, dateEchange, montantCapital, montantTinieret, montantCommission } = req.body;

  const sql = 'UPDATE pret SET objet = ?, soldeCourant = ?, observation = ?, devise = ?, nombreTranche = ?, dateEchange = ?, montantCapital = ?, montantTinieret = ?, montantCommission = ? WHERE id = ?';

  db.query(sql, [objet, soldeCourant, observation, devise, nombreTranche, dateEchange, montantCapital, montantTinieret, montantCommission, id], (err, result) => {
    if (err) {
      console.error('Erreur lors de la modification du prêt :', err);
      return res.status(500).json({ error: 'Erreur lors de la modification du prêt.' });
    }
    console.log('Prêt modifié avec succès');
    res.status(200).json({ message: 'Prêt modifié avec succès' });
  });
});
 
app.post('/ajouter-devise', (req, res) => {
  const { devise, valeur_en_dh } = req.body;

  // Vérifier si toutes les valeurs nécessaires sont fournies
  if (!devise || !valeur_en_dh) {
    return res.status(400).json({ error: 'Veuillez fournir la devise et sa valeur en dirhams.' });
  }

  // Requête SQL pour insérer une nouvelle devise dans la table "devise"
  const sql = 'INSERT INTO devise (devise, valeur_en_dh) VALUES (?, ?)';
  const values = [devise, valeur_en_dh];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Erreur lors de l\'insertion de la devise :', err);
      return res.status(500).json({ error: 'Erreur lors de l\'insertion de la devise.' });
    }
    console.log('Nouvelle devise insérée avec succès');
    res.status(200).json({ message: 'Nouvelle devise insérée avec succès' });
  });
});
app.get('/liste-devise', (req, res) => {
  const sql = 'SELECT * FROM devise'; // Sélectionnez toutes les colonnes de la table "devise"
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Erreur lors de la récupération des devises :', err);
      return res.status(500).json({ error: 'Erreur lors de la récupération des devises.' });
    }
    res.status(200).json(results); // Renvoie les données des devises sous forme de réponse JSON
  });
});

// Route pour rechercher une devise par son nom
app.get('/rechercher-devise/:devise', (req, res) => {
  const nomDevise = req.params.devise;

  const sql = 'SELECT * FROM devise WHERE devise = ?';
  
  db.query(sql, [nomDevise], (err, results) => {
    if (err) {
      console.error('Erreur lors de la recherche de la devise :', err);
      return res.status(500).json({ error: 'Erreur lors de la recherche de la devise.' });
    }
    res.status(200).json(results);
  });
});
app.delete('/supprimer-devise/:id', (req, res) => {
  const id = req.params.id;

  const sql = 'DELETE FROM devise WHERE id = ?';

  db.query(sql, id, (err, result) => {
    if (err) {
      console.error('Erreur lors de la suppression de la devise :', err);
      return res.status(500).json({ error: 'Erreur lors de la suppression de la devise.' });
    }
    console.log('Devise supprimée avec succès');
    res.status(200).json({ message: 'Devise supprimée avec succès' });
  });
});
app.put('/modifier-devise/:id', (req, res) => {
  const id = req.params.id;
  const { devise, valeur_en_dh } = req.body; // Utilisation des noms de colonnes correspondant à votre schéma de base de données

  const sql = 'UPDATE devise SET devise = ?, valeur_en_dh = ? WHERE id = ?'; // Utilisation des noms de colonnes correspondant à votre schéma de base de données

  db.query(sql, [devise, valeur_en_dh, id], (err, result) => {
    if (err) {
      console.error('Erreur lors de la modification de la devise :', err);
      return res.status(500).json({ error: 'Erreur lors de la modification de la devise.' });
    }
    console.log('Devise modifiée avec succès');
    res.status(200).json({ message: 'Devise modifiée avec succès' });
  });
});
app.post('/ajouter-preteur', (req, res) => {
  const { maturite, designation, adresse } = req.body;

  if (!maturite || !designation || !adresse) {
    return res.status(400).json({ error: 'Veuillez fournir toutes les valeurs nécessaires.' });
  }

  const sql = `INSERT INTO preteur (maturite, designation, adresse) VALUES (?, ?, ?)`;
  const values = [maturite, designation, adresse];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Erreur lors de l\'insertion des données :', err);
      return res.status(500).json({ error: 'Erreur lors de l\'insertion des données.' });
    }
    console.log('Données insérées avec succès');
    res.status(200).json({ message: 'Données insérées avec succès' });
  });
});
app.get('/preteurs', (req, res) => {
  const sql = 'SELECT * FROM preteur'; // Sélectionnez toutes les colonnes de la table "preteur"
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Erreur lors de la récupération des prêteurs :', err);
      return res.status(500).json({ error: 'Erreur lors de la récupération des prêteurs.' });
    }
    res.status(200).json(results); // Renvoie les données des prêteurs sous forme de réponse JSON
  });
});

// Recherche un prêteur par son ID
app.get('/rechercher-preteur/:maturite', (req, res) => {
  const preteurId = req.params.maturite;

  const sql = 'SELECT * FROM preteur WHERE id = ?';

  db.query(sql, preteurId, (err, results) => {
    if (err) {
      console.error('Erreur lors de la recherche du prêteur :', err);
      return res.status(500).json({ error: 'Erreur lors de la recherche du prêteur.' });
    }
    res.status(200).json(results);
  });
});

// Modifier un prêteur
app.put('/modifier-preteur/:maturite', (req, res) => {
  const preteurId = req.params.maturite;
  const { maturite, designation, adresse } = req.body;

  const sql = 'UPDATE preteur SET maturite = ?, designation = ?, adresse = ? WHERE id = ?';

  db.query(sql, [maturite, designation, adresse, preteurId], (err, result) => {
    if (err) {
      console.error('Erreur lors de la modification du prêteur :', err);
      return res.status(500).json({ error: 'Erreur lors de la modification du prêteur.' });
    }
    console.log('Prêteur modifié avec succès');
    res.status(200).json({ message: 'Prêteur modifié avec succès' });
  });
});

// Supprimer un prêteur
app.delete('/supprimer-preteur/:id', (req, res) => {
  const preteurId = req.params.id;

  const sql = 'DELETE FROM preteur WHERE id = ?';

  db.query(sql, preteurId, (err, result) => {
    if (err) {
      console.error('Erreur lors de la suppression du prêteur :', err);
      return res.status(500).json({ error: 'Erreur lors de la suppression du prêteur.' });
    }
    console.log('Prêteur supprimé avec succès');
    res.status(200).json({ message: 'Prêteur supprimé avec succès' });
  });
});


// Démarrer le serveur sur le port 8082
app.listen(8082, () => {
  console.log('Serveur en écoute sur le port 8082');
});

