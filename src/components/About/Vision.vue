<template>
  <section class="vision">
    <div class="vision__overlay">
      <h2 class="vision__title">Vision 2026–2030</h2>
      <p class="vision__subtitle">
        Construire Une Autorité Reconnue Sur RNI/CEM, QoS, IoT Et
        Formations, Au Bénin Et Dans La Sous-Région
      </p>
    </div>
  </section>
</template>

<script>
export default {
  name: "Vision",
};
</script>

<style scoped>
.vision {
  width: 1440px;
  height: 356px;
  padding: 80px 179px;
  background: url("/src/assets/images/b214b5b64726a34df1f9374b644b3b89c8ee5697.jpg") center/cover no-repeat;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 1;
}

/* Overlay bleu #030C5B */
.vision::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #030C5B;
  opacity: 0.80; /* ajuste l'intensité ici */
  z-index: 1;
}

.vision__overlay {
  position: relative;
  z-index: 2;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 25px;
  width: 100%;
}

.vision__title {
  color: #F2DA46;

  font-family: Be Vietnam Pro;
font-weight: 900;
font-style: Black;
font-size: 40px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
text-align: center;
text-transform: capitalize;

}

.vision__subtitle {
  color: #FFFFFF;
  line-height: 1.28;
  margin: 0;

  font-family: Be Vietnam Pro;
font-weight: 600;
font-style: SemiBold;
font-size: 36px;
leading-trim: NONE;
letter-spacing: 0%;
text-align: center;
text-transform: capitalize;

}
</style>
