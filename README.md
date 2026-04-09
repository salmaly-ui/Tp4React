#  Ma Bibliothèque — TP React Option A

Projet pédagogique réalisé dans le cadre du cours React (3ème année, S6).

---

## 📋 Description

**Ma Bibliothèque** est une application To-Do List sur le thème des livres.  
Elle permet d'ajouter, cocher et supprimer des livres à lire.

### Fonctionnalités
- ➕ Ajouter un livre à la liste
- ✅ Cocher un livre comme "lu"
- 🗑️ Supprimer un livre
- 📊 Compteur de livres lus

---

## 🚀 Lancer le projet

### Prérequis
- [Node.js](https://nodejs.org) installé sur votre machine

### Installation

```bash
# Créer le projet
npx create-react-app mon-projet-react

# Aller dans le dossier
cd mon-projet-react

# Installer React Router
npm install react-router-dom

# Lancer l'application
npm start
```

L'application s'ouvre sur **http://localhost:3000**

---

##  Structure du projet

```
mon-projet-react/
├── public/
│   └── index.html
└── src/
    ├── App.js              → Gestion globale du state
    ├── App.css             → Styles de l'application
    └── components/
        ├── LivreForm.js    → Formulaire d'ajout de livre
        ├── LivreList.js    → Liste de tous les livres
        └── LivreItem.js    → Un seul élément de la liste
```

---

## Demonstration video


https://github.com/user-attachments/assets/3b643b86-355a-4c2d-94e2-b696024d163d


---
##  Rôle de chaque composant

| Composant | Rôle |
|-----------|------|
| `App.js` | Contient le state `livres` et toutes les fonctions |
| `LivreForm.js` | Formulaire contrôlé avec `useState` |
| `LivreList.js` | Affiche la liste avec `map()` |
| `LivreItem.js` | Affiche un livre avec checkbox et bouton supprimer |

---

## ⚙️ Fonctionnement du state

Toutes les données sont gérées dans `App.js` :

```js
const [livres, setLivres] = useState([]);
```

### Ajouter un livre
```js
const ajouterLivre = (texte) => {
  const nouveauLivre = { id: Date.now(), texte, terminee: false };
  setLivres([...livres, nouveauLivre]);
};
```

### Cocher / décocher un livre
```js
const changerEtat = (id) => {
  setLivres(
    livres.map((l) =>
      l.id === id ? { ...l, terminee: !l.terminee } : l
    )
  );
};
```

### Supprimer un livre
```js
const supprimerLivre = (id) => {
  setLivres(livres.filter((l) => l.id !== id));
};
```

---

##  Concepts React utilisés

| Concept | Fichier | Explication |
|---------|---------|-------------|
| `useState` | `App.js`, `LivreForm.js` | Gestion de l'état local |
| `props` | `LivreList.js`, `LivreItem.js` | Transmission de données |
| `map()` | `LivreList.js` | Affichage dynamique de la liste |
| `filter()` | `App.js` | Suppression d'un élément |
| `e.preventDefault()` | `LivreForm.js` | Empêche le rechargement de page |
| `onChange` | `LivreForm.js` | Formulaire contrôlé |
| `key` | `LivreList.js` | Identifiant unique pour React |
| `className` | Tous | Style CSS en JSX |

---

##  Style CSS

Thème **bibliothèque / papier ancien** :
- Fond beige clair `#fdf6ec`
- Couleur principale marron `#7b4f2e`
- Bordure gauche dorée sur chaque livre
- Livre lu : texte barré + fond grisé
- Bouton supprimer en rouge

---

## 🗂️ Flux de données

```
App.js  (state: livres)
  │
  ├──> LivreForm.js    reçoit : ajouterTache()
  │
  └──> LivreList.js    reçoit : taches, changerEtat(), supprimerTache()
            │
            └──> LivreItem.js  reçoit : tache, changerEtat(), supprimerTache()
```

---


## 👤 Auteur

- **Étudiant :** SALMA LAOUY
- **Filiere :** 3ème année CLE informatique ENS MARRAKECH 
- **Date :** 2025/2026
