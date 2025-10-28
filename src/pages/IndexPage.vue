<template>
  <q-page class="q-pa-xl">
    <div class="column items-start items-md-center q-gutter-y-xl">
      <div class="text-h3 text-weight-bold">Tu Nombre</div>
      <div class="text-subtitle1 text-grey-7">Desarrollador Web · Vue · Quasar</div>

      <div class="row q-col-gutter-md">
        <div class="col-auto">
          <q-btn color="primary" label="Ver Proyectos" to="/projects" />
        </div>
        <div class="col-auto">
          <q-btn flat color="primary" label="Contactar" to="/contact" />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
defineOptions({
  name: 'IndexPage'
})
</script>
