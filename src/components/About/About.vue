<template>
  <section class="about">
    <div class="content">
      <h2>QUI SOMMES NOUS ?</h2>

      <p class="text">
        Cabinet d’expertise télécom et centre de formation agréé. Nous accompagnons les institutions, opérateurs et entreprises avec une approche terrain et des livrables exploitables.
      </p>

      <p class="text">
        Depuis 2020, <strong>DELCOM Group</strong> s’active dans le domaine des mesures des rayonnements non ionisants. Plus qu’un prestataire de service, nous nous attachons à tisser une relation de confiance avec nos clients.
      </p>
    </div>

    <div class="image-container">
      <img src="/src/assets/images/62ca323dc4b9fdc6e0ea1cd16eb2e2b52186d381.jpg" alt="Equipe" />
    </div>
  </section>
</template>

<script>
export default {
  name: "About",
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Albert+Sans:wght@500;700&display=swap');

/* Styles par défaut pour PC (ne changent pas) */
.about {
  height: 655px;
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  gap: 50px;
  padding-left: 180px;
  transform: rotate(0deg);
  opacity: 1;
}

.content {
  width: 467px;
  height: 422px;
  transform: rotate(0deg);
  opacity: 1;
  align-self: flex-start;
  margin-top: 120px;
}

h2 {
  font-family: "Albert Sans", sans-serif;
  font-weight: 700;
  font-size: 40px;
  line-height: 1.1;
  letter-spacing: 0.5px;
  margin: 0 0 30px 0;
  color: #0a1b6c;
}

.text {
  font-family: "Albert Sans", sans-serif;
  font-weight: 500;
  font-size: 24px;
  line-height: 1.3;
  letter-spacing: 0.2px;
  color: #111;
  margin-bottom: 35px;
}

.image-container {
  width: 743px;
  height: 655px;
  overflow: hidden;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-bottom-left-radius: 150px;
}

/* Adaptations UNIQUEMENT pour mobile et tablette (<1024px) */
@media (max-width: 1023px) {
  .about {
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: auto;
    gap: 30px;
    padding: 20px;
    margin: 0 auto;
  }

  .content {
    width: 100%;
    max-width: 467px;
    height: auto;
    margin-top: 40px;
    align-self: center;
  }

  h2 {
    font-size: 28px;
    margin-bottom: 20px;
  }

  .text {
    font-size: 18px;
    margin-bottom: 25px;
  }

  .image-container {
    width: 100%;
    max-width: 500px;
    height: 300px;
  }

  .image-container img {
    border-bottom-left-radius: 80px;
  }
}
</style>
