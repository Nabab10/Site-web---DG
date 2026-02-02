<template>
  <div ref="sectionRef" class="bg-white p-4 sm:p-5 md:p-6 lg:p-8">
    <!-- TITRE -->
    <h2
      :class="[
        'relative mx-auto h-[100px] sm:h-[120px] md:h-[140px] lg:h-[168px]',
        'pt-8 sm:pt-10 md:pt-12 lg:pt-[60px] pb-8 sm:pb-10 md:pb-12 lg:pb-[60px] text-center',
        'font-montserrat font-bold text-[20px] sm:text-[22px] md:text-[26px] lg:text-[32px] leading-none',
        'bg-gradient-to-r from-[#0C59C1] to-[#1C448A] bg-clip-text text-transparent',
        'after:content-[\'\'] after:absolute after:left-1/2 after:-translate-x-1/2',
        'after:bottom-[30px] sm:after:bottom-[35px] md:after:bottom-[40px] lg:after:bottom-[60px]',
        'after:h-[3px] sm:after:h-[4px] md:after:h-[5px] lg:after:h-[6px]',
        'after:w-[80px] sm:after:w-[100px] md:after:w-[120px] lg:after:w-[150px] after:bg-[#FFB700] after:transition-all after:duration-300',
        'hover:after:w-[160px] sm:hover:after:w-[180px] md:hover:after:w-[200px] lg:hover:after:w-[300px]',
        'transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-16'
      ]"
    >
      Formulaire d'inscription
    </h2>

    <!-- FORMULAIRE -->
    <form
      @submit.prevent="handleSubmit"
      :class="[
        'mx-auto w-full max-w-[95%] sm:max-w-[90%] md:max-w-[85%] lg:max-w-[1440px]',
        'h-auto md:h-[650px] lg:h-[712px] flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-[30px]',
        'pt-6 sm:pt-7 md:pt-8 lg:pt-[52px] pb-6 sm:pb-7 md:pb-8 lg:pb-[52px] px-4 sm:px-6 md:px-10 lg:px-[180px]',
        'transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'
      ]"
    >
      <!-- Nom et Prénoms -->
      <div class="mx-auto w-full max-w-[95%] sm:max-w-[90%] md:max-w-[85%] lg:max-w-[1080px] flex flex-col sm:flex-row gap-4 sm:gap-5 md:gap-[34px]">
        <input
          v-model="form.nom"
          type="text"
          placeholder="Nom"
          class="w-full sm:w-[48%] md:w-[50%] lg:w-[523px] h-[45px] sm:h-[50px] md:h-[55px] lg:h-[58px]
                 px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
                 border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
                 placeholder:text-[14px] sm:placeholder:text-[15px] md:placeholder:text-[18px] lg:placeholder:text-[24px]
                 placeholder:leading-[100%] placeholder:text-left placeholder:text-[#696868]"
          required
        />

        <input
          v-model="form.prenoms"
          type="text"
          placeholder="Prénoms"
          class="w-full sm:w-[48%] md:w-[50%] lg:w-[523px] h-[45px] sm:h-[50px] md:h-[55px] lg:h-[58px]
                 px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
                 border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
                 placeholder:text-[14px] sm:placeholder:text-[15px] md:placeholder:text-[18px] lg:placeholder:text-[24px]
                 placeholder:leading-[100%] placeholder:text-left placeholder:text-[#696868]"
          required
        />
      </div>

      <!-- Email -->
      <input
        v-model="form.email"
        type="email"
        placeholder="Adresse Email"
        class="w-full sm:w-[90%] md:w-[95%] lg:w-[1018px] h-[45px] sm:h-[50px] md:h-[55px] lg:h-[58px]
               px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
               border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
               placeholder:text-[14px] sm:placeholder:text-[15px] md:placeholder:text-[18px] lg:placeholder:text-[24px]
               placeholder:leading-[100%] placeholder:text-left placeholder:text-[#696868]"
        required
      />

      <!-- Formation -->
      <select
        v-model="form.formation"
        class="w-full sm:w-[90%] md:w-[95%] lg:w-[1018px] h-[45px] sm:h-[50px] md:h-[55px] lg:h-[58px]
               px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
               border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
               bg-white text-[14px] sm:text-[15px] md:text-[18px] lg:text-[24px] leading-[100%] text-left text-[#696868]"
        required
      >
        <option value="" disabled>Sélectionnez une formation</option>
        <option>Réseaux (Cisco NetAcad) / Networking (Cisco NetAcad)</option>
        <option>Fibre optique / Fiber optics (théorie + pratique)</option>
      </select>

      <!-- Niveau -->
      <select
        v-model="form.niveau"
        class="w-full sm:w-[90%] md:w-[95%] lg:w-[1018px] h-[45px] sm:h-[50px] md:h-[55px] lg:h-[58px]
               px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
               border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
               bg-white text-[14px] sm:text-[15px] md:text-[18px] lg:text-[24px] leading-[100%] text-left text-[#696868]"
        required
      >
        <option value="" disabled>Sélectionnez votre niveau</option>
        <option class="font-bold">BAC</option>
        <option>BAC+2</option>
        <option>BAC+3</option>
        <option>BAC+4</option>
        <option>BAC+5</option>
      </select>

      <!-- Motivation -->
      <textarea
        v-model="form.motivation"
        placeholder="Pourquoi voulez-vous suivre cette formation ?"
        class="w-full sm:w-[90%] md:w-[95%] lg:w-[1018px] h-[120px] sm:h-[140px] md:h-[160px] lg:h-[182px]
               px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
               border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
               resize-none placeholder:text-[14px] sm:placeholder:text-[15px] md:placeholder:text-[18px] lg:placeholder:text-[24px]
               placeholder:leading-[100%] placeholder:text-left placeholder:text-[#696868]"
        required
      ></textarea>

      <!-- Bouton -->
      <button
        type="submit"
        class="self-start w-[120px] sm:w-[140px] md:w-[160px] lg:w-[193px] h-[35px] sm:h-[40px] md:h-[42px] lg:h-[44px]
               gap-2 sm:gap-2.5 md:gap-3 lg:gap-[10px] opacity-1
               px-2 sm:px-2.5 md:px-3 lg:px-[10px] py-1.5 sm:py-2 md:py-2.5 lg:py-[10px]
               border-none rounded-[3px] bg-[#F2DA46]
               text-blue-800 font-bevietnam font-bold text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px]
               tracking-wider hover:bg-yellow-300 transition-all"
      >
        Envoyer
      </button>
    </form>
  </div>
</template>

<script>
export default {
  name: "Formulaire",
  data() {
    return {
      isVisible: false,
      form: {
        nom: "",
        prenoms: "",
        email: "",
        formation: "",
        niveau: "",
        motivation: "",
      },
    };
  },
  mounted() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        this.isVisible = entry.isIntersecting;
      },
      { threshold: 0.25 }
    );

    observer.observe(this.$refs.sectionRef);
  },
  methods: {
    handleSubmit() {
      console.log("Form submitted:", this.form);
      alert("Formulaire envoyé !");
    },
  },
};
</script>
