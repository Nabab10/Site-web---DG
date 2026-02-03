<template>
  <div>
    <Meta title="Accueil – Delcom Group | Réseaux, Télécommunications & IoT"
      description="Delcom Group est une entreprise spécialisée en réseaux informatiques, télécommunications et solutions IoT. Nous accompagnons les entreprises dans la conception, le déploiement et la sécurisation d'infrastructures numériques performantes et innovantes." />
    <Hero />
    <Container class="">
      <Contenu />
    </Container>
    
    <Footer />
  </div>
</template>

<script setup>

import Footer from '@/components/Footer.vue'
import Hero from '@/components/Condition/Hero.vue'
import Contenu from '@/components/Condition/Contenu.vue'
import Container from '@/components/Container.vue'
</script>
