## Pépinière Digitale d'Aubergine

Site web pédagogique présentant les étapes de création et de conduite d'une pépinière d'aubergine, ainsi que les technologies agricoles (capteurs, ombrage) qui l'accompagnent.

> *Apprendre, cultiver, innover pour une agriculture durable.*

Le projet est réalisé dans le cadre du **Plan Digital Nursery**, avec la Digital Farming School (DFS), l'UM6P, l'INP-HB et l'OCP.

---

## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Technologies utilisées](#technologies-utilisées)
- [Structure du projet](#structure-du-projet)
- [Installation et lancement](#installation-et-lancement)
- [Description des pages](#description-des-pages)
- [Fonctionnement du formulaire](#fonctionnement-du-formulaire)
- [Personnalisation](#personnalisation)
- [Partenaires](#partenaires)

---

## Aperçu

Le site est composé de deux pages :

| Page | Fichier | Rôle |
|------|---------|------|
| Accueil | `index.html` | Présentation du projet, résumé des 6 étapes et des capteurs utilisés |
| Parcours | `parcours.html` | Détail de chaque étape avec photos, vidéo, astuce, variétés d'aubergines et formulaire de contact |

## Fonctionnalités

- Navigation fixe en haut de page (en-tête *sticky*) avec défilement fluide entre les sections
- Présentation des **6 étapes** de la pépinière :
  1. Choix et préparation du sol
  2. Préparation du substrat
  3. Semis
  4. Germination
  5. Entretien et suivi
  6. Repiquage
- Pour chaque étape : 2 photos, 1 vidéo de démonstration, une astuce pratique et un lien « Voir plus » vers une vidéo YouTube
- Section **Ressources** : capteurs d'humidité du sol, température de l'air, humidité de l'air et luminosité
- Galerie de **variétés d'aubergines** cultivées en Côte d'Ivoire (N'drowa, gboma, aubergine longue violette…)
- **Formulaire de contact** avec validation des champs et affichage des commentaires saisis
- Animations au survol (cartes, images, boutons)

## Technologies utilisées

- **HTML5** : structure des pages
- **CSS3** : mise en page (Flexbox, Grid), animations et transitions
- **JavaScript** (DOM) : gestion du formulaire de commentaires

Aucune dépendance, aucun framework et aucune étape de compilation ne sont nécessaires.

## Structure du projet

```
pepiniere-digitale/
│
├── index.html            # Page d'accueil
├── parcours.html         # Page des étapes de réalisation
├── App.js                # Script du formulaire (chargé par parcours.html)
│
├── css/
│   ├── style.css         # Styles de la page d'accueil
│   └── parcours.css      # Styles de la page des étapes
│
├── Image/                # Logo, photos des étapes, capteurs, variétés
│   ├── Logo éco-tech Plant Digital Nursery.png
│   ├── aubergine1.png
│   ├── choix_sol1.jpg, choix_sol2.jpg
│   ├── substrat1.jpg, substrat2.jpg
│   └── ...
│
└── videos/               # Vidéos de démonstration de chaque étape
    ├── video.mp4
    ├── Preparation_substrat_video.mp4
    ├── semis_video.mp4
    ├── germination_video.mp4
    ├── Entretien_de_pépinière_d'aubergine_5481fe42.mp4
    └── Repiquage.mp4
```

> Les chemins `css/`, `Image/` et `videos/` sont ceux utilisés dans le code HTML. Respectez-les (ainsi que la casse des noms de fichiers) pour que les ressources s'affichent correctement.

## Installation et lancement

### Option 1 : ouverture directe

1. Téléchargez ou clonez le dossier du projet.
2. Vérifiez que l'arborescence correspond à celle ci-dessus.
3. Double-cliquez sur `index.html` pour l'ouvrir dans votre navigateur.

### Option 2 : serveur local (recommandé)

Avec **VS Code**, installez l'extension *Live Server*, puis faites un clic droit sur `index.html` → **Open with Live Server**.


## Description des pages

### `index.html`

- **En-tête** : logo et menu (Accueil, Les étapes, Ressources, À propos) + bouton « Découvrir → » vers `parcours.html`
- **Accueil** : titre, slogan, texte de présentation et image principale
- **Pourquoi une pépinière** : intérêt économique et alimentaire de la pépinière
- **Les étapes** : grille de 6 cartes illustrées
- **Ressources** : 4 cartes présentant les capteurs et l'ombrage
- **Pied de page** : liens vers les partenaires

### `parcours.html`

- **Introduction** : titre et présentation du parcours
- **Les étapes (I à VI)** : photos, vidéo et encadré « ASTUCE 💡 » pour chacune
- **Variétés de légumes** : 4 cartes avec photo et description
- **Contact** : formulaire de commentaires
- **Pied de page** : liens vers les partenaires

## Fonctionnement du formulaire

Le fichier `App.js` gère le formulaire de contact de `parcours.html` :

1. Il récupère les champs (nom, e-mail, message) et la liste `#liste-commentaires`.
2. À l'envoi, il bloque le rechargement de la page.
3. Si un champ est vide, une alerte demande de tout remplir.
4. Sinon, le commentaire est ajouté à la liste sous la forme `Nom | E-mail | Message`, puis le formulaire est vidé.

> ⚠️ Les commentaires sont uniquement affichés dans la page : ils ne sont **ni envoyés ni enregistrés**. Ils disparaissent au rechargement. Pour les recevoir réellement, il faut relier le formulaire à un service (backend, Formspree, EmailJS, etc.).

## Personnalisation

**Palette de couleurs utilisée :**

| Couleur | Code | Usage |
|---------|------|-------|
| Beige | `#C9AD82` | En-tête, sections |
| Vert foncé | `#174B2B` | Titres |
| Vert principal | `#287A3D` | Boutons, bandeaux |
| Vert très foncé | `#063B29` | Pied de page |
| Vert clair | `#E8F3E8` | Fond de page |

**Pour modifier le contenu :**

- Textes et images : directement dans `index.html` et `parcours.html`
- Remplacer une vidéo : déposez le nouveau fichier dans `videos/` et mettez à jour l'attribut `src` de la balise `<source>`
- Couleurs et tailles : `css/style.css` (accueil) et `css/parcours.css` (parcours)

## Partenaires

- [Digital Farming School (DFS)](https://www.dfs.ci/)
- [UM6P](https://um6p.ma/)
- [INP-HB](https://inphb.edu.ci/)
- [OCP](https://www.ocpgroup.ma/fr)