<script setup lang="ts">
const route = useRoute()
const { data: producto } = await useAsyncData(
  `producto-${route.params.idCabecera}`,
  () => $fetch(`/api/productos/${route.params.idCabecera}`)
)
</script>

<template>
  <Detalles v-if="producto" :producto="producto" />
  <div v-else class="not-found">
    <p>Producto no encontrado</p>
    <NuxtLink to="/home">Volver</NuxtLink>
  </div>
</template>

<style scoped>
.not-found {
  text-align: center;
  padding: 60px 20px;
}
</style>
