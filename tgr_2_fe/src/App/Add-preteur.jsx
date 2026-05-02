import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function AjouterPreteur() {
  const [maturite, setMaturite] = useState('');
  const [designation, setDesignation] = useState('');
  const [adresse, setAdresse] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post('http://localhost:8082/ajouter-preteur', {
        maturite: maturite,
        designation: designation,
        adresse: adresse
      });
      setMessage(response.data.message);
      console.log(response.data.message); // Affichage du message dans la console
    } catch (error) {
      console.error('Erreur lors de l\'ajout du prêteur:', error);
      setMessage('Une erreur s\'est produite lors de l\'ajout du prêteur');
    }
  };

  return (
    <div className="app-container">
      <header className='header'>
        <img src={"./image/tgr/fadwa.jpg"} alt="Logo" className="logo" />
      </header>
      <h1>Gestion De La Dette Publique</h1>
      <div className="content">
        <div className="navigation">
        <ul>
            <li><Link to="/home"><p className='gg'>Ajouter un prêt</p></Link></li><hr />
            <li><Link to="/add-preteur"><p className='gg'>Ajouter Prêteur</p></Link></li><hr />
            <li><Link to="/add-devise"><p className='gg'>Ajouter Devise</p></Link></li><hr />
            <li><Link to="/listePret"><p className='gg'>Liste  Prêts</p></Link></li><hr />
            <li><Link to="/listepreteur"><p className='gg'>Liste Preteurs</p></Link></li><hr />
            <li><Link to="/listedevise"><p className='gg'>Liste Devise</p></Link></li><hr />
            <li><Link to="/gerre-compte"><p className='gg'>Configuration du compte</p></Link></li>
          </ul>
        </div>

        <div className='form-container'>
         <form onSubmit={handleSubmit}>
         <div className='h3'><h3>Ajouter un prêteur :</h3></div>
            <div>
              <label>Maturité :</label>
              <input
                type="text"
                value={maturite}
                onChange={(e) => setMaturite(e.target.value)}
              />
            </div>
            <div>
              <label>Désignation :</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />
            </div>
            <div>
              <label>Adresse :</label>
              <input
                type="text"
                value={adresse}
                onChange={(e) => setAdresse(e.target.value)}
              />
            </div>
            <button type="submit">Ajouter</button>
          </form>
          
        </div>
      </div>
    </div>
  );
}

export default AjouterPreteur;
