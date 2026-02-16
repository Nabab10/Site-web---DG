<template>
  <section
    ref="section"
    class="horizon-section w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row bg-white px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
  >
    <!-- Contenu textuel -->
    <div
      class="horizon-text w-full lg:w-1/2 order-1 lg:order-2 flex flex-col justify-center lg:pl-12 lg:pr-8"
    >
      <h2
        class="text-[#0a1a62] font-['Be_Vietnam_Pro'] font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[1.3] mb-5 lg:mb-[20px]"
      >
        À propos de la formation
      </h2>

      <ul
        class="list-disc pl-6 lg:pl-[30px] text-black font-['Be_Vietnam_Pro'] font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.5] space-y-3 lg:space-y-4 lg:max-w-[480px]"
      >
        <li>
          <strong>Parcours Cisco NetAcad :</strong> CCNA, réseaux informatiques et cybersécurité, avec un programme aligné sur les certifications professionnelles.
        </li>
        <li>
          <strong>Théorie et pratique :</strong> labs, simulations et projets concrets pour une montée en compétence opérationnelle.
        </li>
        <li>
          <strong>Certification reconnue :</strong> préparation aux certifications Cisco, reconnues sur le marché de l'emploi.
        </li>
        <li>
          <strong>Encadrement expert :</strong> formateurs certifiés et expérimentés, orientés terrain et résultats.
        </li>
      </ul>
    </div>

    <!-- Image -->
    <div class="horizon-image w-full lg:w-1/2 order-2 lg:order-1 overflow-hidden mt-6 lg:mt-0">
      <img
        :src="aboutImage"
        alt="Formation Réseaux & Cybersécurité - DELCOM GROUP"
        class="w-full h-[280px] sm:h-[360px] lg:h-[500px] object-cover lg:rounded-br-[150px]"
      />
    </div>
  </section>
</template>

<script>
import aboutImage from '@/assets/images/A-Propos/62ca323dc4b9fdc6e0ea1cd16eb2e2b52186d381.webp'

export default {
  name: "FormationReseauxAbout",
  data() {
    return { aboutImage }
  },
  mounted() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(this.$refs.section);
  }
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&display=swap");

/* État initial */
.horizon-text {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

.horizon-image {
  opacity: 0;
  transform: translateX(-60px);
  transition: opacity 0.9s ease-out, transform 0.9s ease-out;
}

/* Visible */
.horizon-section.is-visible .horizon-text,
.horizon-section.is-visible .horizon-image {
  opacity: 1;
  transform: translate(0);
}

/* Mobile : tout depuis le bas */
@media (max-width: 1023px) {
  .horizon-image {
    transform: translateY(40px);
  }
}

/* Bonus stagger */
.horizon-text h1 {
  transition-delay: 0.1s;
}
.horizon-text ul {
  transition-delay: 0.25s;
}
</style>
