<template>
  <div
    ref="sectionRef"
    class="w-full min-h-screen flex flex-col gap-6
           pt-12 sm:pt-16 md:pt-20 
           px-4 sm:px-6 md:px-8 lg:px-12 bg-site "
  >

    <!-- ARTICLES -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
      <div
        v-for="article in filteredArticles"
        :key="article.id"
        class="bg-white rounded-[10px] overflow-hidden
         hover:shadow-lg transition-all flex flex-col
         group"
      >
        <!-- IMAGE -->
        <img
          :src="article.image"
          alt="Article"
          class="w-full h-[220px] object-cover "
        />

        <!-- CONTENU -->
        <div class="p-5 flex flex-col flex-1">
          <h3 class="font-bold text-[20px] text-black mt-2
             group-hover:text-[#0B1220] transition-colors">
    {{ article.title }}
  </h3>

          <p class="text-[16px] text-justify mt-2 line-clamp-4">
            {{ article.content }}
          </p>

          <button
            class="mt-auto w-[140px] h-[36px] font-bold
                   flex items-center justify-center
                   bg-gradient-to-r from-[#FFCC00] to-[#F7A500]"
          >
            LIRE PLUS →
          </button>
        </div>
      </div>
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
/* Recherche */
const search = ref('')

/* =========================
   📝 SAISIE MANUELLE ICI
   ========================= */
const articles = ref([
  {
    id: 1,
    title: 'Fibres optiques',
    content:
      'La fibre optique est une technologie de transmission de données à très haut débit. Elle utilise des fils de verre ou de plastique pour transporter l’information sous forme de lumière, offrant une connexion rapide, stable et fiable, même sur de longues distances.',
    image: articleImage
  },
  {
    id: 2,
    title: 'Routeur',
    content:
      'Appareil qui relie plusieurs réseaux entre eux (ex. réseau local → Internet). Il gère le trafic, attribue les adresses IP et assure la connexion entre votre réseau et le monde extérieur.',
    image: Image3
  },
  {
    id: 3,
    title: 'Câbles réseaux',
    content:
      'Les câbles réseau permettent de connecter des équipements informatiques (ordinateurs, routeurs, switchs, imprimantes) afin d’assurer la transmission des données au sein d’un réseau local ou vers Internet.',
    image: Image2
  },
  {
    id: 4,
    title: 'Commutateur',
    content:
      'Permet de connecter plusieurs équipements (PC, imprimantes, caméras, etc.) entre eux au sein d’un réseau local. Il optimise le trafic en envoyant les données uniquement vers la bonne destination.',
    image: Image4
  },
  {
    id: 5,
    title: 'Modem',
    content:
      'Équipement qui convertit le signal provenant de la ligne téléphonique, fibre ou câble en un signal compréhensible par votre réseau domestique ou professionnel. Il permet l’accès à Internet.',
    image: Image5
  }

  // 👉 Duplique cet objet pour ajouter d’autres articles
])

/* Filtre recherche */
const filteredArticles = computed(() => {
  if (!search.value) return articles.value

  return articles.value.filter(article =>
    article.title.toLowerCase().includes(search.value.toLowerCase()) ||
    article.content.toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>

<style scoped>
/* nécessite @tailwindcss/line-clamp */
</style>
