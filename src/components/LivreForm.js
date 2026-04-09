import { useState } from 'react';

function LivreForm({ ajouterTache }) {
  const [texte, setTexte] = useState('');

  const soumettreFormulaire = (e) => {
    e.preventDefault();
    if (texte.trim() === '') return;
    ajouterTache(texte);
    setTexte('');
  };

  return (
    <form className="livre-form" onSubmit={soumettreFormulaire}>
      <input
        value={texte}
        onChange={(e) => setTexte(e.target.value)}
        placeholder="Ajouter un livre..."
      />
      <button type="submit">+ Ajouter</button>
    </form>
  );
}

export default LivreForm;