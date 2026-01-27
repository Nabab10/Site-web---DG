<template>
  <section
    class="w-full relative overflow-hidden bg-site"
    style="padding: 65px 180px;"
  >
    <!-- background image pleine section -->
    <img
      src="/src/assets/images/58beb0994b17de416ee2cf54d3292b8f9b62f52c.jpg"
      alt="background"
      class="absolute inset-0 w-full h-full object-cover opacity-20"
    />

    <div class="w-full h-full flex justify-start items-start gap-[70px] relative z-10">
      
      <!-- LEFT -->
      <div class="w-[619px]  flex flex-col gap-6">
        <!-- Boutons -->
        <button
          @click="activeTab = 'exemples'"
          class="group w-[619px] h-[65px] flex items-center gap-[22px] px-[66px] py-[20px] border-[2px] border-[#030C5B] rounded-[50px] text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B]"
        >
          <span class="text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">KPIs (exemples)</span>
        </button>

        <button
          @click="activeTab = 'approche'"
          class="group w-[619px] h-[65px] flex items-center gap-[22px] px-[66px] py-[20px] border-[2px] border-[#030C5B] rounded-[50px] text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B]"
        >
          <span class="text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Notre approche</span>
        </button>

        <button
          @click="activeTab = 'livrables'"
          class="group w-[619px] h-[65px] flex items-center gap-[22px] px-[66px] py-[20px] border-[2px] border-[#030C5B] rounded-[50px] text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B]"
        >
          <span class="text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Livrables</span>
        </button>

        <!-- Bouton Demandez un devis -->
        <button class="devis-btn">
          <span class="devis-text">Demandez un devis</span>
          <img
            src="/src/assets/images/maki_arrow.png"
            alt="Arrow"
            class="devis-icon"
          />
        </button>
      </div>

      <!-- RIGHT (contenu dynamique) -->
      <div class="w-[341px] h-[330px] flex items-end" style="font-weight: 400">
        <ul
          class="list-disc text-[25px] leading-[100%] tracking-[0%] text-[#000000] mt-auto"
          style="font-weight: 400"
        >
          <li
            v-for="(item, index) in contents[activeTab]"
            :key="index"
            class="mb-[10px] leading-[140%]"
            v-html="item"
          ></li>
        </ul>
      </div>

    </div>
  </section>
</template>

<script>
export default {
  name: "Liste",
  data() {
    return {
      // PREMIER bouton par défaut
      activeTab: "exemples",
      contents: {
        exemples: [
          "<span class='font-bold'>Voix</span>: accessibilité, succès d’appel, coupures, qualité perçue",
          "<span class='font-bold'>Data</span>: HTTP/FTP/TCP, débit, latence",
          "<span class='font-bold'>Couverture</span>: RSRP/RSRQ (4G/5G), RxLev/RxQual (2G/3G)"
        ],
        approche: [
          "Préparation (scripts, routes, KPI cibles)",
          "Collecte terrain (drive test, indoor si besoin)",
          " Post-traitement & cartographie",
          "Analyse causes racines & priorisation",
          " Recommandations & restitution"
        ],
        livrables: [
          "Rapport exécutif + rapport détaillé",
          "Tableaux KPI + cartes couverture/qualité",
          "Liste d’actions priorisées (quick wins / actions structurantes)",
          "Présentation de restitution"
        ]
      }
    };
  }
};
</script>

<style scoped>
/* Bouton Demandez un devis */
.devis-btn {
  width: 200px;
  height: 38px;
  padding: 10px 20px;
  border-radius: 50px;
  background: #f1d93a;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
}

.devis-text {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 100%;
  color: #2a2a2a;
  transition: color 0.3s ease;
}

.devis-icon {
  width: 12px;
  height: 12px;
  opacity: 0;
  transform: translateX(-5px);
  transition: all 0.3s ease;
}

.devis-btn:hover {
  width: 220px;
  background: #f1d93a;
}

.devis-btn:hover .devis-text {
  color: #030C5B;
}

.devis-btn:hover .devis-icon {
  opacity: 1;
  transform: translateX(0);
}
</style>
