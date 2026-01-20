<template>
  <div class="ressources-section">
    <h2 class="section-title">Nos Ressources</h2>

    <div class="ressources-container">
      <div
        class="ressources-slider"
        :style="{
          transform: `translateX(-${currentIndex * (slideWidth + slideGap)}px)`
        }"
      >
        <div
          class="ressource-card"
          v-for="(ressource, index) in ressources"
          :key="index"
        >
          <img
            :src="ressource.image"
            alt="Ressource Image"
            class="ressource-image"
          />
          <p class="ressource-date">{{ ressource.date }}</p>
          <h4 class="ressource-title">{{ ressource.title1 }}</h4>
          <h4 class="ressource-title">{{ ressource.title2 }}</h4>
          <p class="ressource-text">{{ ressource.text }}</p>
        </div>
      </div>
    </div>

    <div class="navigation-arrows">
      <button @click="prev" class="arrow left-arrow">←</button>
      <button @click="next" class="arrow right-arrow">→</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "RessourceSection",
  data() {
    return {
      currentIndex: 0,
      slideWidth: 390,
      slideGap: 33,
      ressources: [
        {
          image: "src/assets/images/5bc9a83db92d8e5f3fbe6a50d31641056b3a006e.jpg",
          date: "04 June 202x",
          title1: "Lorem ipsum dolor sit amet,",
          title2: "consectetur adipiscing elit, sed",
          text:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
        {
          image: "src/assets/images/9d4491c33414bcb6957c00f5a6537ada56d757d3.jpg",
          date: "04 June 202x",
          title1: "Lorem ipsum dolor sit amet,",
          title2: "consectetur adipiscing elit, sed",
          text:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
        {
          image: "src/assets/images/9b73655be0baadb454ee10d37c1ffafe38d6e50f.jpg",
          date: "04 June 202x",
          title1: "Lorem ipsum dolor sit amet,",
          title2: "consectetur adipiscing elit, sed",
          text:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
      ],
    };
  },
  methods: {
    next() {
      if (this.currentIndex < this.ressources.length - 1) {
        this.currentIndex++;
      }
    },
    prev() {
      if (this.currentIndex > 0) {
        this.currentIndex--;
      }
    },
  },
};
</script>

<style scoped>
.ressources-section {
  width: 1440px;
  padding: 50px 180px;
  background: #f6f7ff;
  opacity: 1;

  display: flex;
  flex-direction: column;
  gap: 20px;

  box-sizing: border-box;
  overflow: hidden;
}

.section-title {
  width: 286px;
  height: 46px;

  font-family: "Be Vietnam Pro", sans-serif;
  font-weight: 700;
  font-size: 36px;
  line-height: 100%;
  letter-spacing: 0;

  color: #030c5b;
  text-align: left;
}

.ressources-container {
  width: 1262px;
  height: 482px;

  display: flex;
  overflow: hidden;

  box-sizing: border-box;
}

.ressources-slider {
  display: flex;
  gap: 33px;
  height: 100%;
  transition: transform 0.5s ease;
}

.ressource-card {
  width: 390px;
  height: 482px;
  opacity: 1;

  display: flex;
  flex-direction: column;
  gap: 33px;

  box-sizing: border-box;
  flex-shrink: 0;
}

.ressource-image {
  width: 390px;
  height: 268px;
  padding: 10px;
  opacity: 1;

  object-fit: cover;
  object-position: center;

  border-radius: 7px;
  box-sizing: border-box;

  display: block;
}


.ressource-date {
  color: #666;
  font-size: 0.9rem;
}

.ressource-title {
  color: #333;
  font-size: 1rem;
  line-height: 1.4;
}

.ressource-text {
  color: #333;
  font-size: 1rem;
  line-height: 1.5;
}

.navigation-arrows {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.arrow {
  background-color: #1e3a8a;
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 4px;
  margin: 0 10px;
  cursor: pointer;
  font-size: 1.2rem;
}

.left-arrow {
  background-color: #fbbf24;
  color: #1e3a8a;
}
</style>
