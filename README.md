# Portfolio — Candy Mollier

Site statique (HTML, CSS, JavaScript sans outil de build), publié avec GitHub Pages :
https://candyavec1y.github.io/candy-mollier/

## Structure

- `index.html` : accueil (bandeau, frise, liens vers les pages, carnet à dessin, mode jeu)
- `sites.html`, `papiers.html`, `photos.html`, `design.html`, `live-art.html`, `meca.html` : pages thématiques
- `palette.html` : aperçu de la palette de couleurs (page non liée depuis le menu)
- `assets/css/charte.css` : **la charte graphique** : polices, tailles de texte, couleurs, thèmes des pages, couleurs de la frise, textures et mesures communes
- `assets/css/style.css` : la mise en page, qui reprend les valeurs de `charte.css`
- `assets/js/commun.js` : textes FR/EN, liens de contact, liste des pages, bandeau, pied de page
- `assets/js/frise.js` : contenu de la frise (repris du CV) ; vue condensée en blocs de couleur avec infobulle, ou vue détaillée
- `assets/js/carnet.js` : ordre des pages du carnet à dessin
- `assets/js/jeu.js` : le jeu « Saute, étoile ! »
- `assets/img/` : étoile, icônes de contact dessinées, texture de grain (`grain.webp`, tirée de `sources/texture-grain.svg`), hachures du bandeau (`texture-bandeau.webp`, tirée de `sources/texture-bandeau.svg`)
- `assets/carnet/` : pages du carnet redressées et allégées (les originaux sont dans `dessins/`)
- `assets/fonts/MonAlphabet.ttf` : la police manuscrite, complétée avec les chiffres, `& % #` et l'étoile
- `sources/` : police d'origine, dessins des chiffres et symboles, des icônes de contact et de la texture (SVG)

## Tester en local

Les pages doivent être servies par un petit serveur (sinon l'étoile et le jeu ne s'affichent pas) :

```sh
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000
