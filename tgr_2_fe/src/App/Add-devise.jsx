import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Importer la composante Link
import axios from 'axios';

function AddDevise() {
  const [forme, setForme] = useState({
    devise: "",
    valeur: ""
  });

  const handleForm = (e) => {
    setForme({
      ...forme,
      [e.target.name]: e.target.value
    });
  }
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8082/ajouter-devise', {
        devise: forme.devise,
        valeur_en_dh: forme.valeur
      });
      console.log(response.data);
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la devise:', error);
    }
  }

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
          <div className='h3'><h3>Ajouter un Devise :</h3></div>
            <div>
              <label htmlFor="devise">Devise :</label>
              <input onChange={handleForm} type="text" id="devise" name="devise" />
            </div>
            <div>
              <label htmlFor="valeur">Valeur (en DH) :</label>
              <input onChange={handleForm} type="number" step="0.01" id="valeur" name="valeur" />
            </div>
            <button type='submit'>Ajouter</button>
            <div className='decnx'><Link to='/'>Deconnexion</Link></div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddDevise;
