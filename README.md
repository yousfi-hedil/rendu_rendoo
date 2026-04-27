# Rendoo.ai — Group Activity Finder

Interface moderne de découverte d'activités à Tunis, construite avec React + Vite + Tailwind CSS.

---

## Aperçu

Rendoo.ai permet aux utilisateurs de parcourir, filtrer et rechercher des activités sportives et de loisirs disponibles à Tunis (Sea, Team Building, Vélo, Golf, Tennis, Padel, Football).

---

## Stack technique

| Outil | Rôle |
|---|---|
| [React 18](https://react.dev) | UI / composants |
| [Vite 5](https://vitejs.dev) | Bundler & serveur dev |
| [Tailwind CSS 3](https://tailwindcss.com) | Styling utility-first |
| [Lucide React](https://lucide.dev) | Icônes |

---

## Fonctionnalités

- **Recherche live** — filtre les activités par nom, lieu ou catégorie
- **Filtres par catégorie** — Sea, Team Building, Ride/Roulez, Golf, Tennis, Padel, Football
- **Calendrier scrollable** — sélection de date horizontale
- **Modal de localisation** — sélection de la ville avec géolocalisation simulée
- **Cartes avec photos** — images Unsplash par catégorie + fallback gradient
- **Header sticky** avec navigation Recherche / Groupes / Profil
- **Design responsive** — mobile, tablette, desktop
- **Données statiques** — 31 activités réelles de Tunis

---

## Structure du projet

```
rendoo_ai/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navbar sticky (logo + nav + Se connecter)
│   │   ├── HeroSection.jsx     # Bannière hero avec recherche et stats
│   │   ├── CalendarStrip.jsx   # Sélecteur de date horizontal + localisation
│   │   ├── CategoryFilter.jsx  # Pills de filtrage par catégorie
│   │   ├── ActivityCard.jsx    # Carte activité avec photo + overlay
│   │   ├── ActivityGrid.jsx    # Grille filtrée des activités
│   │   ├── LocationModal.jsx   # Modal de sélection de ville
│   │   └── BottomCTA.jsx       # Section "Créer votre activité"
│   ├── data/
│   │   └── activities.js       # 31 activités + config couleurs/catégories
│   ├── App.jsx                 # Composant racine + état global
│   ├── main.jsx                # Point d'entrée React
│   └── index.css               # Tailwind + classes personnalisées
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## Installation & démarrage

**Prérequis** : Node.js >= 18

```bash
# 1. Cloner le repo
git clone https://github.com/<username>/rendoo_ai.git
cd rendoo_ai

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173) dans le navigateur.

```bash
# Build de production
npm run build

# Prévisualiser le build
npm run preview
```

---

## Palette de couleurs

| Rôle | Couleur |
|---|---|
| Navy principal | `#0a1628` |
| Navy profond | `#04122a` |
| Bleu accent | `#2563eb` |
| Fond page | `#f0f4ff` |
| Texte clair | `#ffffff` |

---

## Auteur

Projet réalisé par **hedil** — branche `Main`
lien du application :https://rendu-rendoo.vercel.app
