<template>
  <div>
    <Meta
      title="Compatibilité électromagnétique (CEM) – DELCOM Group"
      description="Mesures et audits CEM pour la conformité réglementaire et la fiabilité des équipements. DELCOM Group." />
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
  import Hero from '@/components/Expertise4/Hero.vue';
  import Mesures from '@/components/Expertise4/Mesures.vue';
  import Liste from '@/components/Expertise4/Liste.vue';
  import Faq from '@/components/Expertise4/Faq.vue';
  import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
