<template>
  <section class="filiere">
    <div class="filiere-overlay">
      <!-- Colonnes images -->
      <div class="filiere-cards">
        <div class="filiere-card left">
          <span class="vertical">RNI &amp; CEM / EMF &amp; EM Compliance</span>
          <span class="horizontal">RNI &amp; CEM / EMF &amp; EM Compliance</span>
          <a class="btn" href="#">En savoir plus</a>
        </div>

        <div class="filiere-card right">
          <span class="vertical">Fibre optique / Fiber optics</span>
          <span class="horizontal">Fibre optique / Fiber optics</span>
          <a class="btn" href="#">En savoir plus</a>
        </div>
      </div>

      <!-- Contenu texte -->
      <div class="filiere-content">
        <h2>Trouvez la Formation<br />adaptée à votre profil</h2>

        <p class="subtitle">
          Former aujourd’hui, sécuriser demain<br />
          Nous ajustons nos réponses à chaque typologie d’entreprise.
        </p>

        <p class="description">
          Parcours réseaux (Cisco) et fibre optique, orientés terrain,
          avec programmes et TP.
        </p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Filiere",
};
</script>

<style scoped>
/* Police personnalisée */
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700&family=Inter:wght@400;700&display=swap');

.filiere {
  position: relative;
  width: 100%;
  padding: 50px 20px;
  background: #F6F7FF;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
  justify-content: center;
}

/* Image background avec opacity 20% */
.filiere::before {
  content: "";
  position: absolute;
  inset: 0;
  background: url("src/assets/images/b28defaa0793ab61b1759b3dc576b333df5e305f.png") no-repeat center / cover;
  opacity: 0.2;
  z-index: 0;
}

/* Contenu au-dessus de l’image */
.filiere-overlay {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1440px;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  align-items: center;
  justify-content: center;
  gap: 40px;
}

/* === Cartes verticales === */
.filiere-cards {
  width: 100%;
  max-width: 532px;
  height: auto;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  opacity: 1;
  transition: gap 0.3s ease;
}

/* Overlay couleur légère */
.filiere-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #030c5b;
  opacity: 0.22;
  border-radius: 20px;
  z-index: 1;
  transition: opacity 0.3s ease;
}

.filiere-card.left,
.filiere-card.right {
  background-size: cover;
  background-position: center;
}

.filiere-card {
  position: relative;
  flex: 1;
  min-height: 200px;
  padding: 20px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-size: cover;
  background-position: center;
  box-sizing: border-box;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
}

/* Texte vertical (normal) */
.filiere-card .vertical {
  width: 200px;
  height: auto;
  transform: rotate(90deg);
  transform-origin: center;
  font-family: "Inter", sans-serif;
  font-weight: 700;
  font-size: 18px;
  line-height: 100%;
  color: #ffffff;
  white-space: nowrap;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.3s ease;
}

/* Texte horizontal (hidden by default) */
.filiere-card .horizontal {
  position: absolute;
  opacity: 0;
  z-index: 2;
  font-family: "Inter", sans-serif;
  font-weight: 700;
  font-size: 24px;
  line-height: 100%;
  text-align: center;
  width: 180px;
  height: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.3s ease;
  color: #ffffff;
  transform: translateY(-50px);
}

/* Hover : vertical disappear, horizontal appear */
.filiere-card:hover .vertical {
  opacity: 0;
}

.filiere-card:hover .horizontal {
  opacity: 1;
}

/* Bouton caché */
.filiere-card .btn {
  position: absolute;
  z-index: 2;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 30px;
  border-radius: 40px;
  background: #f0d630;
  color: #1f1f1f;
  text-decoration: none;
  font-weight: 600;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  transform: translate(-50%, -30px);
}

/* Bouton au hover */
.filiere-card:hover .btn {
  opacity: 1;
  pointer-events: auto;
}

/* Images des cartes */
.filiere-card.left {
  background-image: url("src/assets/images/193221f69218faf2aa0058a01dcd41e7c86a2997.jpg");
}

.filiere-card.right {
  background-image: url("src/assets/images/58e3dd9c630c83cdc9055a32af36d68784d2b6cc.jpg");
}

/* HOVER */
.filiere-card:hover::before {
  opacity: 0.22;
  background: #030c5b;
}

/* === Texte === */
.filiere-content {
  width: 100%;
  max-width: 518px;
  height: auto;
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  opacity: 1;
  box-sizing: border-box;
  text-align: center;
}

.filiere-content h2 {
  font-family: "Be Vietnam Pro", sans-serif;
  font-weight: 700;
  font-size: 28px;
  letter-spacing: 0;
  color: #000000;
  line-height: 110%;
  margin: 0;
}

.subtitle {
  font-family: "Inter", sans-serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 130%;
  letter-spacing: 0;
  color: #000000;
  margin: 0;
}

.description {
  font-family: "Inter", sans-serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 130%;
  letter-spacing: 0;
  color: #000000;
  margin: 0;
}

/* === Responsive pour PC (largeur ≥ 1440px) === */
@media (min-width: 1440px) {
  .filiere {
    width: 1440px;
    padding: 50px 180px;
  }

  .filiere-overlay {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
    gap: 0;
  }

  .filiere-cards {
    flex-direction: row;
    height: 481px;
    gap: 20px;
  }

  .filiere-card {
    flex: 0 0 161px;
    height: 481px;
    padding: 22px 65px;
  }

  .filiere-card:hover {
    flex-basis: 374px;
    padding: 111px 75px;
  }

  .filiere-card .vertical {
    width: 341px;
    font-size: 26px;
  }

  .filiere-card .horizontal {
    width: 224px;
    font-size: 32px;
    transform: translateY(-100px);
  }

  .filiere-card .btn {
    padding: 16px 40px;
    transform: translate(-60%, -70px);
  }

  .filiere-content {
    width: 518px;
    height: 278px;
    padding-left: 40px;
    text-align: left;
    transform: translateY(-100px);
  }

  .filiere-content h2 {
    font-size: 40px;
  }

  .subtitle {
    font-size: 22px;
  }

  .description {
    font-size: 22px;
  }
}
</style>
