# Portfolio — Candy Mollier

Site statique (HTML, CSS, JavaScript sans outil de build), publié avec GitHub Pages :
https://candyavec1y.github.io/candy-mollier/

## Structure

```
index.html                     accueil (doit rester à la racine pour GitHub Pages)
tapis/tapis.txt                projets préférés posés sur le tapis de découpe de l'accueil
frise/frise.txt                contenu de la frise de l'accueil
sites-et-logiciels/            index.html + un dossier par projet
  paint/                       index.html (sa page), paint.txt (son contenu), son dessin et ses captures
papiers/                       index.html + un dossier par projet
meca/                          index.html + un dossier par projet
arts/                          index.html + un dossier par projet
  carnet-a-dessin/             index.html, fiche, pages/ (images du site) et originaux/ (photos d'origine)
assets/                        styles, scripts, polices et images communes
sources/                       dessins et police d'origine (SVG, TTF)
```

## Ajouter un projet

1. Créer un dossier dans la page voulue, par exemple `meca/imprimante-3d/` (sans espace ni accent).
2. Y mettre une fiche du même nom, `imprimante-3d.txt`, sur le modèle de `sites-et-logiciels/paint/paint.txt`, et les images.
3. Y copier le `index.html` d'un autre projet de la même page, et changer le titre et la description en haut du fichier.
4. Ajouter le nom du dossier à la liste `PROJETS` dans le `index.html` de la page.
5. Pour l'ouvrir depuis la frise, ajouter `Projet : meca/imprimante-3d` à son élément dans `frise/frise.txt`. Pour le tapis, ajouter un bloc dans `tapis/tapis.txt`.

## Fichiers communs

- `assets/css/charte.css` : **la charte graphique** (polices, tailles, couleurs)
- `assets/css/style.css` : la mise en page
- `assets/js/commun.js` : textes FR/EN, contacts, liste des pages, bandeau, pied de page, lecture des fichiers `.txt`
- `assets/js/frise.js`, `projets.js`, `carnet.js`, `jeu.js`, `accueil.js` : frise, fiches de projet, carnet à dessin, jeu, liens de l'accueil

## Avant de publier une modification du CSS ou du JavaScript

Augmenter le numéro `?v=24` dans tous les `index.html` (et dans `charte.css` pour la police) : sinon les navigateurs des visiteurs peuvent garder d'anciens fichiers en cache et mélanger les versions.

## Tester en local

Les pages doivent être servies par un petit serveur (sinon la frise, les projets et le jeu ne s'affichent pas) :

```sh
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000
