<template>
  <section class="organisation">
    <div class="title-main">Notre Organisation</div>

    <h2 class="section-title">Direction</h2>

    <div class="direction">
      <!-- Première carte Direction -->
      <div class="card">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="Direction" />
        <div class="card-footer">
          <div class="name">M. John TUDO</div>
          <div class="separator"></div>
          <div class="role">DG</div>
        </div>
      </div>

      <!-- Deuxième carte Direction -->
      <div class="card">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="Direction" />
        <div class="card-footer">
          <div class="name">M. John TUDO</div>
          <div class="separator"></div>
          <div class="role">DAF</div>
        </div>
      </div>
    </div>

    <hr />

    <h2 class="section-title">Direction Opérationnelle</h2>

    <div class="operations">
      <!-- Carte DMC -->
      <div class="card">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="DMC" />
        <div class="card-footer">
          <div class="name">M. John TUDO</div>
          <div class="separator"></div>
          <div class="role">DMC</div>
        </div>
      </div>

      <!-- Carte DT -->
      <div class="card">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="DT" />
        <div class="card-footer">
          <div class="name">M. John TUDO</div>
          <div class="separator"></div>
          <div class="role">DT</div>
        </div>
      </div>

      <!-- Carte DFR -->
      <div class="card">
        <img src="/src/assets/images/4031b7b115fcae2a7df880f7aacb6ab45822c803.png" alt="DFR" />
        <div class="card-footer">
          <div class="name">M. John TUDO</div>
          <div class="separator"></div>
          <div class="role">DFR</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
.organisation {
  width: 1440px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 64px 130px;
  text-align: center;
  box-sizing: border-box;
}

.title-main {
  width: 376px;
  height: 61px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 27px;
  background: linear-gradient(90deg, #F40522 0%, #B90423 100%);
  border-radius: 6px;
  color: #fff;
  font-weight: 700;
  font-size: 32px;
  line-height: 120%;
}

.section-title {
  width: 1180px;
  font-weight: 700;
  font-size: 32px;
  text-align: center;
  color: #0748b9;
  position: relative;
}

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

/* Direction */
.direction {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 31px;
}

.direction .card:nth-child(1) { width: 378px; height: 468px; border-radius: 4px; }
.direction .card:nth-child(2) { width: 350px; height: 407.46px; border-radius: 4px; }

.direction .card img {
  width: 100%;
  height: calc(100% - 117px);
  object-fit: cover;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
}

.direction .card-footer {
  width: 100%;
  height: 117px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  padding: 14px 40px;
  background: linear-gradient(180deg, #1e40af, #1e3a8a);
  border-radius: 0 0 4px 4px;
  align-items: center;
}

.direction .card-footer .name {
  width: 298px; height: 29px; font-family: Montserrat, sans-serif;
  font-weight: 600; font-size: 24px; line-height: 122%;
  text-align: center; margin: 0 auto; color: #fff;
}

.direction .card-footer .separator {
  width: 270px; height: 1px; background: #fff; border: 0.5px solid #fff; margin: 0 auto;
}

.direction .card-footer .role {
  width: 298px; font-family: Montserrat, sans-serif; font-weight: 700; font-size: 32px;
  line-height: 122%; text-align: center; margin: 0 auto; color: #FFB700;
}

/* Direction Opérationnelle */
.operations {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 31px;
  width: 976px;
}

.operations .card {
  width: 298px; height: 457.46px; border-radius: 4px;
  display: flex; flex-direction: column; overflow: hidden; opacity: 1;
}

.operations .card img {
  width: 100%; height: calc(100% - 117px); object-fit: cover;
  border-top-left-radius: 4px; border-top-right-radius: 4px;
}

.operations .card-footer {
  width: 100%; height: 166px; display: flex; flex-direction: column;
  justify-content: center; gap: 10px; padding: 14px 0;
  background: linear-gradient(180deg, #1e40af, #1e3a8a); border-radius: 0 0 4px 4px;
  align-items: center;
}

.operations .card-footer .name {
  width: 219px; height: 29px; font-family: Montserrat, sans-serif;
  font-weight: 600; font-style: SemiBold; font-size: 24px; line-height: 122%;
  text-align: center; margin: 0 auto; color: #fff;
}

.operations .card-footer .separator {
  width: 219px; height: 1px; background: #fff; border: 0.5px solid #fff; margin: 0 auto;
}

.operations .card-footer .role {
  width: 81px; height: 39px; font-family: Montserrat, sans-serif;
  font-weight: 700; font-style: Bold; font-size: 32px; line-height: 122%;
  text-align: center; margin: 0 auto; color: #FFB700;
}

/* Séparateur global */
hr { width: 1180px; height: 1px; background: #0C59C1; border: none; margin: 10px auto; }
</style>
