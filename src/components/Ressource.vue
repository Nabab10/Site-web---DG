<template>
  <section class="w-full  pb-[50px] lg:pb-12 px-4 lg:px-0">
    <div class="flex flex-col gap-5">
      <h2 class="w-[286px] h-[46px] font-['Be_Vietnam_Pro'] font-bold text-[36px] leading-[130px] text-[#030C5B] mb-[50px] mx-auto lg:mx-0">
        Notre blog
      </h2>

      <!-- VIEWPORT -->
      <div class="w-full overflow-hidden">
        <!-- TRACK -->
        <div 
          class="cards-track flex gap-[25px] md:gap-[15px] transition-transform duration-300 ease-out will-change-transform"
          ref="cardsTrack"
        >
          <div
            class="card min-w-[280px] md:min-w-[300px] lg:min-w-[357px]  rounded-2xl overflow-hidden flex-shrink-0"
            v-for="(item, index) in resources"
            :key="index"
          >
            <img :src="item.image" alt="blog" class="w-full h-[260px] object-cover" />

            <div class="w-full lg:w-[357px] flex flex-col gap-4 ml-[10px] px-[15px] py-[10px] pb-5">
              <p class="mt-[5px] text-sm text-gray-500 font-['Poppins']">
                {{ item.date }}
              </p>
              <h3 class="font-['Poppins'] font-medium text-lg md:text-[22px] leading-[100%] text-[#262626]">
                {{ item.title }}
              </h3>
              <p class="font-['Poppins'] text-sm md:text-base leading-[1.5] text-[#696868]">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- NAVIGATION -->
      <div class="w-[170px] h-[50px] flex gap-[30px] mx-auto mt-5">
        <button 
          class="w-[70px] h-[50px] px-[22px] py-[18px] border-none cursor-pointer flex items-center justify-center bg-[#F2DA46] transition-transform duration-300 ease-out hover:scale-105"
          @click="scrollPrev"
        >
          <img src="/src/assets/images/Vector.png" class="w-[26.08px] h-[14.72px] rotate-180" />
        </button>

        <button 
          class="w-[70px] h-[50px] px-[22px] py-[18px] border-none cursor-pointer flex items-center justify-center bg-[#030C5B] transition-transform duration-300 ease-out hover:scale-105"
          @click="scrollNext"
        >
          <img src="/src/assets/images/Vector.png" class="w-[26.08px] h-[14.72px]" />
        </button>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Ressource",
  data() {
    return {
      currentIndex: 0,
      cardWidth: 382, // 357px card + 25px gap
      visibleCards: 3,
      resources: [
        {
          image: "/src/assets/images/5bc9a83db92d8e5f3fbe6a50d31641056b3a006e.jpg",
          date: "04 June 202x",
          title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        },
        {
          image: "/src/assets/images/9d4491c33414bcb6957c00f5a6537ada56d757d3.jpg",
          date: "04 June 202x",
          title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        },
        {
          image: "/src/assets/images/9b73655be0baadb454ee10d37c1ffafe38d6e50f.jpg",
          date: "04 June 202x",
          title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        },
        {
          image: "/src/assets/images/c3dfb46e11be2d9ef77f4819accd9cece4bd390d.jpg",
          date: "04 June 202x",
          title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        },
        {
          image: "/src/assets/images/5bc9a83db92d8e5f3fbe6a50d31641056b3a006e.jpg",
          date: "04 June 202x",
          title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        }
      ]
    };
  },
  methods: {
    scrollNext() {
      const track = this.$refs.cardsTrack;
      if (!track) return;
      
      const maxIndex = track.children.length - this.visibleCards;

      if (this.currentIndex < maxIndex) {
        this.currentIndex++;
        this.updateSlider();
      }
    },
    scrollPrev() {
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.updateSlider();
      }
    },
    updateSlider() {
      const track = this.$refs.cardsTrack;
      if (!track) return;
      
      track.style.transform = `translateX(-${this.currentIndex * this.cardWidth}px)`;
    },
    handleResize() {
      if (window.innerWidth < 768) {
        this.visibleCards = 1;
        this.cardWidth = 280 + 15; // min-width + gap
      } else if (window.innerWidth < 1024) {
        this.visibleCards = 2;
        this.cardWidth = 300 + 15; // min-width + gap
      } else {
        this.visibleCards = 3;
        this.cardWidth = 357 + 25; // min-width + gap
      }
      
      // Reset to first card if current index is too high
      const track = this.$refs.cardsTrack;
      if (track && this.currentIndex > track.children.length - this.visibleCards) {
        this.currentIndex = Math.max(0, track.children.length - this.visibleCards);
        this.updateSlider();
      }
    }
  },
  mounted() {
    window.addEventListener("resize", this.handleResize);
    this.handleResize();
    this.updateSlider();
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.handleResize);
  }
};
</script>

<style scoped>
.cards-track {
  transform: translateX(0);
}
</style>
