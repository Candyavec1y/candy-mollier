# Portfolio — Candy Mollier

Site statique (HTML, CSS, JavaScript sans outil de build), publié avec GitHub Pages :
https://candyavec1y.github.io/candy-mollier/

## Structure

- `index.html` : accueil (bandeau, frise, liens vers les pages, carnet à dessin, mode jeu)
- `sites.html`, `papiers.html`, `photos.html`, `design.html`, `live-art.html`, `meca.html` : pages thématiques
- `palette.html` : la palette de couleurs du site (page non liée depuis le menu)
- `assets/css/style.css` : styles ; **toutes les couleurs sont définies en haut du fichier**
- `assets/js/commun.js` : textes FR/EN, liens de contact, liste des pages, bandeau, pied de page
- `assets/js/frise.js` : contenu de la frise (repris du CV)
- `assets/js/carnet.js` : ordre des pages du carnet à dessin
- `assets/js/jeu.js` : le jeu « Saute, étoile ! »
- `assets/carnet/` : pages du carnet redressées et allégées (les originaux sont dans `dessins/`)
- `assets/fonts/MonAlphabet.ttf` : la police manuscrite, complétée avec les chiffres, `& % #` et l'étoile
- `sources/` : police d'origine et dessin des chiffres et symboles (SVG)

## Tester en local

Les pages doivent être servies par un petit serveur (sinon l'étoile et le jeu ne s'affichent pas) :

```sh
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000
