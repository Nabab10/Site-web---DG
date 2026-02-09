<template>
  <div>
    <Meta title="Expertise – Delcom Group | Réseaux, Télécommunications & IoT"
      description="Delcom Group est une entreprise spécialisée en réseaux informatiques, télécommunications et solutions IoT. Nous accompagnons les entreprises dans la conception, le déploiement et la sécurisation d'infrastructures numériques performantes et innovantes." />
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
