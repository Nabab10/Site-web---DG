<template>
  <section class="mx-auto bg-site w-full h-[810px]">
    <div
      class="grid h-full grid-cols-1 lg:grid-cols-2 gap-[22px] px-[80px] py-[80px]"
    >
      <!-- Bloc texte -->
      <div
        class="flex flex-col justify-between text-white rounded-[20px] p-[33px] w-[529px] h-[610px] bg-gradient-to-r from-[#0619C1] to-[#030C5B]"
      >
        <div>
          <h2
            class="text-white"
            style="
              font-family: 'Montserrat', sans-serif;
              font-weight: 800;
              font-style: normal;
              font-size: 32px;
              line-height: 112%;
              letter-spacing: 0%;
              width: 463px;
              height: 108px;
              opacity: 1;
            "
          >
            Mesures RNI HF/BF &<br />
            conformité électromagnétique
          </h2>

          <div
            style="
              width: 463px;
              height: 340px;
              opacity: 1;
              font-style: normal;
              font-size: 24px;
              line-height: 171%;
              letter-spacing: 0%;
              color: #FFFFFF;
            "
          >
            <p class="mt-6">
              Des mesures fiables pour protéger les personnes et sécuriser vos
              installations.
            </p>

            <p class="mt-9">
              Contrôle de conformité radioélectrique, mesures HF/BF, périmètres
              de sécurité, rapports et recommandations. Interventions sur sites
              radio, bâtiments et environnements sensibles.
            </p>
          </div>
        </div>

        <!-- Bouton avec effet hover + icône -->
        <button class="audit-btn">
          <span class="audit-text">Planifier un audit</span>
          <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="audit-icon" />
        </button>
      </div>

      <!-- Bloc image -->
      <div class="w-[529px] h-[610px] rounded-[20px] overflow-hidden">
        <img
          src="/src/assets/images/640308da05eb6a6900a98e767c98e2764dabefaa.jpg"
          alt="Mesures et conformité électromagnétique"
          class="w-full h-full object-cover rounded-[20px]"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
.audit-btn {
  width: 210px;
  height: 56px;
  padding: 10px 30px;
  border-radius: 50px;
  background: #F2DA46;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
}

.audit-text {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 100%;
  color: #030C5BBF;
  transition: color 0.3s ease;
}

.audit-icon {
  width: 12px;
  height: 12px;
  opacity: 0;
  transform: translateX(-5px);
  transition: all 0.3s ease;
}

.audit-btn:hover {
  width: 220px; /* légère augmentation */
  background: #F2DA46;
}

.audit-btn:hover .audit-text {
  color: #030C5B; /* texte plus foncé au hover */
}

.audit-btn:hover .audit-icon {
  opacity: 1;
  transform: translateX(0); /* icône apparaît et se déplace */
}
</style>
