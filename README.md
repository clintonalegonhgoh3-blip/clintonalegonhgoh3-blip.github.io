# Portfolio de Clinton ALE GONH-GOH

Site personnel statique (HTML, CSS, JavaScript, sans outil de build), hébergé gratuitement sur GitHub Pages.

## Structure

```
index.html                 Page d'accueil (présentation, compétences, parcours, contact)
projet.html                Page de détail d'un projet (projet.html?id=...)
data/projects.json         ← la liste des projets
data/certifications.json   ← la liste des certifications
assets/css/style.css       Le style (couleurs en haut du fichier)
assets/js/main.js          Affiche les projets et certifications
assets/img/                Photo, captures des projets, aperçus des certificats
assets/docs/               CV et certificats en PDF
```

## Ajouter un projet

1. Mettez vos captures dans un nouveau dossier `assets/img/projets/<nom-du-projet>/`.
2. Ouvrez `data/projects.json` et ajoutez un bloc comme celui-ci (attention à la virgule entre deux blocs) :

```json
{
  "id": "mon-projet",
  "titre": "Titre du projet",
  "resume": "Une ou deux phrases qui résument le projet.",
  "annee": "2027",
  "categorie": "Réseaux & supervision",
  "vedette": false,
  "image": "assets/img/projets/mon-projet/capture.png",
  "sigle": "MP",
  "tags": ["Cisco", "VLAN"],
  "contexte": "Pourquoi et dans quel cadre.",
  "realisations": ["Ce que j'ai fait 1", "Ce que j'ai fait 2"],
  "technologies": ["Outil 1", "Outil 2"],
  "role": "Mon rôle dans le projet.",
  "equipe": "",
  "galerie": [
    { "src": "assets/img/projets/mon-projet/capture.png", "legende": "Description de la capture" }
  ],
  "liens": [
    { "label": "Code source", "url": "https://github.com/..." }
  ]
}
```

- `id` : sans espaces ni accents, il sert dans l'adresse de la page du projet.
- `vedette` : `true` pour afficher le projet en grand en tête de liste.
- `image` : laissez `""` si vous n'avez pas de capture : le `sigle` (2 ou 3 lettres) s'affichera à la place.
- Les champs vides (`""` ou `[]`) sont simplement masqués.

3. Enregistrez, puis publiez : `git add . && git commit -m "Ajout du projet X" && git push`. Le site se met à jour en une à deux minutes.

## Ajouter une certification

Déposez le PDF dans `assets/docs/certifications/`, un aperçu (image) dans `assets/img/certifications/`, puis ajoutez un bloc dans `data/certifications.json`.

## Tester en local

Le site charge les fichiers JSON, il faut donc un petit serveur local (ouvrir `index.html` directement ne suffit pas) :

```
python -m http.server 8000
```

puis ouvrez http://localhost:8000.
