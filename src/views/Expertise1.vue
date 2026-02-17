<template>
  <div>
    <Meta
      title="RNI / Conformité électromagnétique – DELCOM Group"
      description="Mesures et audits des rayonnements électromagnétiques (RNI HF/BF), contrôle de conformité radioélectrique. DELCOM Group, agréé ARCEP." />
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
import Hero from '@/components/Expertise1/Hero.vue';
import Mesures from '@/components/Expertise1/Mesures.vue';
import Faq from '@/components/Expertise1/Faq.vue';
import Liste from '@/components/Expertise1/Liste.vue';
import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
