<template>
  <div>
    <header>
      <nav>
        <h1>Mueblería</h1>
        <div class="links">
          <NuxtLink to="/">Inicio</NuxtLink>
          <NuxtLink to="/home">Catálogo</NuxtLink>
        </div>
      </nav>
    </header>
    <main>
      <slot />
    </main>
  </div>
</template>

<style scoped>
header {
  border-bottom: 1px solid #e0e0e0;
  background: #fff;
}
nav {
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
nav h1 {
  font-size: 20px;
  margin: 0;
}
.links {
  display: flex;
  gap: 20px;
}
.links a {
  text-decoration: none;
  color: #555;
  font-size: 14px;
  transition: 0.2s;
}
.links a:hover {
  color: #000;
}
main {
  min-height: calc(100vh - 80px);
}
</style>
