<template>
  <div>
    <Meta title="Accueil – Delcom Group | Réseaux, Télécommunications & IoT"
      description="Delcom Group est une entreprise spécialisée en réseaux informatiques, télécommunications et solutions IoT. Nous accompagnons les entreprises dans la conception, le déploiement et la sécurisation d'infrastructures numériques performantes et innovantes." />
    <Hero />
    <About />
       <Offres/>
    <Footer />
  </div>
</template>

<script setup>
import Hero from '@/components/Hero.vue';
import About from '@/components/About.vue';
import Footer from '@/components/Footer.vue'
import Offres from '@/components/offres.vue'
import Meta from '@/components/Meta.vue'
</script>
