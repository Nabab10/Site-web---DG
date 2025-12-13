# Delcom Group - Site Web

Refonte du site web Delcom Group avec Vue 3, Vite, Pinia, Axios et Tailwind CSS.

## 🚀 Technologies

- **Vue 3** - Framework JavaScript progressif
- **Vite** - Build tool et serveur de développement
- **Pinia** - Gestion d'état
- **Vue Router** - Routage
- **Axios** - Client HTTP
- **Tailwind CSS** - Framework CSS utilitaire

## 📁 Structure du projet

```
delcom_site/
├── src/
│   ├── api/              # Configuration Axios
│   │   └── axios.js
│   ├── assets/           # Assets statiques (CSS, images, etc.)
│   │   └── css/
│   │       └── main.css
│   ├── components/       # Composants Vue réutilisables
│   ├── composables/      # Composables Vue 3
│   ├── router/           # Configuration du routage
│   │   └── index.js
│   ├── services/         # Services API
│   │   ├── api.service.js      # Service de base
│   │   ├── auth.service.js     # Service d'authentification
│   │   └── example.service.js  # Exemple de service
│   ├── stores/           # Stores Pinia
│   │   ├── index.js            # Export centralisé
│   │   ├── auth.store.js       # Store d'authentification
│   │   └── example.store.js    # Exemple de store
│   ├── utils/            # Fonctions utilitaires
│   ├── views/            # Pages/Vues
│   │   └── Home.vue
│   ├── App.vue           # Composant racine
│   └── main.js           # Point d'entrée
├── .env.example          # Exemple de variables d'environnement
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## 🛠️ Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build de production
npm run preview
```

## 📝 Configuration

1. Copiez `.env.example` vers `.env` et configurez vos variables d'environnement :
   ```bash
   cp .env.example .env
   ```

2. Modifiez `VITE_API_BASE_URL` dans `.env` avec l'URL de votre API.

## 🔧 Utilisation

### Créer un nouveau service

1. Créez un fichier dans `src/services/` qui étend `ApiService` :
```javascript
import ApiService from './api.service'

class MonService extends ApiService {
  constructor() {
    super('/mon-endpoint')
  }
  
  // Méthodes personnalisées
}

export default new MonService()
```

### Créer un nouveau store

1. Créez un fichier dans `src/stores/` :
```javascript
import { defineStore } from 'pinia'
import { ref } from 'vue'
import monService from '@/services/mon.service'

export const useMonStore = defineStore('mon', () => {
  const data = ref([])
  
  async function fetchData() {
    data.value = await monService.getAll()
  }
  
  return { data, fetchData }
})
```

2. Exportez-le dans `src/stores/index.js`

## 📚 Documentation

- [Vue 3](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Pinia](https://pinia.vuejs.org/)
- [Vue Router](https://router.vuejs.org/)
- [Axios](https://axios-http.com/)
- [Tailwind CSS](https://tailwindcss.com/)

