<template>
  <!-- Composant invisible qui gère les métadonnées -->
</template>

<script setup>
import { watch, onMounted } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: 'Delcom Group'
  },
  description: {
    type: String,
    default: 'Site web Delcom Group'
  },
  keywords: {
    type: String,
    default: ''
  },
  ogTitle: {
    type: String,
    default: ''
  },
  ogDescription: {
    type: String,
    default: ''
  },
  ogImage: {
    type: String,
    default: ''
  }
})

// Fonction pour mettre à jour les métadonnées
const updateMeta = () => {
  // Mise à jour du titre
  document.title = props.title

  // Mise à jour ou création de la meta description
  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  metaDescription.setAttribute('content', props.description)

  // Mise à jour ou création des keywords si fournis
  if (props.keywords) {
    let metaKeywords = document.querySelector('meta[name="keywords"]')
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta')
      metaKeywords.setAttribute('name', 'keywords')
      document.head.appendChild(metaKeywords)
    }
    metaKeywords.setAttribute('content', props.keywords)
  }

  // Mise à jour des meta tags Open Graph
  const ogTitle = props.ogTitle || props.title
  let metaOgTitle = document.querySelector('meta[property="og:title"]')
  if (!metaOgTitle) {
    metaOgTitle = document.createElement('meta')
    metaOgTitle.setAttribute('property', 'og:title')
    document.head.appendChild(metaOgTitle)
  }
  metaOgTitle.setAttribute('content', ogTitle)

  const ogDesc = props.ogDescription || props.description
  let metaOgDescription = document.querySelector('meta[property="og:description"]')
  if (!metaOgDescription) {
    metaOgDescription = document.createElement('meta')
    metaOgDescription.setAttribute('property', 'og:description')
    document.head.appendChild(metaOgDescription)
  }
  metaOgDescription.setAttribute('content', ogDesc)

  if (props.ogImage) {
    let metaOgImage = document.querySelector('meta[property="og:image"]')
    if (!metaOgImage) {
      metaOgImage = document.createElement('meta')
      metaOgImage.setAttribute('property', 'og:image')
      document.head.appendChild(metaOgImage)
    }
    metaOgImage.setAttribute('content', props.ogImage)
  }
}

// Mise à jour au montage du composant
onMounted(() => {
  updateMeta()
})

// Surveillance des changements de props
watch(() => props.title, () => {
  updateMeta()
})

watch(() => props.description, () => {
  updateMeta()
})

watch(() => props.keywords, () => {
  updateMeta()
})
</script>

