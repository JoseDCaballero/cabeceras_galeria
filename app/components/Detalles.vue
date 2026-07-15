<script setup lang="ts">
interface Color {
  nombre: string
  hex: string
}

interface Producto {
  id: number
  nombre: string
  descripcion: string
  colores: Color[]
  precios: { pequeña: number; mediana: number; grande: number }
  imagen: string
}

const props = defineProps<{
  producto: Producto
}>()

const selectedColor = ref(props.producto.colores[0]?.hex ?? '#FFFFFF')
</script>

<template>
  <div class="detalle">
    <div class="imagen-col">
      <div class="img-container">
        <img :src="producto.imagen" :alt="producto.nombre" />
        <div class="tinte" :style="{ backgroundColor: selectedColor }"></div>
      </div>
      <div class="swatches">
        <button
          v-for="c in producto.colores"
          :key="c.hex"
          class="swatch"
          :class="{ activo: selectedColor === c.hex }"
          :style="{ backgroundColor: c.hex, border: c.hex === '#FFFFFF' ? '2px solid #ccc' : '' }"
          :title="c.nombre"
          @click="selectedColor = c.hex"
        />
      </div>
    </div>
    <div class="info-col">
      <h1>{{ producto.nombre }}</h1>
      <p class="descripcion">{{ producto.descripcion }}</p>
      <p class="precio">${{ producto.precios.mediana.toLocaleString('es') }}</p>
    </div>
  </div>
</template>

<style scoped>
.detalle {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px 20px;
  display: flex;
  gap: 40px;
  align-items: flex-start;
}
.imagen-col {
  flex: 1;
  min-width: 0;
}
.img-container {
  position: relative;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e0e0e0;
  isolation: isolate;
}
.img-container img {
  display: block;
  width: 100%;
  height: auto;
}
.tinte {
  position: absolute;
  inset: 0;
  mix-blend-mode: multiply;
  pointer-events: none;
}
.swatches {
  display: flex;
  gap: 10px;
  margin-top: 12px;
  justify-content: center;
  flex-wrap: wrap;
}
.swatch {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  transition: 0.15s;
  border: 2px solid transparent;
  padding: 0;
}
.swatch:hover {
  transform: scale(1.1);
}
.swatch.activo {
  border-color: #222;
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px #222;
}
.info-col {
  flex: 1;
  min-width: 0;
}
.info-col h1 {
  font-size: 26px;
  margin: 0 0 14px;
}
.descripcion {
  font-size: 15px;
  line-height: 1.7;
  color: #444;
  margin-bottom: 18px;
}
.precio {
  font-size: 34px;
  font-weight: 700;
  margin: 0;
}

@media (max-width: 768px) {
  .detalle {
    flex-direction: column;
    gap: 24px;
    padding: 16px;
  }
  .info-col h1 { font-size: 22px; }
  .precio { font-size: 28px; }
  .swatch { width: 32px; height: 32px; }
}

@media (max-width: 480px) {
  .detalle { padding: 12px; gap: 16px; }
  .info-col h1 { font-size: 18px; }
  .descripcion { font-size: 14px; }
  .precio { font-size: 24px; }
  .swatch { width: 28px; height: 28px; }
}
</style>
