<template>
  <div>
    <Meta
      title="Formation Fibre optique – DELCOM Group"
      description="Formation Fibre optique (théorie + pratique) : soudure, épissure, tests et mesures, déploiement. DELCOM Group accompagne votre montée en compétence." />
    <Hero />
    <Container>
      <About />
    </Container>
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
