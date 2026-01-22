<template>
  <section class="horizon">
    <div class="horizon__left">
      <img
        class="horizon__image"
        src="/src/assets/images/7c67d0aa3754fbf71834e2d3b74bfd898a2cc884.jpg"
        alt="Horizon image"
      />
    </div>

    <div class="horizon__right">
      <h1 class="horizon__title">A l’horizon 2030 :</h1>

      <ul class="horizon__list">
        <li>
          Afficher les agréments ARCEP et MTFP sur le site web de DELCOM GROUP,
          et les pages LinkedIn/Facebook/Instagram pour plus de visibilité.
        </li>
        <li>
          Créer une médiathèque avec Flickr pour DELCOM GROUP
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
export default {
  name: "Horizon",
};
</script>

<style scoped>
.horizon {
  display: flex;
  width: 100%;
}

.horizon__left {
  width: 50%;
  overflow: hidden;
  background: #ffffff;
}

.horizon__image {
  
  object-fit: cover;

  width: 743px;
height: 655px;
angle: 0 deg;
opacity: 1;
border-bottom-right-radius: 150px;

}

.horizon__right {
  width: 50%;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 80px;

}

.horizon__title {
  color: #0a1a62; /* bleu foncé */
  margin-bottom: 20px;
 
font-weight: 700;
font-style: Bold;
font-size: 40px;
leading-trim: NONE;
line-height: 2.3;
letter-spacing: 0%;

}

.horizon__list {
  line-height: 1.4;
  color: #000000;
  list-style: disc;
  padding-left: 30px;

font-weight: 400;
font-style: Regular;
font-size: 24px;
leading-trim: NONE;
letter-spacing: 0%;
width: 450px;
height: 296px;
angle: 0 deg;
opacity: 1;


}
</style>
