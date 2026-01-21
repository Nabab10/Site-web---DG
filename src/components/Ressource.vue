<template>
  <section class="resources">
    <div class="container">
      <h2 class="title">Nos Ressources</h2>

      <!-- VIEWPORT -->
      <div class="cards-wrapper">
        <!-- TRACK -->
        <div class="cards" ref="cardsTrack">
          <div
            class="card"
            v-for="(item, index) in resources"
            :key="index"
          >
            <img :src="item.image" alt="resource" />

            <div class="card-content">
              <p class="date">{{ item.date }}</p>
              <h3 class="card-title">{{ item.title }}</h3>
              <p class="description">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- NAVIGATION -->
      <div class="navigation">
        <button class="btn prev" @click="scrollPrev">
          <img src="/src/assets/images/Vector.png" class="btn-icon" />
        </button>

        <button class="btn next" @click="scrollNext">
          <img src="/src/assets/images/Vector.png" class="btn-icon" />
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
      this.$refs.cardsTrack.style.transform = `translateX(-${this.currentIndex * this.cardWidth}px)`;
    },
    handleResize() {
      if (window.innerWidth < 768) {
        this.visibleCards = 1;
        this.cardWidth = 357 + 25;
      } else if (window.innerWidth < 1440) {
        this.visibleCards = 2;
        this.cardWidth = 357 + 25;
      } else {
        this.visibleCards = 3;
        this.cardWidth = 382;
      }
    }
  },
  mounted() {
    window.addEventListener("resize", this.handleResize);
    this.handleResize();
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
  }
};
</script>

<style scoped>
/* Police personnalisée */
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@700&family=Poppins:wght@400;500&display=swap');

/* === STYLE ORIGINAL POUR PC (1440px) === */
.resources {
  width: 1440px;
  background: #f6f8fc;
  padding: 0 180px 50px;
  margin: 0 auto;
  box-sizing: border-box;
}

.container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* TITLE (inchangé) */
.title {
  width: 286px;
  height: 46px;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 700;
  font-size: 36px;
  line-height: 130px;
  color: #030C5B;
  margin-bottom: 50px;
}

/* SLIDER */
.cards-wrapper {
  width: 1262px;
  overflow: hidden;
}

.cards {
  display: flex;
  gap: 25px;
  transition: transform 300ms ease-out;
  will-change: transform;
}

/* CARD */
.card {
  min-width: 357px;
  background: #F6F7FF;
  border-radius: 16px;
  overflow: hidden;
}

.card img {
  width: 100%;
  height: 260px;
  object-fit: cover;
}

.card-content {
  width: 357px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-left: 10px;
  padding: 10px 15px 20px;
}

.date {
  margin-top: 5px;
  font-size: 14px;
  color: #6b7280;
  font-family: 'Poppins', sans-serif;
}

.card-title {
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 22px;
  line-height: 100%;
  color: #262626;
}

.description {
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: #696868;
}

/* NAVIGATION (inchangée) */
.navigation {
  width: 170px;
  height: 50px;
  display: flex;
  gap: 30px;
  margin: 20px auto 0;
}

.btn {
  width: 70px;
  height: 50px;
  padding: 18px 22px;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 300ms ease-out;
}

.btn-icon {
  width: 26.08px;
  height: 14.72px;
}

.prev {
  background: #F2DA46;
}

.next {
  background: #030C5B;
}

/* === RESPONSIVE POUR MOBILE/TABLETTE (< 1440px) === */
@media (max-width: 1439px) {
  .resources {
    width: 100%;
    padding: 0 20px 30px;
    margin: 0;
  }

  .cards-wrapper {
    width: 100%;
    max-width: 1262px;
  }

  .cards {
    gap: 15px;
  }

  .card {
    min-width: 300px;
  }

  .card-content {
    width: 100%;
    padding: 10px;
  }

  /* Le titre et les boutons de navigation RESTENT IDENTIQUES */
  .title {
    width: 286px;
    margin: 0 auto 50px;
  }

  .navigation {
    width: 170px;
    margin: 20px auto 0;
  }
}

@media (max-width: 767px) {
  .card {
    min-width: 280px;
  }

  .card-title {
    font-size: 18px;
  }

  .description {
    font-size: 14px;
    line-height: 1.4;
  }
}
</style>
