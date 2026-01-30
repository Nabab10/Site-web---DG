<template>
  <section 
    ref="sectionRef"
    class="flex flex-col items-center gap-5 sm:gap-6 lg:gap-[20px] px-4 sm:px-8 lg:px-[130px] py-8 sm:py-12 lg:py-16 text-center box-border opacity-0 translate-y-8 transition-all duration-700 ease-out"
    :class="{ 'animate-fade-in-up': isVisible }"
  >
    <div class="title-main w-full max-w-[376px] h-auto sm:h-[61px] flex items-center justify-center px-4 sm:px-6 lg:px-[27px] py-4 lg:py-4 bg-gradient-to-r from-[#F40522] to-[#B90423] rounded-md text-white font-bold text-[24px] sm:text-[28px] lg:text-[32px] leading-[120%]">
      Notre Organisation
    </div>

    <h2 class="section-title w-full max-w-[1180px] font-bold text-[24px] sm:text-[28px] lg:text-[32px] text-center text-[#0748b9] relative">
      Direction
    </h2>

    <div class="direction flex flex-col items-center gap-6 sm:gap-8 lg:gap-[31px] w-full">
      <!-- Première carte Direction -->
      <div class="card w-full max-w-[378px] h-auto sm:h-[468px] rounded overflow-hidden flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="Direction" class="w-full h-[250px] sm:h-[calc(100%-117px)] object-cover" />
        <div class="card-footer w-full h-[117px] flex flex-col justify-center gap-2.5 px-4 sm:px-10 py-3.5 bg-gradient-to-b from-[#1e40af] to-[#1e3a8a] rounded-b items-center">
          <div class="name w-full max-w-[298px] h-auto font-['Montserrat'] font-semibold text-[20px] sm:text-[22px] lg:text-[24px] leading-[122%] text-center text-white">
            M. John TUDO
          </div>
          <div class="separator w-full max-w-[270px] h-[1px] bg-white border border-white mx-auto"></div>
          <div class="role w-full max-w-[298px] font-['Montserrat'] font-bold text-[28px] sm:text-[30px] lg:text-[32px] leading-[122%] text-center text-[#FFB700]">
            DG
          </div>
        </div>
      </div>

      <!-- Deuxième carte Direction -->
      <div class="card w-full max-w-[350px] h-auto sm:h-[407px] rounded overflow-hidden flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="Direction" class="w-full h-[220px] sm:h-[calc(100%-117px)] object-cover" />
        <div class="card-footer w-full h-[117px] flex flex-col justify-center gap-2.5 px-4 sm:px-10 py-3.5 bg-gradient-to-b from-[#1e40af] to-[#1e3a8a] rounded-b items-center">
          <div class="name w-full max-w-[298px] h-auto font-['Montserrat'] font-semibold text-[20px] sm:text-[22px] lg:text-[24px] leading-[122%] text-center text-white">
            M. John TUDO
          </div>
          <div class="separator w-full max-w-[270px] h-[1px] bg-white border border-white mx-auto"></div>
          <div class="role w-full max-w-[298px] font-['Montserrat'] font-bold text-[28px] sm:text-[30px] lg:text-[32px] leading-[122%] text-center text-[#FFB700]">
            DAF
          </div>
        </div>
      </div>
    </div>

    <hr class="w-full max-w-[1180px] h-[1px] bg-[#0C59C1] border-none my-4 sm:my-6 lg:my-[10px]" />

    <h2 class="section-title w-full max-w-[1180px] font-bold text-[24px] sm:text-[28px] lg:text-[32px] text-center text-[#0748b9] relative">
      Direction Opérationnelle
    </h2>

    <div class="operations flex justify-center flex-wrap gap-6 sm:gap-8 lg:gap-[31px] w-full max-w-[976px]">
      <!-- Carte DMC -->
      <div class="card w-full max-w-[298px] h-auto sm:h-[457px] rounded overflow-hidden flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="DMC" class="w-full h-[250px] sm:h-[calc(100%-166px)] object-cover" />
        <div class="card-footer w-full h-[166px] flex flex-col justify-center gap-2.5 px-4 py-3.5 bg-gradient-to-b from-[#1e40af] to-[#1e3a8a] rounded-b items-center">
          <div class="name w-full max-w-[219px] h-auto font-['Montserrat'] font-semibold text-[20px] sm:text-[22px] lg:text-[24px] leading-[122%] text-center text-white">
            M. John TUDO
          </div>
          <div class="separator w-full max-w-[219px] h-[1px] bg-white border border-white mx-auto"></div>
          <div class="role w-full max-w-[81px] h-auto font-['Montserrat'] font-bold text-[28px] sm:text-[30px] lg:text-[32px] leading-[122%] text-center text-[#FFB700]">
            DMC
          </div>
        </div>
      </div>

      <!-- Carte DT -->
      <div class="card w-full max-w-[298px] h-auto sm:h-[457px] rounded overflow-hidden flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="DT" class="w-full h-[250px] sm:h-[calc(100%-166px)] object-cover" />
        <div class="card-footer w-full h-[166px] flex flex-col justify-center gap-2.5 px-4 py-3.5 bg-gradient-to-b from-[#1e40af] to-[#1e3a8a] rounded-b items-center">
          <div class="name w-full max-w-[219px] h-auto font-['Montserrat'] font-semibold text-[20px] sm:text-[22px] lg:text-[24px] leading-[122%] text-center text-white">
            M. John TUDO
          </div>
          <div class="separator w-full max-w-[219px] h-[1px] bg-white border border-white mx-auto"></div>
          <div class="role w-full max-w-[81px] h-auto font-['Montserrat'] font-bold text-[28px] sm:text-[30px] lg:text-[32px] leading-[122%] text-center text-[#FFB700]">
            DT
          </div>
        </div>
      </div>

      <!-- Carte DFR -->
      <div class="card w-full max-w-[298px] h-auto sm:h-[457px] rounded overflow-hidden flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="DFR" class="w-full h-[250px] sm:h-[calc(100%-166px)] object-cover" />
        <div class="card-footer w-full h-[166px] flex flex-col justify-center gap-2.5 px-4 py-3.5 bg-gradient-to-b from-[#1e40af] to-[#1e3a8a] rounded-b items-center">
          <div class="name w-full max-w-[219px] h-auto font-['Montserrat'] font-semibold text-[20px] sm:text-[22px] lg:text-[24px] leading-[122%] text-center text-white">
            M. John TUDO
          </div>
          <div class="separator w-full max-w-[219px] h-[1px] bg-white border border-white mx-auto"></div>
          <div class="role w-full max-w-[81px] h-auto font-['Montserrat'] font-bold text-[28px] sm:text-[30px] lg:text-[32px] leading-[122%] text-center text-[#FFB700]">
            DFR
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const sectionRef = ref(null);
const isVisible = ref(false);

const handleScroll = () => {
  if (!sectionRef.value) return;
  
  const rect = sectionRef.value.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  
  if (rect.top < windowHeight * 0.8 && rect.bottom > 0) {
    isVisible.value = true;
  }
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  handleScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.section-title::after {
  content: "";
  display: block;
  width: 130px;
  height: 6px;
  margin: 8px auto 0;
  background: #FFB700;
  border-radius: 12px;
  transition: width 0.35s ease;
}

.section-title:hover::after {
  width: 320px;
}

.animate-fade-in-up {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
</style>
