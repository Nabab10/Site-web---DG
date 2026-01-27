<template>
  <section
    class="w-full relative overflow-hidden bg-site"
    style="padding: 65px 180px;"
  >
    <!-- background image pleine section -->
    <img
      src="/src/assets/images/b28defaa0793ab61b1759b3dc576b333df5e305f.png"
      alt="background"
      class="absolute inset-0 w-full h-full object-cover opacity-20"
    />

    <div class="w-full h-full flex justify-start items-start gap-[70px] relative z-10">
      
      <!-- LEFT -->
      <div class="w-[619px]  flex flex-col gap-6">
        <!-- Boutons -->
        <button
          @click="activeTab = 'offre'"
          class="group w-[619px] h-[65px] flex items-center gap-[22px] px-[66px] py-[20px] border-[2px] border-[#030C5B] rounded-[50px] text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B]"
        >
          <span class="text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Offre</span>
        </button>

        <button
          @click="activeTab = 'urgence'"
          class="group w-[619px] h-[65px] flex items-center gap-[22px] px-[66px] py-[20px] border-[2px] border-[#030C5B] rounded-[50px] text-[20px] font-normal text-black hover:bg-gradient-to-l hover:from-[#0619C1] hover:to-[#030C5B]"
        >
          <span class="text-[28px] group-hover:text-white">›</span>
          <span class="group-hover:text-white">Cas d’usage</span>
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
      <div class="w-[341px]  flex items-end" style="font-weight: 400">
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
      activeTab: "offre",
      contents: {
        offre: [
          "<span class='font-bold'>Étude & design</span>: Cas d’usage, architecture, sécurité de base.",
          "<span class='font-bold'> Déploiement</span>: Capteurs, réseau, installation, mise en service.",
          "<span class='font-bold'>Exploitation (MCO)</span>: Supervision, maintenance, évolutions, SLA."
        ],
        urgence: [
          "<span class='font-bold'>Industrie</span>",
          "<span class='font-bold'>Agriculture</span>",
          " <span class='font-bold'>Énergie </span>",
          "<span class='font-bold'>Bâtiments </span>",
          " <span class='font-bold'>Tracking</span>",
          " <span class='font-bold'>Télémétrie</span>"
        ],
        livrables: [
          "<span class='font-bold'>Dossier d’architecture</span>",
          "<span class='font-bold'>Procédures d’installation</span>",
          "<span class='font-bold'>Tableau de bord & alertes</span>",
          "<span class='font-bold'>Plan de maintenance</span>"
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
