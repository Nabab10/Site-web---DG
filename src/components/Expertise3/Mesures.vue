<template>
  <section class="mx-auto bg-site w-full">
    <div
      class="grid h-full grid-cols-1 lg:grid-cols-2 gap-[22px] px-[80px] py-[80px]"
    >
      <!-- Bloc texte -->
      <div
        class="flex flex-col text-white rounded-[20px] p-[33px] w-[529px] h-[542px] bg-gradient-to-r from-[#0619C1] to-[#030C5B]"
      >
        <h2
          class="text-white"
          style="
            font-family: 'Montserrat', sans-serif;
            font-weight: 800;
            font-style: ExtraBold;
            font-size: 32px;
            line-height: 112%;
            letter-spacing: 0%;
            width: 463px;
            height: 108px;
            opacity: 1;
          "

        >
          Projets IoT appliqués <br />
          (conception → maintenance)
        </h2>

        <div
          style="
            width: 463px;
            opacity: 1;
            font-style: normal;
            font-size: 24px;
            line-height: 171%;
            letter-spacing: 0%;
            color: #FFFFFF;
          "
        >
          <p class="mt-5">
            Des solutions mesurables pour suivre, optimiser et décider.
          </p>

          <p class="mt-5">
            Conception, installation et maintenance de solutions IoT : capteurs, connectivité, plateforme, tableaux de bord, alertes, MCO et accompagnement.
          </p>

          <!-- Bouton collé au texte -->
          <div class="mt-4">
            <button class="audit-btn">
              <span class="audit-text">Décrire mon besoin</span>
              <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="audit-icon" />
            </button>
          </div>
        </div>
      </div>

      <!-- Bloc image -->
      <div class="w-[529px] h-[542px] rounded-[20px] overflow-hidden">
        <img
          src="/src/assets/images/6ab586cd3e62adc11b0bd8e0829a29e81a252b41.jpg"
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
  width: 240px;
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
  width: 250px;
  background: #F2DA46;
}

.audit-btn:hover .audit-text {
  color: #030C5B;
}

.audit-btn:hover .audit-icon {
  opacity: 1;
  transform: translateX(0);
}
</style>
