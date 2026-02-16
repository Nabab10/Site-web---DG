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
  'h-auto flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-[30px]',
  'pt-6 sm:pt-7 md:pt-8 lg:pt-[52px] pb-12 lg:pb-[80px]',
  'px-4 sm:px-6 md:px-10 lg:px-[180px]',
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

      <select
  v-model="form.pays"
  class="w-full sm:w-[90%] md:w-[95%] lg:w-[1018px] h-[45px] sm:h-[50px] md:h-[55px] lg:h-[58px]
         px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
         border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
         bg-white text-[14px] sm:text-[15px] md:text-[18px] lg:text-[24px] leading-[100%] text-left text-[#696868]"
  required
>
  <option value="" disabled>Sélectionnez votre pays</option>

  <option>Afghanistan</option>
  <option>Afrique du Sud</option>
  <option>Albanie</option>
  <option>Algérie</option>
  <option>Allemagne</option>
  <option>Andorre</option>
  <option>Angola</option>
  <option>Antigua-et-Barbuda</option>
  <option>Arabie saoudite</option>
  <option>Argentine</option>
  <option>Arménie</option>
  <option>Australie</option>
  <option>Autriche</option>
  <option>Azerbaïdjan</option>

  <option>Bahamas</option>
  <option>Bahreïn</option>
  <option>Bangladesh</option>
  <option>Barbade</option>
  <option>Belgique</option>
  <option>Belize</option>
  <option>Bénin</option>
  <option>Bhoutan</option>
  <option>Biélorussie</option>
  <option>Birmanie (Myanmar)</option>
  <option>Bolivie</option>
  <option>Bosnie-Herzégovine</option>
  <option>Botswana</option>
  <option>Brésil</option>
  <option>Brunei</option>
  <option>Bulgarie</option>
  <option>Burkina Faso</option>
  <option>Burundi</option>

  <option>Cap-Vert</option>
  <option>Cambodge</option>
  <option>Cameroun</option>
  <option>Canada</option>
  <option>République centrafricaine</option>
  <option>Chili</option>
  <option>Chine</option>
  <option>Chypre</option>
  <option>Colombie</option>
  <option>Comores</option>
  <option>République du Congo</option>
  <option>République démocratique du Congo</option>
  <option>Corée du Nord</option>
  <option>Corée du Sud</option>
  <option>Costa Rica</option>
  <option>Côte d'Ivoire</option>
  <option>Croatie</option>
  <option>Cuba</option>

  <option>Danemark</option>
  <option>Djibouti</option>
  <option>Dominique</option>

  <option>Égypte</option>
  <option>Émirats arabes unis</option>
  <option>Équateur</option>
  <option>Érythrée</option>
  <option>Espagne</option>
  <option>Eswatini</option>
  <option>Estonie</option>
  <option>États-Unis</option>
  <option>Éthiopie</option>

  <option>Fidji</option>
  <option>Finlande</option>
  <option>France</option>

  <option>Gabon</option>
  <option>Gambie</option>
  <option>Géorgie</option>
  <option>Ghana</option>
  <option>Grèce</option>
  <option>Grenade</option>
  <option>Guatemala</option>
  <option>Guinée</option>
  <option>Guinée-Bissau</option>
  <option>Guinée équatoriale</option>
  <option>Guyana</option>

  <option>Haïti</option>
  <option>Honduras</option>
  <option>Hongrie</option>

  <option>Îles Marshall</option>
  <option>Îles Salomon</option>
  <option>Inde</option>
  <option>Indonésie</option>
  <option>Irak</option>
  <option>Iran</option>
  <option>Irlande</option>
  <option>Islande</option>
  <option>Israël</option>
  <option>Italie</option>

  <option>Jamaïque</option>
  <option>Japon</option>
  <option>Jordanie</option>

  <option>Kazakhstan</option>
  <option>Kenya</option>
  <option>Kirghizistan</option>
  <option>Kiribati</option>
  <option>Koweït</option>

  <option>Laos</option>
  <option>Lesotho</option>
  <option>Lettonie</option>
  <option>Liban</option>
  <option>Libéria</option>
  <option>Libye</option>
  <option>Liechtenstein</option>
  <option>Lituanie</option>
  <option>Luxembourg</option>

  <option>Macédoine du Nord</option>
  <option>Madagascar</option>
  <option>Malaisie</option>
  <option>Malawi</option>
  <option>Maldives</option>
  <option>Mali</option>
  <option>Malte</option>
  <option>Maroc</option>
  <option>Maurice</option>
  <option>Mauritanie</option>
  <option>Mexique</option>
  <option>Micronésie</option>
  <option>Moldavie</option>
  <option>Monaco</option>
  <option>Mongolie</option>
  <option>Monténégro</option>
  <option>Mozambique</option>

  <option>Namibie</option>
  <option>Nauru</option>
  <option>Népal</option>
  <option>Nicaragua</option>
  <option>Niger</option>
  <option>Nigeria</option>
  <option>Norvège</option>
  <option>Nouvelle-Zélande</option>

  <option>Oman</option>
  <option>Ouganda</option>
  <option>Ouzbékistan</option>

  <option>Pakistan</option>
  <option>Palaos</option>
  <option>Palestine</option>
  <option>Panama</option>
  <option>Papouasie-Nouvelle-Guinée</option>
  <option>Paraguay</option>
  <option>Pays-Bas</option>
  <option>Pérou</option>
  <option>Philippines</option>
  <option>Pologne</option>
  <option>Portugal</option>

  <option>Qatar</option>

  <option>République dominicaine</option>
  <option>République tchèque</option>
  <option>Roumanie</option>
  <option>Royaume-Uni</option>
  <option>Russie</option>
  <option>Rwanda</option>

  <option>Sainte-Lucie</option>
  <option>Saint-Kitts-et-Nevis</option>
  <option>Saint-Marin</option>
  <option>Saint-Vincent-et-les-Grenadines</option>
  <option>Salvador</option>
  <option>Samoa</option>
  <option>Sao Tomé-et-Principe</option>
  <option>Sénégal</option>
  <option>Serbie</option>
  <option>Seychelles</option>
  <option>Sierra Leone</option>
  <option>Singapour</option>
  <option>Slovaquie</option>
  <option>Slovénie</option>
  <option>Somalie</option>
  <option>Soudan</option>
  <option>Soudan du Sud</option>
  <option>Sri Lanka</option>
  <option>Suède</option>
  <option>Suisse</option>
  <option>Suriname</option>
  <option>Syrie</option>

  <option>Tadjikistan</option>
  <option>Tanzanie</option>
  <option>Tchad</option>
  <option>Thaïlande</option>
  <option>Timor oriental</option>
  <option>Togo</option>
  <option>Tonga</option>
  <option>Trinité-et-Tobago</option>
  <option>Tunisie</option>
  <option>Turkménistan</option>
  <option>Turquie</option>

  <option>Ukraine</option>
  <option>Uruguay</option>

  <option>Vanuatu</option>
  <option>Vatican</option>
  <option>Venezuela</option>
  <option>Vietnam</option>

  <option>Yémen</option>

  <option>Zambie</option>
  <option>Zimbabwe</option>
  <option>Autre</option>
</select>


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
  class="w-full lg:w-[1018px]
         min-h-[180px] lg:min-h-[220px]
         px-4 md:px-6 lg:px-[55px] py-3
         border border-[#B4B4B5] rounded-[5px]
         focus:outline-none focus:ring-2 focus:ring-blue-400
         resize-y
         placeholder:text-[14px] sm:placeholder:text-[15px] md:placeholder:text-[18px] lg:placeholder:text-[24px]
         placeholder:text-[#696868]"
  required
></textarea>


      <select
        v-model="form.engager"
        class="w-full sm:w-[90%] md:w-[95%] lg:w-[1018px] h-[45px] sm:h-[50px] md:h-[55px] lg:h-[58px]
               px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
               border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
               bg-white text-[14px] sm:text-[15px] md:text-[18px] lg:text-[24px] leading-[100%] text-left text-[#696868]"
        required
      >
        <option value="" disabled>Êtes-vous prêt à vous engager serieusement ?</option>
        <option>Oui</option>
        <option>Non</option>
      </select>
      <select
        v-model="form.niveau"
        class="w-full sm:w-[90%] md:w-[95%] lg:w-[1018px] h-[45px] sm:h-[50px] md:h-[55px] lg:h-[58px]
               px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
               border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
               bg-white text-[14px] sm:text-[15px] md:text-[18px] lg:text-[24px] leading-[100%] text-left text-[#696868]"
        required
      >
        <option value="" disabled>Comment avez-vous connu cette opportunité ?</option>
        <option>Delcom Group</option>
        <option>Linkedln</option>
        <option>Facebook</option>
        <option>Instagram</option>
        <option>Ami</option>
      </select>

      <select
        v-model="form.pages"
        class="w-full sm:w-[90%] md:w-[95%] lg:w-[1018px] h-[45px] sm:h-[50px] md:h-[55px] lg:h-[58px]
               px-3 sm:px-4 md:px-5 lg:px-[55px] py-1.5 sm:py-2 md:py-2.5 lg:py-[14px]
               border border-[#B4B4B5] rounded-[5px] focus:outline-none focus:ring-2 focus:ring-blue-400
               bg-white text-[14px] sm:text-[15px] md:text-[18px] lg:text-[24px] leading-[100%] text-left text-[#696868]"
        required
      >
  <option value="" disabled>Êtes-vous abonné aux pages de Delcom Group ?</option>
  <option>Oui</option>
  <option>Non</option>
</select>
<!-- Réseaux sociaux (affiché si Oui) -->
<div
  v-if="form.pages === 'Oui'"
  class="w-full sm:w-[90%] md:w-[95%] lg:w-[1018px]
          rounded-[5px]
         p-4 space-y-4 transition-all duration-300"
>
  <p class="text-[16px] md:text-[18px] lg:text-[20px] font-semibold text-[#696868]">
    Sur quel(s) réseau(x) social(aux) ?
  </p>

  <div class="flex flex-col gap-3">

    <label class="flex items-center gap-3 cursor-pointer">
      <input type="checkbox" value="Facebook" v-model="form.reseaux" class="w-4 h-4" />
      <span>Facebook</span>
    </label>

    <label class="flex items-center gap-3 cursor-pointer">
      <input type="checkbox" value="LinkedIn" v-model="form.reseaux" class="w-4 h-4" />
      <span>LinkedIn</span>
    </label>

    <label class="flex items-center gap-3 cursor-pointer">
      <input type="checkbox" value="Instagram" v-model="form.reseaux" class="w-4 h-4" />
      <span>Instagram</span>
    </label>

  </div>
</div>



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
        pays: "",
        formation: "",
        niveau: "",
        motivation: "",
        engager: "",
        connu: "",
        pages: "",
        reseaux: []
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
