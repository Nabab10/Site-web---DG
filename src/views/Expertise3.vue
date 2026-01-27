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
  import Hero from '@/components/Expertise3/Hero.vue';
  import Mesures from '@/components/Expertise3/Mesures.vue';
  import Liste from '@/components/Expertise3/Liste.vue';
  import Faq from '@/components/Expertise3/Faq.vue';
  import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
