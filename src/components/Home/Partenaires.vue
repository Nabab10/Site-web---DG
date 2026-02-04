<template>
  <section class="w-full pt-5 pb-[50px] text-center flex flex-col gap-[47px] px-4 lg:px-0 ">
    <h2 class="w-full lg:h-[51px] font-['Be_Vietnam_Pro'] text-[32px] lg:text-[40px] font-extrabold leading-[100%] text-center text-[#2F0000] mx-auto">
      Ils nous font déjà confiance
    </h2>

    <!-- Logos statiques -->
    <div class="w-full flex flex-wrap items-center justify-center gap-[30px] lg:gap-[60px] ">
      <div
        class="logo w-[140px] lg:w-[190px] h-[100px] lg:h-[132px] flex items-center justify-center transition-transform duration-300 ease-in-out hover:-translate-y-[6px] hover:scale-105"
        v-for="(logo, index) in logos"
        :key="index"
      >
        <img 
          :src="logo.src" 
          :alt="logo.alt" 
          class="max-w-full max-h-full object-contain hover:grayscale transition-all duration-300 ease-in-out"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import mapcom from '@/assets/images/partenaires/mapcom.png'
import mtfp from '@/assets/images/partenaires/MTFP.png'
import isocel from '@/assets/images/partenaires/isocel.png'
import urphoran from '@/assets/images/partenaires/urphoran.png'
import euphorbia from '@/assets/images/partenaires/euphorbia.png'
import uac from '@/assets/images/partenaires/uac.png'
import esa from '@/assets/images/partenaires/ESA.png'
import arcep from '@/assets/images/partenaires/ARCEP-LOGOTYPE-INSTITUTIONEL-scaled-675x339.jpg'
import moov from '@/assets/images/partenaires/moov.png'
import mdn from '@/assets/images/partenaires/mdn.jpg'

const logos = [
  { src: mapcom, alt: 'Mapcom' },
  { src: isocel, alt: 'Isocel' },
  { src: urphoran, alt: 'Urphoran' },
  { src: euphorbia, alt: 'Euphorbia' },
  { src: uac, alt: 'UAC' },
  { src: mtfp, alt: 'MTFP' },
  { src: esa, alt: 'ESA' },
  { src: arcep, alt: 'ARCEP' },
  { src: moov, alt: 'MOOV' },
  { src: mdn, alt: 'MDN' }
]
</script>

<style scoped>
</style>
