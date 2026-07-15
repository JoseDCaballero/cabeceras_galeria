<script setup lang="ts">
const { data: productos } = await useAsyncData(
  'productos',
  () => $fetch('/api/productos')
)
</script>

<template>
  <div class="gallery">
    <h1>Nuestras Cabeceras</h1>
    <p class="sub">Cada modelo disponible en tres tamaños y múltiples colores</p>

    <div class="grid">
      <NuxtLink
        v-for="p in productos"
        :key="p.id"
        :to="`/detalles/${p.id}`"
        class="card"
      >
        <div class="img-wrapper">
          <img :src="p.imagen" :alt="p.nombre" />
        </div>
        <div class="card-body">
          <h3>{{ p.nombre }}</h3>
          <div class="tallas">
            <span>Peq. ${{ p.precios.pequeña }}</span>
            <span>Med. ${{ p.precios.mediana }}</span>
            <span>Grande ${{ p.precios.grande }}</span>
          </div>
          <div class="color-chips">
            <span
              v-for="c in p.colores"
              :key="c.hex"
              class="chip"
              :style="{ backgroundColor: c.hex }"
              :title="c.nombre"
            />
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.gallery {
  max-width: 1100px;
  margin: 0 auto;
  padding: 30px 20px;
}
h1 {
  text-align: center;
  margin-bottom: 6px;
  font-size: 28px;
}
.sub {
  text-align: center;
  color: #888;
  margin-bottom: 28px;
  font-size: 14px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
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
  height: 220px;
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
  padding: 14px;
}
.card-body h3 {
  margin: 0 0 8px;
  font-size: 17px;
}
.tallas {
  display: flex;
  gap: 10px;
  font-size: 12px;
  color: #666;
  margin-bottom: 10px;
  flex-wrap: wrap;
}
.tallas span {
  background: #f5f5f5;
  padding: 2px 8px;
  border-radius: 6px;
}
.color-chips {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}
.chip {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1px solid #ddd;
}

@media (max-width: 768px) {
  h1 { font-size: 22px; }
  .gallery { padding: 20px 16px; }
  .grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; }
  .img-wrapper { height: 180px; }
}

@media (max-width: 480px) {
  .grid { grid-template-columns: 1fr 1fr; gap: 10px; }
  .img-wrapper { height: 150px; }
  .card-body { padding: 10px; }
  .card-body h3 { font-size: 14px; }
  .tallas { font-size: 11px; gap: 6px; }
  .tallas span { padding: 1px 6px; }
}
</style>
