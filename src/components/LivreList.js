import LivreItem from './LivreItem';

function LivreList({ taches, changerEtat, supprimerTache }) {
  if (taches.length === 0) {
    return <p className="vide">Aucun livre dans la liste.</p>;
  }

  return (
    <ul className="livre-list">
      {taches.map((tache) => (
        <LivreItem
          key={tache.id}
          tache={tache}
          changerEtat={changerEtat}
          supprimerTache={supprimerTache}
        />
      ))}
    </ul>
  );
}

export default LivreList;