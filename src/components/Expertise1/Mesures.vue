<template>
  <section
    ref="section"
    class="mx-auto bg-site w-full h-[810px] lg:h-[810px]"
  >
    <div
      class="grid h-full grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[22px] px-4 lg:px-[80px] py-8 lg:py-[80px]"
    >
      <!-- Bloc texte -->
      <div
        ref="textBlock"
        class="text-block flex flex-col justify-between text-white rounded-[20px] p-4 lg:p-[33px] w-full lg:w-[529px] h-auto lg:h-[610px] bg-gradient-to-r from-[#0619C1] to-[#030C5B]"
      >
        <div>
          <h2
            class="text-white font-['Montserrat'] font-bold text-[24px] lg:text-[32px] leading-[112%] w-full lg:w-[463px] h-auto lg:h-[108px]"
            style="font-weight: 800; letter-spacing: 0%; opacity: 1;"
          >
            Mesures RNI HF/BF &<br />
            conformité électromagnétique
          </h2>

          <div
            class="text-white font-normal text-[16px] lg:text-[24px] leading-[150%] lg:leading-[171%] mt-4 lg:mt-6 w-full lg:w-[463px] h-auto lg:h-[340px]"
            style="opacity: 1; letter-spacing: 0%;"
          >
            <p class="mt-4 lg:mt-6">
              Des mesures fiables pour protéger les personnes et sécuriser vos installations.
            </p>

            <p class="mt-6 lg:mt-9">
              Contrôle de conformité radioélectrique, mesures HF/BF, périmètres de sécurité, rapports et recommandations. Interventions sur sites radio, bâtiments et environnements sensibles.
            </p>
          </div>
        </div>

        <!-- Bouton avec effet hover + icône -->
        <button class="audit-btn mt-6 lg:mt-0">
          <span class="audit-text">Planifier un audit</span>
          <img src="@/assets/images/maki_arrow.png" alt="Arrow" class="audit-icon" />
        </button>
      </div>

      <!-- Bloc image -->
      <div
        ref="imgBlock"
        class="img-block w-full lg:w-[529px] h-[300px] lg:h-[610px] rounded-[20px] overflow-hidden"
      >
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
import { ref, onMounted } from "vue";

const section = ref(null);
const textBlock = ref(null);
const imgBlock = ref(null);

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(textBlock.value);
  observer.observe(imgBlock.value);
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Be+Vietnam+Pro:wght@400&display=swap');

.bg-site {
  background-color: #F6F7FF;
}

/* ANIMATIONS */
.text-block {
  opacity: 0;
  transform: translateX(-60px);
  transition: all 0.8s ease-out;
}

.img-block {
  opacity: 0;
  transform: translateX(60px);
  transition: all 0.8s ease-out;
}

.text-block.is-visible,
.img-block.is-visible {
  opacity: 1;
  transform: translateX(0);
}

/* Bouton */
.audit-btn {
  width: 180px;
  height: 48px;
  padding: 8px 24px;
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
  margin: 0 auto;
}

.audit-text {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 400;
  font-size: 14px;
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
  width: 190px;
  background: #F2DA46;
}

.audit-btn:hover .audit-text {
  color: #030C5B;
}

.audit-btn:hover .audit-icon {
  opacity: 1;
  transform: translateX(0);
}

/* Responsive */
@media (max-width: 1023px) {
  .audit-btn {
    width: 160px;
    height: 40px;
    padding: 6px 20px;
  }

  .audit-text {
    font-size: 12px;
  }
}
</style>
