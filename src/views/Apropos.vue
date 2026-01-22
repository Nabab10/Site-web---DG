<template>
  <div>
    <Meta title="A propos – Delcom Group | Réseaux, Télécommunications & IoT"
      description="Delcom Group est une entreprise spécialisée en réseaux informatiques, télécommunications et solutions IoT. Nous accompagnons les entreprises dans la conception, le déploiement et la sécurisation d'infrastructures numériques performantes et innovantes." />
    <Header />
    <About />
    <Vision />
    <Horizon />
    <Organisation />
        <Partenaires/>
    <Footer />
  </div>
</template>

<script setup>
import Header from '@/components/About/Header.vue';
import About from '@/components/About/About.vue';
import Vision from '@/components/About/Vision.vue';
import Horizon from '@/components/About/Horizon.vue';
import Organisation from '@/components/About/Organisation.vue';
import Footer from '@/components/Footer.vue'
import Offres from '@/components/Offres.vue';
import Partenaires from '@/components/Partenaires.vue'
</script>
