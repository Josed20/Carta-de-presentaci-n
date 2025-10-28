<template>
  <q-page class="q-pa-xl">
    <div class="row q-col-gutter-xl items-center">
      <div class="col-12 col-md-4 flex flex-center">
        <q-avatar size="200px" square>
          <img src="https://via.placeholder.com/400x400.png?text=Tu+Foto" alt="Foto de perfil">
        </q-avatar>
      </div>
      <div class="col-12 col-md-8">
        <h1 class="text-h4 text-weight-bold q-mb-md">Hola, soy Tu Nombre</h1>
        <p class="text-body1 q-mb-md">
          Desarrollador web con enfoque en Vue.js y Quasar. Me gusta crear interfaces limpias,
          accesibles y con excelente rendimiento. Aquí comparto mis proyectos y formas de contacto.
        </p>
        <div class="row q-col-gutter-sm">
          <div class="col-auto">
            <q-chip icon="code">Frontend</q-chip>
          </div>
          <div class="col-auto">
            <q-chip icon="storage">Backend</q-chip>
          </div>
          <div class="col-auto">
            <q-chip icon="palette">UI/UX</q-chip>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
defineOptions({
  name: 'AboutPage'
})
</script>
