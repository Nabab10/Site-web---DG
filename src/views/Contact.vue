<template>
  <div>
    <Meta title="Nous contacter – Delcom Group | Réseaux, Télécommunications & IoT"
      description="Contactez DELCOM Group pour vos besoins en réseaux informatiques, télécommunications et solutions IoT. Notre équipe est à votre disposition pour répondre à toutes vos questions." />
    <Hero />
    <Container>
      <ContactForm />
    </Container>
    <Footer />
  </div>
</template>

<script setup>
import Hero from '@/components/Contact/Hero.vue';
import ContactForm from '@/components/Contact/ContactForm.vue';
import Footer from '@/components/Footer.vue';
import Container from '@/components/Container.vue';
import Meta from '@/components/Meta.vue';
</script>




