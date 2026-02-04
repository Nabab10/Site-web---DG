<template>
  <div>
    <Meta title="Accueil – Delcom Group | Réseaux, Télécommunications & IoT"
      description="Delcom Group est une entreprise spécialisée en réseaux informatiques, télécommunications et solutions IoT. Nous accompagnons les entreprises dans la conception, le déploiement et la sécurisation d'infrastructures numériques performantes et innovantes." />
    <Hero />
    <Container class="">
      <About />
      <!-- <Realisation /> -->
      <Offres class="mt-[50px] mb-[150px]" />
      <Stats class="mt-[150px]" />
      <Filiere class="mt-[150px]" />
      <Reference class="mt-10" />
      <Ressource class="mt-10" />
      <Partenaires class="mt-3 md:mt-10" />
      <Faq/>
    </Container>

    <Footer />
  </div>
</template>

<script setup>
import Hero from '@/components/Home/Hero.vue';
import Faq from '@/components/Faq.vue';
import About from '@/components/Home/About.vue';
import Footer from '@/components/Footer.vue'
import Offres from '@/components/Home/Offres.vue';
import Stats from '@/components/Home/Stats.vue';
import Filiere from '@/components/Home/Filiere.vue';
import Meta from '@/components/Meta.vue'
import Reference from '@/components/Home/Reference.vue'
import Realisation from '@/components/Home/Realisation.vue'
import Ressource from '@/components/Home/Ressource.vue'
import Partenaires from '@/components/Home/Partenaires.vue'
import Container from '@/components/Container.vue'
</script>
