<template>
  <div>
    <Meta
      title="Formation Réseaux & Cybersécurité (Cisco NetAcad) – DELCOM Group"
      description="Formation professionnelle Cisco NetAcad : parcours réseaux et cybersécurité, préparation aux certifications, encadrement par des formateurs certifiés. DELCOM Group." />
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
  import Hero from '@/components/Formation1/Hero.vue';
  import Faq from '@/components/Formation1/Faq.vue';
  import Formulaire from '@/components/Formation1/Formulaire.vue';
  import About from '@/components/Formation1/About.vue';
  
  import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
