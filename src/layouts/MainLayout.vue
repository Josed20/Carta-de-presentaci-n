<template>
  <q-layout view="lHh Lpr fFf">
    <!-- Header -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar class="q-px-lg">
        <q-toolbar-title class="text-weight-bold">José Cabrera</q-toolbar-title>
        <div class="row items-center q-gutter-sm">
          <q-btn flat dense label="Inicio" @click="scrollTo('inicio')" />
          <q-btn flat dense label="Sobre mí" @click="scrollTo('sobre-mi')" />
          <q-btn flat dense label="Habilidades" @click="scrollTo('habilidades')" />
          <q-btn flat dense label="Experiencia" @click="scrollTo('experiencia')" />
          <q-btn flat dense label="Proyectos" @click="scrollTo('proyectos')" />
          <q-btn flat dense label="Testimonios" @click="scrollTo('testimonios')" />
          <q-btn flat dense label="Contacto" @click="scrollTo('contacto')" />
        </div>
      </q-toolbar>
    </q-header>

    <!-- Contenido -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- Footer -->
    <q-footer class="bg-primary text-white text-center q-pa-md">
      <div class="text-subtitle2">
        © 2025 José Cabrera — Desarrollador Web e Ingeniero en formación
      </div>
      <div class="q-mt-sm">
        <q-icon name="mdi-linkedin" class="q-mx-sm cursor-pointer" size="sm" />
        <q-icon name="mdi-github" class="q-mx-sm cursor-pointer" size="sm" />
        <q-icon name="mdi-email" class="q-mx-sm cursor-pointer" size="sm" />
      </div>
    </q-footer>
  </q-layout>

</template>

<script setup>
function scrollTo (section) {
  const el = document.getElementById(section)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.q-header {
  position: sticky;
  top: 0;
  z-index: 10;
}
</style>
