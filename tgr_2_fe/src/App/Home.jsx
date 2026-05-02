import React, { useState } from 'react';
import './Home.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [form, setForm] = useState({
    dateCreation: "",
    objet: "",
    soldeCourant: "",
    observation: "",
    preteur: "",
    devise: "",
    nombreTranche: "",
    dateEchange: "",
    montantCapital: "",
    montantTinieret: "",
    montantCommission: ""
  });

  const handleForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Faire une requête HTTP POST pour envoyer les données du formulaire à votre API
      const response = await axios.post('http://localhost:8082/ajouter-pret', form);
      
      // Si la requête est réussie, vous pouvez effectuer des actions supplémentaires ici, comme vider le formulaire ou afficher un message de succès
      console.log(response.data); // Afficher la réponse de l'API dans la console
      
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la valeur:', error);
      // Gérer les erreurs ici, comme afficher un message d'erreur à l'utilisateur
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
          <form className='form' onSubmit={handleSubmit}>
            <div className='h3'><h3>Ajouter un Prêt :</h3></div>
            <div className="form-group">
              <label htmlFor="dateCreation">Date Creation :</label>
              <input onChange={handleForm} type='date' id='dateCreation' name='dateCreation' />
            </div>
            <div className="form-group">
              <label htmlFor="objet">Objet :</label>
              <input onChange={handleForm} type="text" id="objet" name="objet" />
            </div>
            <div className="form-group">
              <label htmlFor="soldeCourant">Solde Courant :</label>
              <input onChange={handleForm} type="text" id="soldeCourant" name="soldeCourant" />
            </div>
            <div className="form-group">
              <label htmlFor="observation">Observation :</label>
              <input onChange={handleForm} type="text" id="observation" name="observation"/>
            </div>
            <div className="form-group">
              <label htmlFor="preteur">Préteur :</label>
              <input onChange={handleForm} type="text" id="preteur" name="preteur" />
            </div>
            <div className="form-group">
              <label htmlFor="devise">Devise :</label>
              <input onChange={handleForm} type="text" id="devise" name="devise" />
              
            </div>
            <div className="form-group">
              <label htmlFor="nombreTranche">Nombre tranche :</label>
              <input onChange={handleForm} type="text" id="nombreTranche" name="nombreTranche"/>
            </div>
           
              <div className="form-group">
              <label htmlFor="dateEchange">Date ENCHANGE :</label>
              <input onChange={handleForm} type='date' id='dateEchange' name="dateEchange" />
            </div>
            <div className="form-group">
              <label htmlFor="montantCapital">Montant Capitale :</label>
              <input onChange={handleForm} type="text" id="montantCapital" name="montantCapital" />
            </div>
            <div className="form-group">
              <label htmlFor="montantTinieret">Montant Tinieret :</label>
              <input onChange={handleForm} type="text" id="montantTinieret" name="montantTinieret"/>
            </div>
            <div className="form-group">
              <label htmlFor="montantCommission">Montant Comission :</label>
              <input onChange={handleForm} type="text" id="montantCommission" name="montantCommission"/>
            </div>
            <button id='submit' type='submit'>Ajouter</button>
            <div className='decnx'><Link to='/'>Deconnexion</Link></div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Home;
