<script setup lang="ts">
const { data: aleatorios } = await useAsyncData(
  'productos-aleatorios',
  () => $fetch('/api/productos/aleatorios')
)
</script>

<template>
  <div class="landing">
    <section class="hero">
      <h1>Mueblería</h1>
      <p class="sub">
        Diseñamos cabeceras que transforman tu descanso en una experiencia única.
        Hechas a mano, con materiales premium y acabados impecables.
      </p>
      <NuxtLink to="/home" class="btn">Ver colección</NuxtLink>
    </section>

    <section class="features">
      <div class="feature">
        <span class="icon">🏁</span>
        <h3>Materiales duraderos</h3>
        <p>Contamos con los materiales de la mejor calidad.</p>
      </div>
      <div class="feature">
        <span class="icon">🎨</span>
        <h3>Personalización</h3>
        <p>Tú eliges el color que más se adapte a tu habitación.</p>
      </div>
      <div class="feature">
        <span class="icon">📦</span>
        <h3>Envío a domicilio</h3>
        <p>Llevamos a tu residencia la cabecera de tu elección.</p>
      </div>
    </section>

    <section class="random">
      <h2>Cabeceras destacadas</h2>
      <p class="random-sub">Seleccionamos algunos modelos que creemos pueden ser de tu agrado.</p>
      <div class="grid">
        <NuxtLink
          v-for="p in aleatorios"
          :key="p.id"
          :to="`/detalles/${p.id}`"
          class="card"
        >
          <div class="img-wrapper">
            <img :src="p.imagen" :alt="p.nombre" />
          </div>
          <div class="card-body">
            <h4>{{ p.nombre }}</h4>
            <span class="precio">${{ p.precio }}</span>
          </div>
        </NuxtLink>
      </div>
      <NuxtLink to="/home" class="btn outline">Ver todas</NuxtLink>
    </section>

    <section class="contacto">
      <h2>Contacto</h2>
      <div class="contact-grid">
        <div class="item">
          <strong>Dirección</strong>
          <p>Aquí se pondría la dirección del local nuevo</p>
        </div>
        <div class="item">
          <strong>Teléfono</strong>
          <p>+52 bla bla bla</p>
        </div>
        <div class="item">
          <strong>Email</strong>
          <p>un_nuevo_correo@hotmail.com</p>
        </div>
        <div class="item">
          <strong>Horarios</strong>
          <p>Lun a Vie de 09:00 a 18:00</p>
          <p>Sáb de 09:00 a 15:00</p>
          <p>Domingo cerrado</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.landing {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
}

.hero {
  text-align: center;
  padding: 60px 0 50px;
}
.hero h1 {
  font-size: 40px;
  margin-bottom: 14px;
}
.sub {
  font-size: 16px;
  color: #555;
  max-width: 550px;
  margin: 0 auto 28px;
  line-height: 1.6;
}

.btn {
  display: inline-block;
  padding: 12px 32px;
  background: #222;
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
  font-size: 15px;
  transition: 0.2s;
}
.btn:hover {
  background: #444;
}
.btn.outline {
  background: transparent;
  color: #222;
  border: 2px solid #222;
  margin-top: 24px;
}
.btn.outline:hover {
  background: #222;
  color: #fff;
}

.features {
  display: flex;
  gap: 20px;
  padding: 50px 24px;
  background: #f9f9f9;
  border-radius: 16px;
}
.feature {
  flex: 1;
  text-align: center;
}
.feature .icon {
  font-size: 32px;
  display: block;
  margin-bottom: 10px;
}
.feature h3 {
  margin-bottom: 6px;
  font-size: 16px;
}
.feature p {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  margin: 0;
}

.random {
  padding: 50px 0;
  text-align: center;
}
.random h2 {
  font-size: 28px;
  margin-bottom: 6px;
}
.random-sub {
  color: #888;
  margin-bottom: 28px;
  font-size: 14px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 18px;
}
.card {
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.2s, transform 0.2s;
  background: #fff;
}
.card:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transform: translateY(-4px);
}
.img-wrapper {
  background: #f5f5f5;
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.card-body {
  padding: 12px 14px 14px;
}
.card-body h4 {
  margin: 0 0 4px;
  font-size: 15px;
}
.card-body .precio {
  display: block;
  font-size: 17px;
  font-weight: bold;
}

.contacto {
  padding: 50px 0;
  text-align: center;
}
.contacto h2 {
  font-size: 28px;
  margin-bottom: 28px;
}
.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 16px;
  max-width: 650px;
  margin: 0 auto;
}
.item {
  background: #f9f9f9;
  padding: 18px;
  border-radius: 12px;
}
.item strong {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
}
.item p {
  margin: 0;
  color: #555;
  font-size: 13px;
}

@media (max-width: 768px) {
  .hero h1 { font-size: 28px; }
  .hero { padding: 40px 0 30px; }
  .sub { font-size: 14px; }
  .features { flex-direction: column; gap: 24px; padding: 32px 20px; }
  .feature { max-width: 280px; margin: 0 auto; }
  .random h2 { font-size: 22px; }
  .grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 14px; }
  .img-wrapper { height: 150px; }
  .contacto h2 { font-size: 22px; }
  .contact-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 480px) {
  .grid { grid-template-columns: 1fr 1fr; gap: 10px; }
  .img-wrapper { height: 130px; }
  .card-body { padding: 10px; }
  .card-body h4 { font-size: 13px; }
  .card-body .precio { font-size: 15px; }
  .contact-grid { grid-template-columns: 1fr; }
  .hero h1 { font-size: 24px; }
}
</style>
