import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Listepret.css';

function Listepret() {
  const [prets, setPrets] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [modificationData, setModificationData] = useState(null);

  useEffect(() => {
    fetchData();
  }, [searchQuery]);
  const fetchData = async () => {
    try {
      const response = await fetch(`http://localhost:8082/afficher-pret?preteur=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      setPrets(data);
    } catch (error) {
      console.error('Erreur lors de la récupération des données des prêts :', error);
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:8082/rechercher-pret/${encodeURIComponent(searchQuery)}`);
        const data = await response.json();
        setPrets(data);
      } catch (error) {
        console.error('Erreur lors de la récupération des données des prêts :', error);
      }
    };
    fetchData();
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8082/supprimer-pret/${id}`, {
        method: 'DELETE'
      });
      // Actualise la liste des prêts après suppression
      fetchData();
    } catch (error) {
      console.error('Erreur lors de la suppression du prêt :', error);
    }
  };

  const handleModificationDataChange = (event) => {
    const { name, value } = event.target;
    setModificationData({ ...modificationData, [name]: value });
  };

  const handleModifier = async () => {
    const { id, ...modifiedData } = modificationData;
    try {
      await fetch(`http://localhost:8082/modifier-pret/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(modifiedData)
      });
      // Actualise la liste des prêts après modification
      fetchData();
    } catch (error) {
      console.error('Erreur lors de la modification du prêt :', error);
    }
  };

  return (
    <div className="app-container">
      <header className='header'>
        <img src="./image/tgr/fadwa.jpg" alt="Logo" className="logo" />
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
          <div className='h3'><h3> Liste des Prêts:</h3></div>
          <div style={{ textAlign: "end" }}>
            <form onSubmit={handleSearch}>
              <input type='text' placeholder='Entrez votre Prêteur' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <button type="submit">Recherche</button>
            </form>
          </div>
          <div className="row">
            <div className="col-12 col-md-6 col-lg-6">
              <table className='table-responsive'>
                <thead>
                  <tr>
                     {/*<th>ID</th>*/}
                    <th>Date_creation</th>
                    <th>Objet</th>
                    <th>Solde_Courant</th>
                    <th>Observation</th>
                    <th>Prêteur</th>
                    <th>Devise</th>
                    <th>Nombre_Tranche</th>
                    <th>Date_ENCHANGE</th>
                    <th>Montant_Capitale</th>
                    <th>Montant_Tinieret</th>
                    <th>Montant_Comission</th>
                   
                  </tr>
                </thead>
                <tbody>
                  {prets.map((pret, index) => (
                    <tr key={index}>
                     
                      <td>{pret.dateCreation}</td>
                      <td>{pret.objet}</td>
                      <td>{pret.soldeCourant}</td>
                      <td>{pret.observation}</td>
                      <td>{pret.preteur}</td>
                      <td>{pret.devise}</td>
                      <td>{pret.nombreTranche}</td>
                      <td>{pret.dateEchange}</td>
                      <td>{pret.montantCapital}</td>
                      <td>{pret.montantTinieret}</td>
                      <td>{pret.montantCommission}</td>
                      <td>
                        <button className='btnns' onClick={() => handleDelete(pret.id)}>Supprimer</button></td>
                       <td> <button className='btnn' onClick={() => setModificationData(pret)}>Modifier</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className='decnx'><Link to='/'>Deconnexion</Link></div>
            </div>
            {modificationData && (
              <div className="modification-form">
                <h3 className='h3'>Modifier le prêt :</h3>
                <label>
                  Date de création:
                  <input type="date" name="dateCreation" value={modificationData.dateCreation} onChange={handleModificationDataChange} />
                </label>
                <label>
                  Objet:
                  <input type="text" name="objet" value={modificationData.objet} onChange={handleModificationDataChange} />
                </label>
                <label>
                  Solde Courant:
                  <input type="text" name="soldeCourant" value={modificationData.soldeCourant} onChange={handleModificationDataChange} />
                </label>
                <label>
                  Observation:
                  <input type="text" name="observation" value={modificationData.observation} onChange={handleModificationDataChange} />
                </label>
                <label>
                  preteur
                  <input type="text" name="preteur" value={modificationData.preteur} onChange={handleModificationDataChange} />
                </label>
                <label>
                Devise:
                <input type="text" name="devise" value={modificationData.devise} onChange={handleModificationDataChange} />
              </label>
                <label>
                  Nombre de Tranche:
                  <input type="text" name="nombreTranche" value={modificationData.nombreTranche} onChange={handleModificationDataChange} />
                </label>
                <label>
                  Date d'échange:        
                    <input type="date" name="dateEchange" value={modificationData.dateEchange} onChange={handleModificationDataChange} />
                  </label>
                  <label>
                    Montant Capital:
                    <input type="text" name="montantCapital" value={modificationData.montantCapital} onChange={handleModificationDataChange} />
                  </label>
                  <label>
                    Montant Taux Intérêt:
                    <input type="text" name="montantTinieret" value={modificationData.montantTinieret} onChange={handleModificationDataChange} />
                  </label>
                  <label>
                    Montant Commission:
                    <input type="text" name="montantCommission" value={modificationData.montantCommission} onChange={handleModificationDataChange} />
                  </label>
                  <button onClick={handleModifier}>Modifier</button>
                </div>
              )}
          </div>
        </div>
      </div>
      
      </div>
    );
  }
  
  export default Listepret;
  
