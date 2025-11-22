# SmartLab - Website B2B Premium

Site web moderne et premium pour SmartLab, spécialisé dans les solutions intégrales pour laboratoires au Maroc.

## 🚀 Technologies

- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling utilitaire
- **shadcn/ui** - Composants UI modernes
- **Lucide React** - Icônes

## 📋 Fonctionnalités

### Pages principales
- ✅ **Accueil** - Hero, sections d'expertise, réalisations, processus
- ✅ **Entreprise** - Présentation, mission, vision, valeurs, certifications
- ✅ **Services** - 6 services détaillés avec descriptions
- ✅ **Projets** - Portfolio avec filtres par type de laboratoire
- ✅ **Catalogue** - Showcase produits avec filtres par catégorie
- ✅ **Contact** - Formulaire complet + carte Google Maps

### Composants
- ✅ Navbar responsive avec menu mobile
- ✅ Footer complet avec liens et informations
- ✅ Bouton WhatsApp flottant
- ✅ Design system cohérent (couleurs, typographie)
- ✅ Animations et transitions fluides

## 🎨 Design

- **Couleurs principales**:
  - Bleu: `#005DAB`
  - Cyan: `#00C4FF`
  - Fond: Blanc et gris clair
- **Typographie**: Inter (Google Fonts)
- **Style**: Moderne, premium, médical/scientifique
- **Responsive**: Mobile-first, adapté à tous les écrans

## 🛠️ Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Lancer en production
npm start
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📁 Structure du projet

```
smartlabnew/
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Page d'accueil
│   ├── entreprise/        # Page entreprise
│   ├── services/          # Page services
│   ├── projets/           # Page projets + détails
│   ├── catalogue/         # Page catalogue + détails produits
│   ├── contact/           # Page contact
│   └── layout.tsx         # Layout principal
├── components/
│   ├── layout/            # Navbar, Footer, WhatsApp
│   ├── home/              # Sections homepage
│   └── ui/                # Composants shadcn/ui
├── lib/
│   └── utils.ts           # Utilitaires
└── public/                # Assets statiques
```

## 🔧 Configuration

### Variables d'environnement

Créez un fichier `.env.local` si nécessaire pour:
- API keys
- URLs de production
- Configuration email

### Personnalisation

- **Couleurs**: Modifiez `tailwind.config.ts` et `app/globals.css`
- **Contenu**: Modifiez directement les fichiers de pages dans `app/`
- **Images**: Remplacez les URLs Unsplash par vos propres images

## 📱 Responsive

Le site est entièrement responsive avec:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Déploiement

### Vercel (recommandé)

1. Connectez votre repository GitHub
2. Vercel détectera automatiquement Next.js
3. Déployez en un clic

### Autres plateformes

Le projet peut être déployé sur:
- Netlify
- AWS Amplify
- Docker
- Tout hébergeur Node.js

## 📝 Notes

- Les images utilisent actuellement des placeholders Unsplash
- Le formulaire de contact nécessite une configuration backend
- La carte Google Maps nécessite une clé API (optionnel)
- Le numéro WhatsApp doit être mis à jour dans `components/layout/WhatsAppButton.tsx`

## 📄 Licence

Propriétaire - SmartLab © 2025

