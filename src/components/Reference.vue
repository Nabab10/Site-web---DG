<template>
  <section class="reference-section">
    <div class="background"></div>
    <div class="overlay"></div>

    <div class="content">
      <div class="left">
        <div class="text-block">
          <h2 class="title">
            Découvrez nos<br />
            Références
          </h2>

          <p class="desc">
            Des missions réalisées, des résultats mesurables (36<br />
            références documentées)
          </p>

          <p class="desc">
            Des missions réalisées, des résultats mesurables (36<br />
            références documentées)
          </p>
        </div>
      </div>

      <div class="right">
        <div class="ref-card" v-for="n in 6" :key="n">
          <span class="icon">
            <img src="/src/assets/images/no-missile_17491387 1.png" />
          </span>
          <span class="text">RNI/CEM</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Reference",
};
</script>

<style scoped>
/* Police personnalisée */
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&family=Inter:wght@400&display=swap');

/* === STYLE ORIGINAL POUR PC (1440px) === */
.reference-section {
  width: 1440px;
  height: 582px;
  padding: 43px 180px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.background {
  position: absolute;
  inset: 0;
  background-image: url("/src/assets/images/57232124f1c091b139e0e94a3b656b79e77d7a60.gif");
  background-size: cover;
  background-position: center;
  z-index: 0;
}

.overlay {
  position: absolute;
  inset: 0;
  background: #030C5B;
  opacity: 0.55;
  z-index: 1;
}

.content {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 516.5px 553.5px;
  gap: 10px;
}

.left {
  height: 420px;
  padding-top: 90px;
  padding-bottom: 90px;
  display: flex;
  justify-content: flex-start;
}

.text-block {
  width: 516.5px;
  height: 240px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: #FFFFFF;
}

.title {
  font-family: "Be Vietnam Pro", sans-serif;
  font-weight: 700;
  font-size: 40px;
  line-height: 120%;
  margin: 0;
}

.desc {
  font-family: "Inter", sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 160%;
  margin: 0;
}

.right {
  width: 553.5px;
  height: 496px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  justify-content: center;
}

.ref-card {
  width: 553.5px;
  height: 66px;
  background: #FFFFFF66;
  border-radius: 15px;
  padding: 11px 150px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  opacity: 1;
}

.icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon img {
  width: 44px;
  height: 44px;
  object-fit: cover;
}

.text {
  width: 111px;
  height: 30px;
  font-family: "Be Vietnam Pro", sans-serif;
  font-weight: 700;
  font-size: 24px;
  line-height: 100%;
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ref-card:hover {
  background: #FFFFFF;
}

.ref-card:hover .text {
  color: #030C5B;
}

.ref-card:hover .icon img {
  content: url("/src/assets/images/no-missile_17491387 1 (1).png");
}

/* === RESPONSIVE POUR MOBILE/TABLETTE (< 1440px) === */
@media (max-width: 1439px) {
  .reference-section {
    width: 100%;
    height: auto;
    min-height: 600px;
    padding: 20px;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
  }

  .content {
    display: flex;
    flex-direction: column;
    grid-template-columns: none;
    gap: 30px;
    width: 100%;
    height: auto;
  }

  .left {
    width: 100%;
    height: auto;
    padding: 20px 0;
  }

  .text-block {
    width: 100%;
    height: auto;
    text-align: center;
    align-items: center;
  }

  .title {
    font-size: 32px;
  }

  .desc {
    font-size: 18px;
    text-align: center;
  }

  .right {
    width: 100%;
    height: auto;
    padding: 0 20px;
  }

  .ref-card {
    width: 100%;
    height: 60px;
    padding: 10px;
    justify-content: flex-start;
    gap: 20px;
  }

  .text {
    font-size: 20px;
  }
}
</style>
