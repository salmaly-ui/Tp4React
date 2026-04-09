import { useState } from 'react';
import LivreForm from './components/LivreForm';
import LivreList from './components/LivreList';
import './App.css';

function App() {
  const [livres, setLivres] = useState([
    { id: 1, texte: 'lES MESIRABLES', terminee: false },
    { id: 2, texte: 'LA BOITE A MERVEILLES', terminee: true },
  ]);

  const ajouterLivre = (texte) => {
    const nouveauLivre = {
      id: Date.now(),
      texte,
      terminee: false,
    };
    setLivres([...livres, nouveauLivre]);
  };

  const changerEtat = (id) => {
    setLivres(
      livres.map((l) =>
        l.id === id ? { ...l, terminee: !l.terminee } : l
      )
    );
  };

  const supprimerLivre = (id) => {
    setLivres(livres.filter((l) => l.id !== id));
  };

  const luCount = livres.filter((l) => l.terminee).length;

  return (
    <div className="app">
      <h1 className="titre"> Ma Bibliothèque</h1>
      <p className="sous-titre">
        {luCount} / {livres.length} livres lus
      </p>
      <LivreForm ajouterTache={ajouterLivre} />
      <LivreList
        taches={livres}
        changerEtat={changerEtat}
        supprimerTache={supprimerLivre}
      />
    </div>
  );
}

export default App;