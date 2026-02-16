<template>
  <div>
    <Meta title="Formations – Delcom Group | Réseaux, Télécommunications & IoT"
      description="Delcom Group est une entreprise spécialisée en réseaux informatiques, télécommunications et solutions IoT. Nous accompagnons les entreprises dans la conception, le déploiement et la sécurisation d'infrastructures numériques performantes et innovantes." />
    <Hero />
    <Container>
    </Container>
    <About />
    
    <Formulaire />
     <Faq />
    
   
    <Footer />
  </div>
</template>

<script setup>
  import Hero from '@/components/Formation2/Hero.vue';
  import Faq from '@/components/Formation2/Faq.vue';
 
  import Formulaire from '@/components/Formation2/Formulaire.vue';
  import About from '@/components/Formation2/About.vue';
  import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
