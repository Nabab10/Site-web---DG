<template>
  <section class="relative  overflow-hidden py-[30px]">
    <div class="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-[30px]">
      <!-- Texte à gauche -->
      <div 
        data-aos="fade-right" 
        data-aos-delay="100"
        class="w-full lg:w-[670px] flex flex-col gap-4 lg:gap-[30px] text-center lg:text-left">
        <div class="w-full">
          <p 
            data-aos="fade-up" 
            data-aos-delay="200"
            class="font-be-vietnam font-normal text-[18px] lg:text-[24px] leading-[120%] text-[#000000]">
            Cabinet d'expertise télécom et centre de formation agréé. Nous accompagnons les institutions, opérateurs et entreprises avec une approche terrain et des livrables exploitables.
          </p>

          <p 
            data-aos="fade-up" 
            data-aos-delay="300"
            class="font-be-vietnam font-normal text-[18px] lg:text-[24px] leading-[120%] text-[#000000] mt-4 lg:mt-6">
            Depuis 2020, <span class="font-bold">DELCOM Group</span> s'active dans le domaine des mesures des rayonnements non ionisants. Plus qu'un prestataire de service, nous nous attachons à tisser une relation de confiance avec nos clients.
          </p>
        </div>

        <!-- Bouton -->
        <div 
          data-aos="fade-up" 
          data-aos-delay="400"
          class="flex justify-center lg:justify-start">
          <router-link to="/a-propos" class="savoir-btn">
            <span class="savoir-text">En savoir plus</span>
            <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="savoir-icon" />
          </router-link>
        </div>
      </div>

      <!-- Image à droite -->
      <div 
        data-aos="fade-left" 
        data-aos-delay="200"
        class="relative w-full lg:w-[400px] flex-shrink-0 mt-8 lg:mt-0">
        <img 
          src="@/assets/images/Home/jeune-femme-afro-americaine-portant-un-casque-d-architecte-sur-fond-jaune copie 1.webp" 
          alt="Expert terrain" 
          class="block w-full max-w-[300px] lg:max-w-[400px] mx-auto object-contain" />
      </div>
    </div>

    <!-- Background réseau léger -->
    <div class="absolute inset-0 opacity-10 pointer-events-none">
      <img src="@/assets/images/Home/b28defaa0793ab61b1759b3dc576b333df5e305f.webp" class="w-full h-full object-cover" alt="" />
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import AOS from 'aos'

onMounted(() => {
  AOS.refresh()
})
</script>

<style scoped>
.savoir-btn {
  width: 160px;
  height: 45px;
  padding: 8px 15px;
  border-radius: 50px;
  background-color: #F2DA46;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.savoir-text {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: #030C5B;
  transition: color 0.3s ease;
}

.savoir-icon {
  width: 12px;
  height: 12px;
  opacity: 0;
  transform: translateX(-5px);
  transition: all 0.3s ease;
}

.savoir-btn:hover {
  width: 180px;
  background-color: #F2DA46;
}

.savoir-btn:hover .savoir-text {
  color: #030C5B;
}

.savoir-btn:hover .savoir-icon {
  opacity: 1;
  transform: translateX(0);
}
</style>

