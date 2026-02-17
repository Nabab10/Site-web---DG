<template>
  <div>
    <Meta
      title="IoT et solutions de données – DELCOM Group"
      description="Solutions IoT appliquées : conception, installation et maintenance. Capteurs, connectivité et plateforme. DELCOM Group." />
    <Hero />
    <Container>
     <Mesures />
     <Liste />
    </Container>
    <Faq />
    
    <Footer />
  </div>
</template>

<script setup>
  import Hero from '@/components/Expertise3/Hero.vue';
  import Mesures from '@/components/Expertise3/Mesures.vue';
  import Liste from '@/components/Expertise3/Liste.vue';
  import Faq from '@/components/Expertise3/Faq.vue';
  import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
