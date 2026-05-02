import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Listedevise() {
  const [devises, setDevises] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
 
  const [selectedDevise, setSelectedDevise] = useState(null);
  const [devise, setDevise] = useState('');
  const [valeurEnDH, setValeurEnDH] = useState('');

  useEffect(() => {
    const fetchDevises = async () => {
      try {
        const response = await axios.get('http://localhost:8082/liste-devise');
        setDevises(response.data);
      } catch (error) {
        console.error('Erreur lors de la récupération des devises:', error);
      }
    };

    fetchDevises();
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.get(`http://localhost:8082/rechercher-devise/${encodeURIComponent(searchQuery)}`);
      setDevises(response.data);
    } catch (error) {
      console.error('Erreur lors de la recherche des devises:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8082/supprimer-devise/${id}`);
      // Mettre à jour la liste des devises après la suppression
      const updatedDevises = devises.filter(devise => devise.id !== id);
      setDevises(updatedDevises);
    } catch (error) {
      console.error('Erreur lors de la suppression de la devise:', error);
    }
  };

  const handleModify = (devise) => {
    setSelectedDevise(devise);
    setDevise(devise.devise);
    setValeurEnDH(devise.valeur_en_dh);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:8082/modifier-devise/${selectedDevise.id}`, {
        devise: devise,
        valeur_en_dh: valeurEnDH
      });
      const updatedDevises = devises.map(devise => {
        if (devise.id === selectedDevise.id) {
          return { ...devise, devise: devise, valeur_en_dh: valeurEnDH };
        }
        return devise;
      });
      setDevises(updatedDevises);
      setSelectedDevise(null);
    } catch (error) {
      console.error('Erreur lors de la modification de la devise:', error);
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
          <div className='h3'><h3>Liste Devise:</h3></div>
          <div style={{ textAlign: "end" }}>
            <form onSubmit={handleSearch}>
              <input type='text' placeholder='Entrez votre Devise' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <button type="submit">Recherche</button>
            </form>
          </div>
          <table>
            <thead>
              <tr>
              {/*<th>ID</th>*/}
                <th>Nom Devise</th>
                <th>Valeur en DH</th>
              </tr>
            </thead>
            <tbody>
              {devises.map((devise) => (
                <tr key={devise.id}>
                  {/*<td>{devise.id}</td>*/}
                  <td>{devise.devise}</td>
                  <td>{devise.valeur_en_dh}</td>
                  <td> <button  className='btnn' onClick={() => handleModify(devise)}>Modifier</button></td>
                  <td><button   className='btnns' onClick={() => handleDelete(devise.id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className='decnx'><Link to='/'>Deconnexion</Link></div>
          {selectedDevise && (
            
               <div className="modification-form">
              <h3 className='h3'>Modifier la devise</h3>
              <form>
                <div>
                  <label>Nom Devise</label>
                  <input
                    type="text"
                    value={devise}
                    onChange={(e) => setDevise(e.target.value)}
                  />
                </div>
                <div>
                  <label>Valeur en DH</label>
                  <input
                    type="text"
                    value={valeurEnDH}
                    onChange={(e) => setValeurEnDH(e.target.value)}
                  />
                </div>
                <button onClick={handleUpdate}>Enregistrer</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Listedevise;
