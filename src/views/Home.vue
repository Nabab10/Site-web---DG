<template>
  <div>
    <Meta title="Accueil – Delcom Group | Réseaux, Télécommunications & IoT"
      description="Delcom Group est une entreprise spécialisée en réseaux informatiques, télécommunications et solutions IoT. Nous accompagnons les entreprises dans la conception, le déploiement et la sécurisation d'infrastructures numériques performantes et innovantes." />
    <Hero />
    <About />
       <Offres/>
       <Stats/>
        <Filiere/>
        <Reference/>
        <Ressource/>
        <Partenaires/>
    <Footer />
  </div>
</template>

<script setup>
import Hero from '@/components/Hero.vue';
import About from '@/components/About.vue';
import Footer from '@/components/Footer.vue'
import Offres from '@/components/Offres.vue';
import Stats from '@/components/Stats.vue';
import Filiere from '@/components/Filiere.vue';
import Meta from '@/components/Meta.vue'
import Reference from '@/components/Reference.vue'
import Ressource from '@/components/Ressource.vue'
import Partenaires from '@/components/Partenaires.vue'
</script>
