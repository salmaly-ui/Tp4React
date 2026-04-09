function LivreItem({ tache, changerEtat, supprimerTache }) {
  return (
    <li className={`livre-item ${tache.terminee ? 'lu' : ''}`}>
      <input
        type="checkbox"
        checked={tache.terminee}
        onChange={() => changerEtat(tache.id)}
      />
      <span
        style={{
          textDecoration: tache.terminee ? 'line-through' : 'none',
          color: tache.terminee ? '#aaaaaa' : '#333333',
          flex: 1,
          marginLeft: '10px',
        }}
      >
        {tache.terminee ? ' ' : ' '} {tache.texte}
      </span>
      <button
        className="btn-supprimer"
        onClick={() => supprimerTache(tache.id)}
      >
        Supprimer
      </button>
    </li>
  );
}

export default LivreItem;