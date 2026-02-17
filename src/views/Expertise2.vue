<template>
  <div>
    <Meta
      title="QoS / QoE & optimisation réseau – DELCOM Group"
      description="Qualité de service des réseaux mobiles (2G/3G/4G/5G), drive tests, audits QoS/QoE et optimisation. DELCOM Group." />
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
  import Hero from '@/components/Expertise2/Hero.vue';
  import Mesures from '@/components/Expertise2/Mesures.vue';
  import Faq from '@/components/Expertise2/Faq.vue';
  import Liste from '@/components/Expertise2/Liste.vue';
  import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
