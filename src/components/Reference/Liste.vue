<template>
  <section
    ref="sectionRef"
    class="w-full px-4 sm:px-6 py-6 sm:py-8 bg-white/60"
  >
    <!-- Search -->
    <div
      :class="[
        'max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 rounded-[10px] bg-white/60 mb-6 sm:mb-8',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      ]"
    >
      <div class="relative w-full">
        <input
          v-model="search"
          type="text"
          placeholder="Rechercher"
          class="w-full h-[40px] sm:h-[44px] pl-10 pr-4 rounded-[10px] border border-gray-300 focus:outline-none text-sm sm:text-base"
        />
        <div class="absolute top-2.5 sm:top-3 left-3">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 text-[#1C448A]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M16 11a5 5 0 11-10 0 5 5 0 0110 0z" />
          </svg>
        </div>
      </div>

      <select
        class="w-[90px] sm:w-[100px] h-[40px] sm:h-[44px] rounded-[6px] bg-gradient-to-r from-[#0C59C1] to-[#1C448A] text-white text-xs sm:text-sm"
      >
        <option>Type</option>
      </select>
    </div>

    <!-- Cards -->
    <div
      class="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-4 sm:px-6 pb-10 sm:pb-12"
    >
      <div
        v-for="(card, index) in paginatedCards"
        :key="card.id"
        :style="{ transitionDelay: `${index * 80}ms` }"
        :class="[
          'bg-white rounded-[10px] shadow-md p-4 flex flex-col h-auto min-h-[400px] sm:min-h-[450px]',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        ]"
      >
        <div class="flex flex-col h-full">
          <img
            :src="card.image"
            alt="illustration"
            class="w-full h-[100px] sm:h-[120px] object-contain mb-3 sm:mb-4"
          />

          <h2 class="text-[13px] sm:text-[14px] font-bold mb-2 sm:mb-3 line-clamp-3 min-h-[70px] sm:min-h-[80px]">
            {{ card.title }}
          </h2>

          <hr class="my-2 sm:my-3" />

          <div class="text-[11px] sm:text-[12px] space-y-1 flex-grow">
            <div class="mb-1">
              <strong>Attestation :</strong>
              <p class="text-[11px] sm:text-[12px]">{{ card.attestation }}</p>
            </div>
            <p class="mb-1"><strong>Zone :</strong> {{ card.zone }}</p>
            <div class="mb-1">
              <strong>Autorité :</strong>
              <p class="text-[11px] sm:text-[12px]">{{ card.autorite }}</p>
            </div>
            <p class="mb-1"><strong>Domaine :</strong> {{ card.domaine }}</p>
            <p><strong>Année :</strong> {{ card.annee }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="flex justify-center items-center gap-2 mb-6 sm:mb-8">
      <button
        @click="prevPage"
        :disabled="currentPage === 1"
        class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#B7D4F9] disabled:opacity-40 text-xs sm:text-sm"
      >
        ‹
      </button>

      <button
        v-for="page in totalPages"
        :key="page"
        @click="goToPage(page)"
        class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg font-semibold text-xs sm:text-sm"
        :class="page === currentPage ? 'bg-[#FFCE00]' : 'bg-[#E7EEF8]'"
      >
        {{ page }}
      </button>

      <button
        @click="nextPage"
        :disabled="currentPage === totalPages"
        class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#B7D4F9] disabled:opacity-40 text-xs sm:text-sm"
      >
        ›
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import logo from '@/assets/References/a727b9d5ed45da62d90e9e5147106250ddff568b.jpg'

/* Animation */
const isVisible = ref(false)
const sectionRef = ref(null)

onMounted(() => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      isVisible.value = true
      observer.unobserve(sectionRef.value)
    }
  }, { threshold: 0.25 })
  observer.observe(sectionRef.value)
})

/* =========================
   📝 SAISIE DES CARTES ICI
   ========================= */
const cards = ref([
  {
    id: 1,
    image: logo,
    title: 'Mission d’expertise sur la fibre optique reliant l’Hémicycle et le Secrétariat Administratif au profit de l’Assemblée Nationale du Bénin',
    attestation: 'Attestation N°02/04/2016/EUPHORBIA/DAJF/DG',
    zone: 'SUD',
    autorite: 'Euphorbia Sarl',
    domaine: 'FIBRE OPTIQUE',
    annee: '2016'
  },
  {
    id: 2,
    image: logo,
    title: 'Test de continuité et redirection des paires de fibre (PROJET PRSCG)',
    attestation: 'Attestation N° 0152AA/0220/AF',
    zone: 'SUD',
    autorite: 'Mapcom Technologies Sarl',
    domaine: 'FIBRE OPTIQUE',
    annee: '2019'
  },
  {
    id: 3,
    image: logo,
    title: 'Test de continuité, soudure et redirection des liaisons à fibre (PROJET PRSCG)',
    attestation: 'Attestation N° 0153AA/0220/AF',
    zone: 'SUD',
    autorite: 'Mapcom Technologies Sarl',
    domaine: 'FIBRE OPTIQUE',
    annee: '2019'
  },
  {
    id: 4,
    image: logo,
    title: 'Travaux d’audit, de tests de continuité et de soudures des liaisons de fibre optique de 15 différents sites (PROJET PRSCG)',
    attestation: 'Attestation du 30 décembre 2019',
    zone: 'SUD',
    autorite: 'Mapcom Group',
    domaine: 'FIBRE OPTIQUE',
    annee: '2019'
  },
  {
    id: 5,
    image: logo,
    title: 'Campagne de mesures de la qualité de service des réseaux mobiles au profit de l’Université d’Abomey-Calavi (UAC)',
    attestation: 'Attestation N°00220240804-SPTIC',
    zone: 'SUD',
    autorite: 'Service de la Promotion des Technologies de l’Information et de la Communication de l’Université d’Abomey-Calavi',
    domaine: 'QoS',
    annee: '2024'
  },
  {
    id: 6,
    image: logo,
    title: 'Campagne de mesures de la qualité de service des réseaux mobiles pour quelques structures du Ministère de la Défense Nationale (MDN) du BENIN',
    attestation: 'Attestation N°2024/159/MDN/SG/DSI/SIS/SEC',
    zone: 'SUD',
    autorite: 'Ministère de la Défense Nationale (MDN)',
    domaine: 'QoS',
    annee: '2024'
  },
  {
    id: 7,
    image: logo,
    title: 'Réalisation de mesures de contrôles de la couverture et de la qualité de service de réseaux mobiles (30 arrondissements et 10 axes routiers)',
    attestation: "Bon de commande PV de réception Attestation 0103/01/2026/DG/DT/DAF Fiche d'évaluation",
    zone: 'TOUT LE BENIN',
    autorite: 'MOOV AFRICA BENIN SA',
    domaine: 'QoS',
    annee: '2025'
  },
  {
    id: 8,
    image: logo,
    title: 'Réalisation de mesures de contrôles de la couverture et de la qualité de service de réseaux mobiles (52 arrondissements)',
    attestation: 'Bon de commande En cours',
    zone: 'TOUT LE BENIN',
    autorite: 'MOOV AFRICA BENIN SA',
    domaine: 'QoS',
    annee: '2025'
  },
  {
    id: 9,
    image: logo,
    title: 'Campagne de mesures des niveaux d’émission des sites radioélectriques des opérateurs mobiles situés aux alentours de l’Université d’Abomey-Calavi',
    attestation: 'Attestation du 12 juillet 2021',
    zone: 'SUD',
    autorite: 'URPHORAN UAC',
    domaine: 'CEM',
    annee: '2021'
  },
  {
    id: 10,
    image: logo,
    title: 'Agrément ARCEP Cabinet de Contrôle de conformité des installations radioélectriques',
    attestation: 'Décision N°2022-254/ARCEP/PT/SE/DJPC/DAR/DCT/GU du 09 août 2022',
    zone: 'TOUT LE BENIN',
    autorite: 'Autorité de Régulation des Communications Electroniques et de la Poste (ARCEP BENIN)',
    domaine: 'CEM',
    annee: '2022'
  },
  {
    id: 11,
    image: logo,
    title: 'Réalisation des contrôles de conformité électromagnétique de 101 sites GSM',
    attestation: "Bon de commande N° SIEGEBC22110032 - Procès-verbal de réception N° SIEGEBC22110032",
    zone: 'TOUT LE BENIN',
    autorite: 'MOOV AFRICA BENIN SA',
    domaine: 'CEM',
    annee: '2022 - 2023'
  },
  {
    id: 12,
    image: logo,
    title: 'Réalisation des contrôles de conformité électromagnétique de 395 sites GSM (12 départements)',
    attestation: "Bon de commande N° SIEGEBC23010026 - Procès-verbal de réception N° SIEGEBC23010026",
    zone: 'TOUT LE BENIN',
    autorite: 'MOOV AFRICA BENIN SA',
    domaine: 'CEM',
    annee: '2023'
  },
  {
    id: 13,
    image: logo,
    title: 'Contrôle de conformité de périmètre de sécurité de 385 sites GSM (12 départements)',
    attestation: "Bon de commande N° SIEGEBC23050017 - Procès-verbal de réception N° SIEGEBC23050017 - Attestation N°3722/06/2024/DG/DAF",
    zone: 'TOUT LE BENIN',
    autorite: 'MOOV AFRICA BENIN SA',
    domaine: 'CEM',
    annee: '2023'
  },
  {
    id: 14,
    image: logo,
    title: 'Réalisation des contrôles de conformité électromagnétique de 495 sites GSM',
    attestation: "Bon de commande N° SIEGEBC23080012 - Procès-verbal de réception N° SIEGEBC23080012 - Courrier 2024-03-13 ARCEP BENIN_Validation",
    zone: 'TOUT LE BENIN',
    autorite: 'MOOV AFRICA BENIN SA',
    domaine: 'CEM',
    annee: '2023'
  },
  {
    id: 15,
    image: logo,
    title: 'Réalisation des contrôles de conformité électromagnétique de 44 sites GSM',
    attestation: 'Attestation N°032/ARCEP/SE/DAF/SML/2024',
    zone: 'NORD',
    autorite: 'ARCEP BENIN',
    domaine: 'CEM',
    annee: '2024'
  },
  {
    id: 16,
    image: logo,
    title: 'Réalisation des contrôles de conformité électromagnétique de 22 sites GSM',
    attestation: 'Courrier de notification de la mission',
    zone: 'NORD',
    autorite: 'ARCEP BENIN',
    domaine: 'CEM',
    annee: '2025'
  },
  {
    id: 17,
    image: logo,
    title: 'Réalisation des contrôles de conformité électromagnétique de 114 sites GSM',
    attestation: 'Courrier de notification de la mission',
    zone: 'NORD',
    autorite: 'ARCEP BENIN',
    domaine: 'CEM',
    annee: '2025'
  },
  {
    id: 18,
    image: logo,
    title: 'Mise à jour et intégration de modules sur une plateforme de formation et de gestion pédagogique',
    attestation: 'Attestation N° 158-2018 / PHORAN / EPAC / UAC',
    zone: 'SUD',
    autorite: 'EPAC / UAC',
    domaine: 'FORMATIONS',
    annee: '2018'
  },
  {
    id: 19,
    image: logo,
    title: 'Mise à jour et intégration de modules sur une plateforme de formation et de gestion pédagogique',
    attestation: 'Attestation N° 166-2019 / PHORAN / EPAC / UAC',
    zone: 'SUD',
    autorite: 'EPAC / UAC',
    domaine: 'FORMATIONS',
    annee: '2019'
  },
  {
    id: 20,
    image: logo,
    title: 'Agrément Centre de Formation Professionnelle Continue',
    attestation: 'Décision N° 2019 129/MTPF/DC/SGM/DGRCE/DPAEMA/SEIR/SA du 28 juin 2019',
    zone: 'TOUT LE BENIN',
    autorite: 'Ministère du Travail et de la Fonction Publique (MTFP)',
    domaine: 'FORMATIONS',
    annee: '2019'
  },
  {
    id: 21,
    image: logo,
    title: 'Agrément Centre de Formation Professionnelle Continue',
    attestation: 'Décision N° 2021 005/MTFP/DC/SGM/DGRCE/DPAEAESP/SEIRH/SA du 26 mars 2021',
    zone: 'TOUT LE BENIN',
    autorite: 'Ministère du Travail et de la Fonction Publique (MTFP)',
    domaine: 'FORMATIONS',
    annee: '2021'
  },
  {
    id: 22,
    image: logo,
    title: 'Formation sur les techniques de soudure de la fibre optique, les tests et mesures dans le domaine des technologies de la fibre optique ainsi que sur la cybersécurité aux profits des étudiants de l’Ecole Supérieure des Affaires (ESA, Lomé).',
    attestation: 'Attestation du 25 octobre 2023',
    zone: 'SUD',
    autorite: 'UAC/Ecole Supérieure des Affaires (ESA, Lomé)',
    domaine: 'FORMATIONS',
    annee: '2023'
  },
  {
    id: 23,
    image: logo,
    title: 'Agrément Centre de Formation Professionnelle Continue',
    attestation: 'Décision N° 2025 038/MTFP/DC/SGM/DGRCE/DGARCE/DPAEAESP/SEIRH/SA',
    zone: 'TOUT LE BENIN',
    autorite: 'Ministère du Travail et de la Fonction Publique (MTFP)',
    domaine: 'FORMATIONS',
    annee: '2025'
  },
  {
    id: 24,
    image: logo,
    title: 'Installations FTTH',
    attestation: 'Attestations du 22 janvier 2020',
    zone: 'SUD',
    autorite: 'ISOCEL SA',
    domaine: 'FIBRE OPTIQUE',
    annee: '2019'
  },
  {
    id: 25,
    image: logo,
    title: 'Travaux de tirage, soudure et réflectométrie',
    attestation: 'Bon de commande',
    zone: 'SUD',
    autorite: 'MAPCOM Technologies Sarl',
    domaine: 'FIBRE OPTIQUE',
    annee: '2020'
  },
  {
    id: 26,
    image: logo,
    title: 'Travaux de fouille, pose de tuyaux et aiguillage dans une zone marécageuse',
    attestation: 'Bon de commande',
    zone: 'SUD',
    autorite: 'ISOCEL SA',
    domaine: 'FIBRE OPTIQUE',
    annee: '2020'
  },
  {
    id: 27,
    image: logo,
    title: 'Interconnexion par fibre optique de 2 bâtiments du MCTIC',
    attestation: 'Attestation N°03/04/2016/EUPHORBIA/DAJF/DG',
    zone: 'SUD',
    autorite: 'Euphorbia Sarl',
    domaine: 'FIBRE OPTIQUE',
    annee: '2016'
  },
  {
    id: 28,
    image: logo,
    title: 'Interconnexion par fibre optique de l’Hémicycle et du Secrétariat Administratif au profit de l’Assemblée Nationale du Bénin',
    attestation: 'Attestation N°01/04/2016/EUPHORBIA/DAJF/DG',
    zone: 'SUD',
    autorite: 'Euphorbia Sarl',
    domaine: 'FIBRE OPTIQUE',
    annee: '2016'
  },
  {
    id: 29,
    image: logo,
    title: 'Fourniture d’accessoires et soudure de fibre optique',
    attestation: 'Attestation du 24 décembre 2020',
    zone: 'SUD',
    autorite: 'Euphorbia Sarl',
    domaine: 'FIBRE OPTIQUE',
    annee: '2020'
  },
  {
    id: 30,
    image: logo,
    title: 'Fourniture d’accessoires, soudure de fibre optique et réalisation de test de réflectométrie',
    attestation: 'Attestation du 28 juin 2021',
    zone: 'SUD',
    autorite: 'Euphorbia Sarl',
    domaine: 'FIBRE OPTIQUE',
    annee: '2021'
  },
  {
    id: 31,
    image: logo,
    title: 'Livraison de matériels informatiques',
    attestation: 'Attestation N° 612-17 / PHORAN / EPAC / UAC',
    zone: 'SUD',
    autorite: 'PHORAN / UAC',
    domaine: 'RESEAUX INFORMATIQUES',
    annee: '2017'
  },
  {
    id: 32,
    image: logo,
    title: 'Installation et maintenance d’un réseau informatique',
    attestation: 'Attestation N° 751-17 / PHORAN / EPAC / UAC',
    zone: 'SUD',
    autorite: 'PHORAN / UAC',
    domaine: 'RESEAUX INFORMATIQUES',
    annee: '2017'
  },
  {
    id: 33,
    image: logo,
    title: 'Fournitures et maintenance d’équipements informatiques',
    attestation: 'Attestation N°135-18 / PHORAN / EPAC / UAC',
    zone: 'SUD',
    autorite: 'PHORAN / UAC',
    domaine: 'RESEAUX INFORMATIQUES',
    annee: '2018'
  },
  {
    id: 34,
    image: logo,
    title: 'Formation sur les techniques de soudure de la fibre optique, les tests et mesures dans le domaine des technologies de la fibre optique au profit de plus de 150 individus intéressés.',
    attestation: 'Néant',
    zone: 'SUD',
    autorite: 'Personnes intéressées',
    domaine: 'FORMATIONS',
    annee: '2019 - 2022'
  },
  {
    id: 35,
    image: logo,
    title: 'Formation CCNA au profit de 50 étudiants',
    attestation: 'Néant',
    zone: 'SUD',
    autorite: 'Personnes intéressées',
    domaine: 'FORMATIONS',
    annee: '2020 - 2025'
  },
  {
    id: 36,
    image: logo,
    title: 'Formation CyberOps au profit de 15 personnes',
    attestation: 'Néant',
    zone: 'SUD',
    autorite: 'Personnes intéressées',
    domaine: 'FORMATIONS',
    annee: '2020 - 2025'
  }
])

/* Recherche */
const search = ref('')

const filteredCards = computed(() =>
  cards.value.filter(card =>
    card.title.toLowerCase().includes(search.value.toLowerCase()) ||
    card.attestation.toLowerCase().includes(search.value.toLowerCase()) ||
    card.zone.toLowerCase().includes(search.value.toLowerCase()) ||
    card.autorite.toLowerCase().includes(search.value.toLowerCase()) ||
    card.domaine.toLowerCase().includes(search.value.toLowerCase()) ||
    card.annee.toLowerCase().includes(search.value.toLowerCase())
  )
)

/* Pagination */
const currentPage = ref(1)
const itemsPerPage = ref(6) // 6 cartes par page sur mobile

const totalPages = computed(() =>
  Math.ceil(filteredCards.value.length / itemsPerPage.value)
)

const paginatedCards = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  return filteredCards.value.slice(start, start + itemsPerPage.value)
})

const goToPage = (page) => currentPage.value = page
const prevPage = () => currentPage.value > 1 && currentPage.value--
const nextPage = () => currentPage.value < totalPages.value && currentPage.value++

// Adaptation du nombre de cartes par page selon la taille de l'écran
const updateItemsPerPage = () => {
  if (window.innerWidth < 640) { // Mobile
    itemsPerPage.value = 6
  } else if (window.innerWidth < 1024) { // Tablette
    itemsPerPage.value = 8
  } else { // Desktop
    itemsPerPage.value = 12
  }
  currentPage.value = 1 // Réinitialiser à la première page
}

onMounted(() => {
  updateItemsPerPage()
  window.addEventListener('resize', updateItemsPerPage)
})
</script>

<style scoped>
/* Pas besoin de style supplémentaire ici, tout est géré par Tailwind */
</style>
