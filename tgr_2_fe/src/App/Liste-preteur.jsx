import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Listepreteur() {
  const [preteurs, setPreteurs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchPreteurs();
  }, []);

  const fetchPreteurs = async () => {
    try {
      const response = await axios.get('http://localhost:8082/preteurs');
      setPreteurs(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des prêteurs:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(`http://localhost:8082/rechercher-preteur/${searchTerm}`);
      setPreteurs(response.data);
    } catch (error) {
      console.error('Erreur lors de la recherche des prêteurs:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleModifier = (preteur) => {
    setFormData(preteur);
    setIsEditing(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8082/modifier-preteur/${formData.id}`, formData);
      console.log('Prêteur modifié avec succès');
      fetchPreteurs();
      setIsEditing(false);
      setFormData({});
    } catch (error) {
      console.error('Erreur lors de la modification du prêteur :', error);
    }
  };

  const handleSupprimer = async (id) => {
    try {
      await axios.delete(`http://localhost:8082/supprimer-preteur/${id}`);
      console.log('Prêteur supprimé avec succès');
      fetchPreteurs();
    } catch (error) {
      console.error('Erreur lors de la suppression du prêteur :', error);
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
          <div className='h3'><h3>Liste Préteur:</h3></div>
          <div style={{textAlign: "end"}}>
            <form onSubmit={handleSearch}>
              <input type='text' placeholder='Entrez votre Maturite' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              <button type="submit">Recherche</button>
            </form>
          </div>
          <table>
            <thead>
              <tr>
                {/*<th>ID</th>*/}
                <th>Maturité</th>
                <th>Désignation</th>
                <th>Adresse</th>
                
              </tr>
            </thead>
            <tbody>
              {preteurs.map((preteur) => (
                <tr key={preteur.id}>
                 
                  <td>{preteur.maturite}</td>
                  <td>{preteur.designation}</td>
                  <td>{preteur.adresse}</td>
                  <td>
                    <button className='btnn'  onClick={() => handleModifier(preteur)}>Modifier</button></td>
                    <td> <button className='btnns' onClick={() => handleSupprimer(preteur.id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className='decnx'><Link to='/'>Déconnexion</Link></div>
          {isEditing && (
            <div className="modification-form">
              <h3 className='h3'>Modifier Prêteur :</h3>
              <form onSubmit={handleSubmit}>
                <input type='text' name='maturite' placeholder='Maturité' value={formData.maturite} onChange={handleChange} />
                <input type='text' name='designation' placeholder='Désignation' value={formData.designation} onChange={handleChange} />
                <input type='text' name='adresse' placeholder='Adresse' value={formData.adresse} onChange={handleChange} />
                <button type="submit">Enregistrer</button>
              </form>
            </div>
          )}

        </div>
        {/* Formulaire de modification */}
        
       
      </div>
    </div>
  );
}

export default Listepreteur;

