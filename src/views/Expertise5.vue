<template>
  <div>
    <Meta
      title="Fibre optique – DELCOM Group"
      description="Études, déploiement, recette et maintenance des réseaux fibre optique. DELCOM Group." />
    <Hero />
    <Container>
     <Mesures />
     
     
      
    </Container>
    <Liste />
    <Faq />
    <Footer />
  </div>
</template>

<script setup>
  import Hero from '@/components/Expertise5/Hero.vue';
  import Mesures from '@/components/Expertise5/Mesures.vue';
  import Faq from '@/components/Expertise5/Faq.vue';
  import Liste from '@/components/Expertise5/Liste.vue';
  import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
