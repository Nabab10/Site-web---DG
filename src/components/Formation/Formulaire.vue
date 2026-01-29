<template>
  <div class="bg-white p-6">

    <!-- TITRE -->
    <h2
      class="
        relative
        mx-auto
        h-[168px]
        pt-[60px]
        pb-[60px]
        text-center
        font-['Montserrat']
        font-bold
        text-[32px]
        leading-none
        bg-gradient-to-r
        from-[#0C59C1]
        to-[#1C448A]
        bg-clip-text
        text-transparent

        after:content-['']
        after:absolute
        after:left-1/2
        after:-translate-x-1/2
        after:bottom-[60px]
        after:h-[6px]
        after:w-[150px]
        after:bg-[#FFB700]
        after:transition-all
        after:duration-300

        hover:after:w-[300px]
      "
    >
      Formulaire d'inscription
    </h2>

    <!-- FORMULAIRE -->
    <form
      @submit.prevent="handleSubmit"
      class="
        mx-auto
        w-full
        max-w-[1440px]
        h-[712px]
        flex
        flex-col
        gap-[30px]
        pt-[52px]
        pb-[52px]
        pl-[180px]
        pr-[180px]
      "
    >
      <div
        class="
          mx-auto
          w-full
          max-w-[1080px]
          h-[58px]
          flex
          gap-[34px]
        "
      >
        <input
          v-model="form.nom"
          type="text"
          placeholder="Nom"
          class="
            w-[523px]
            h-[58px]
            px-[55px]
            py-[14px]
            border
            border-[#B4B4B5]
            rounded-[5px]
            focus:outline-none
            focus:ring-2
            focus:ring-blue-400
            placeholder-style
          "
          required
        />

        <input
          v-model="form.prenoms"
          type="text"
          placeholder="Prénoms"
          class="
            w-[523px]
            h-[58px]
            px-[55px]
            py-[14px]
            border
            border-[#B4B4B5]
            rounded-[5px]
            focus:outline-none
            focus:ring-2
            focus:ring-blue-400
            placeholder-style
          "
          required
        />
      </div>

      <input
        v-model="form.email"
        type="email"
        placeholder="Adresse Email"
        class="
          w-[1018px]
          h-[58px]
          px-[55px]
          py-[14px]
          border
          border-[#B4B4B5]
          rounded-[5px]
          focus:outline-none
          focus:ring-2
          focus:ring-blue-400
          placeholder-style
        "
        required
      />

      <select
  v-model="form.formation"
  class="
    w-[1018px]
    h-[58px]
    px-[55px]
    py-[14px]
    border
    border-[#B4B4B5]
    rounded-[5px]
    focus:outline-none
    focus:ring-2
    focus:ring-blue-400
    bg-white
    select-style
  "
  required
>
  <option value="" disabled>Sélectionnez une formation</option>
  <option>Réseaux (Cisco NetAcad) / Networking (Cisco NetAcad)</option>
  <option>Fibre optique / Fiber optics (théorie + pratique)</option>
</select>


      <select
  v-model="form.niveau"
  class="
    w-[1018px]
    h-[58px]
    px-[55px]
    py-[14px]
    border
    border-[#B4B4B5]
    rounded-[5px]
    focus:outline-none
    focus:ring-2
    focus:ring-blue-400
    bg-white
    select-style
  "
  required
>
  <option value="" disabled>Sélectionnez votre niveau</option>
  <option class="font-bold">BAC</option>
  <option>BAC+2</option>
  <option>BAC+3</option>
  <option>BAC+4</option>
  <option>BAC+5</option>
</select>


      <textarea
        v-model="form.motivation"
        placeholder="Pourquoi voulez-vous suivre cette formation ?"
        class="
          w-[1018px]
          h-[182px]
          px-[55px]
          py-[14px]
          border
          border-[#B4B4B5]
          rounded-[5px]
          focus:outline-none
          focus:ring-2
          focus:ring-blue-400
          resize-none
          placeholder-style
        "
        required
      ></textarea>

      <button
  type="submit"
  style="
    width: 193px;
    height: 44px;
    gap: 10px;
    opacity: 1;
    padding-top: 5px;
    padding-right: 10px;
    padding-bottom: 10px;
    padding-left: 10px;
    border-radius: 3px;
    background: #F2DA46;
  "
  class="self-start text-blue-800 font-bold rounded-md hover:bg-yellow-300 transition btn-custom"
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
  methods: {
    handleSubmit() {
      console.log("Form submitted:", this.form);
      alert("Formulaire envoyé !");
    },
  },
};
</script>

<style scoped>
.placeholder-style::placeholder {
  
  font-size: 24px;
  line-height: 100%;
  text-align: left;
  color: #696868;
}

.select-style {
  
  
  font-size: 24px;
  line-height: 100%;
  color: #696868;
  text-align: left;
}

.select-style option[disabled] {
  
}

.btn-custom {
  font-family: "Be Vietnam", sans-serif;
  font-weight: 700;
  font-style: normal;
  font-size: 20px;
  line-height: 100%;
  letter-spacing: 5%;
  text-align: center;
  vertical-align: middle;
  color: #030C5B;
}


/* Options non disabled */
.select-style option:not([disabled]) {
  font-family: "Be Vietnam Pro";
  font-weight: 600;
  font-style: normal;
  font-size: 16px;
  line-height: 30px;
  letter-spacing: 0%;
  text-align: center;
  color: #030C5B;
}

/* Hover */
.select-style option:not([disabled]):hover {
  background-color: #FFF3A7;
}




</style>
