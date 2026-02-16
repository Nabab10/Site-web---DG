<template>
  <div ref="sectionRef" class="w-full min-h-screen flex flex-col gap-6
           pt-12 sm:pt-16 md:pt-20 
           px-4 sm:px-6 md:px-8 bg-site">

    <!-- Filtres : recherche + catégorie -->
    <div
      class="max-w-[1440px] mx-auto w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm mb-6"
    >
      <div class="relative w-full flex-1">
        <input
          v-model="search"
          type="text"
          placeholder="Rechercher par titre ou contenu..."
          class="w-full h-[40px] sm:h-[44px] pl-10 pr-4 rounded-[10px] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0C59C1] focus:border-transparent text-sm sm:text-base transition-all"
        />
        <div class="absolute top-2.5 sm:top-3 left-3">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 text-[#1C448A]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M16 11a5 5 0 11-10 0 5 5 0 0110 0z" />
          </svg>
        </div>
      </div>

      <select
        v-model="selectedCategory"
        class="w-full sm:w-[220px] h-[40px] sm:h-[44px] rounded-[10px] bg-white border border-gray-300 text-gray-900 text-xs sm:text-sm font-medium px-3 focus:outline-none focus:ring-2 focus:ring-[#0C59C1] cursor-pointer transition-all"
      >
        <option value="">Toutes les catégories</option>
        <option v-for="cat in categories" :key="cat.value" :value="cat.value">{{ cat.label }}</option>
      </select>
    </div>

    <!-- ARTICLES -->
    <div class="max-w-[1440px] mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      <div
        v-for="article in filteredArticles"
        :key="article.id"
        class="rounded-[10px] overflow-hidden bg-white shadow-sm border border-gray-100 transition-all flex flex-col group hover:shadow-md hover:border-[#0C59C1]/30"
      >
        <!-- IMAGE -->
        <div class="relative overflow-hidden">
          <img :src="article.image" alt="Article" class="w-full h-[220px] object-cover group-hover:scale-105 transition-transform duration-300" />
          <!-- Badge catégorie sur l'image -->
          <span
            class="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold text-white shadow-md"
            :class="getCategoryBadgeClass(article.category)"
          >
            {{ getCategoryLabel(article.category) }}
          </span>
        </div>

        <!-- CONTENU -->
        <div class="p-5 flex flex-col flex-1">
          <h3 class="font-bold text-[20px] text-black mt-2 group-hover:text-[#0C59C1] transition-colors">
            {{ article.title }}
          </h3>

          <p class="text-[16px] text-justify mt-2 line-clamp-4 text-gray-600">
            {{ article.content }}
          </p>
        </div>
      </div>
    </div>

    <!-- Aucun résultat -->
    <div v-if="filteredArticles.length === 0" class="max-w-[1440px] mx-auto w-full px-4 py-12 text-center">
      <p class="text-gray-500 text-base sm:text-lg">Aucun résultat trouvé pour votre recherche.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import articleImage from '@/assets/Ressources/Fibre-optique.jpg'
import Image2 from '@/assets/Ressources/Cablage-informatique-cuivre-fibre-optique-et-telecom_2.jpg'
import Image3 from '@/assets/Ressources/istockphoto-495732397-612x612.jpg'
import Image4 from '@/assets/Ressources/48fdfd4797.jpg'
import Image5 from '@/assets/Ressources/813_pro_actu-drupal_da5_e97_6da23ca248c0d4c8f54886e227_da5e976da23ca248c0d4c8f54886e227.jpeg'

// Catégories = services proposés par DELCOM
const categories = [
  { value: 'qos', label: 'QoS / QoE & optimisation' },
  { value: 'rni-cem', label: 'RNI / Conformité électromagnétique' },
  { value: 'fibre-optique', label: 'Fibre optique' },
  { value: 'cem', label: 'Compatibilité électromagnétique' },
  { value: 'iot', label: 'IoT et solutions de données' },
  { value: 'audit-conseil', label: 'Audit & conseil' }
]

const search = ref('')
const selectedCategory = ref('')

const articles = ref([
  {
    id: 1,
    title: 'Fibres optiques',
    content:
      'La fibre optique est une technologie de transmission de données à très haut débit. Elle utilise des fils de verre ou de plastique pour transporter l’information sous forme de lumière, offrant une connexion rapide, stable et fiable, même sur de longues distances.',
    image: articleImage,
    category: 'fibre-optique'
  },
  {
    id: 2,
    title: 'Routeur',
    content:
      'Appareil qui relie plusieurs réseaux entre eux (ex. réseau local → Internet). Il gère le trafic, attribue les adresses IP et assure la connexion entre votre réseau et le monde extérieur.',
    image: Image3,
    category: 'qos'
  },
  {
    id: 3,
    title: 'Câbles réseaux',
    content:
      'Les câbles réseau permettent de connecter des équipements informatiques (ordinateurs, routeurs, switchs, imprimantes) afin d’assurer la transmission des données au sein d’un réseau local ou vers Internet.',
    image: Image2,
    category: 'fibre-optique'
  },
  {
    id: 4,
    title: 'Commutateur',
    content:
      'Permet de connecter plusieurs équipements (PC, imprimantes, caméras, etc.) entre eux au sein d’un réseau local. Il optimise le trafic en envoyant les données uniquement vers la bonne destination.',
    image: Image4,
    category: 'qos'
  },
  {
    id: 5,
    title: 'Modem',
    content:
      'Équipement qui convertit le signal provenant de la ligne téléphonique, fibre ou câble en un signal compréhensible par votre réseau domestique ou professionnel. Il permet l’accès à Internet.',
    image: Image5,
    category: 'qos'
  },
  {
    id: 6,
    title: 'Rayonnements non ionisants (RNI)',
    content: 'Les RNI HF/BF désignent les champs électromagnétiques émis par les antennes, les équipements radio et les installations électriques. Leur mesure et leur contrôle garantissent la conformité réglementaire et la protection des personnes.',
    image: Image3,
    category: 'rni-cem'
  },
  {
    id: 7,
    title: 'Compatibilité électromagnétique (CEM)',
    content: 'La CEM vise à garantir que les équipements fonctionnent correctement dans leur environnement électromagnétique sans générer de perturbations. Mesures, audits et pré-qualification pour la conformité des équipements.',
    image: Image4,
    category: 'cem'
  },
  {
    id: 8,
    title: 'Capteurs et solutions IoT',
    content: 'Les capteurs IoT collectent des données en temps réel (température, humidité, localisation, etc.). Ils s\'intègrent à des plateformes pour la supervision, l\'analyse et l\'automatisation des processus.',
    image: Image2,
    category: 'iot'
  },
  {
    id: 9,
    title: 'Audit de conformité',
    content: 'L\'audit de conformité consiste à vérifier que les installations et équipements respectent les normes en vigueur. Il inclut des rapports, des recommandations et un accompagnement pour corriger les non-conformités.',
    image: Image5,
    category: 'audit-conseil'
  }
])


const filteredArticles = computed(() => {
  let result = articles.value

  if (selectedCategory.value) {
    result = result.filter(article => article.category === selectedCategory.value)
  }

  if (search.value.trim()) {
    const q = search.value.toLowerCase().trim()
    result = result.filter(article =>
      article.title.toLowerCase().includes(q) ||
      article.content.toLowerCase().includes(q) ||
      getCategoryLabel(article.category).toLowerCase().includes(q)
    )
  }

  return result
})

function getCategoryLabel(value) {
  return categories.find(c => c.value === value)?.label ?? value
}

function getCategoryBadgeClass(category) {
  const classes = {
    qos: 'bg-green-600',
    'rni-cem': 'bg-purple-600',
    'fibre-optique': 'bg-blue-600',
    cem: 'bg-indigo-600',
    iot: 'bg-amber-600',
    'audit-conseil': 'bg-teal-600'
  }
  return classes[category] || 'bg-gray-600'
}
</script>

<style scoped>
.line-clamp-4 {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
