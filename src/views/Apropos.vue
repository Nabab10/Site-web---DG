<template>
  <div>
    <Meta title="A propos – Delcom Group | Réseaux, Télécommunications & IoT"
      description="Delcom Group est une entreprise spécialisée en réseaux informatiques, télécommunications et solutions IoT. Nous accompagnons les entreprises dans la conception, le déploiement et la sécurisation d'infrastructures numériques performantes et innovantes." />
    <Hero />
    <Container>
      <About class="mt-10 md:mt-20 px-4" />
      <Vision class="mt-20" />
      <Horizon class="mt-20" />
      <Organisation class="mt-20" />
      <Partenaires class="mt-10" />
    </Container>
    <Footer />
  </div>
</template>

<script setup>
  import Hero from '@/components/About/Hero.vue';
import About from '@/components/About/About.vue';
import Vision from '@/components/About/Vision.vue';
import Horizon from '@/components/About/Horizon.vue';
import Organisation from '@/components/About/Organisation.vue';
import Footer from '@/components/Footer.vue'
import Partenaires from '@/components/Home/Partenaires.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
