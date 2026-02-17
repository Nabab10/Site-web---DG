<template>
  <div>
    <Meta
      title="Audit & conseil – DELCOM Group"
      description="Audits techniques, accompagnement stratégique et optimisation des infrastructures télécoms. DELCOM Group." />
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
  import Hero from '@/components/Expertise6/Hero.vue';
  import Mesures from '@/components/Expertise6/Mesures.vue';
  import Faq from '@/components/Expertise6/Faq.vue';
  import Liste from '@/components/Expertise6/Liste.vue';
  import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
