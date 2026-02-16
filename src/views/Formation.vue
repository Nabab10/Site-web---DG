<template>
  <div>
    <Meta
      title="Formations – DELCOM Group | Réseaux, Cybersécurité & Fibre optique"
      description="Formations professionnelles DELCOM Group : Réseaux & Cybersécurité (Cisco NetAcad), Fibre optique (théorie + pratique). Formateurs certifiés, parcours reconnus." />
    <Hero />
    <div class="mb-12 lg:mb-20 lg:mt-10">
      <Container>
        <Filiere />
      </Container>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import Hero from '@/components/Formation/Hero.vue'
import Filiere from '@/components/Formation/Filiere.vue'
import Footer from '@/components/Footer.vue'
import Container from '@/components/Container.vue'
import Meta from '@/components/Meta.vue'
</script>
