<template>
  <q-page class="q-pa-xl">
    <div class="row items-center q-mb-lg">
      <div class="col">
        <h1 class="text-h4 text-weight-bold">Proyectos</h1>
        <p class="text-subtitle2 text-grey-7">Una selección de trabajos recientes.</p>
      </div>
    </div>

    <div class="row q-col-gutter-xl">
      <div
        v-for="(p, idx) in projects"
        :key="idx"
        class="col-12 col-sm-6 col-md-4"
      >
        <ProjectCard v-bind="p" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import ProjectCard from 'components/ProjectCard.vue'

const projects = [
  {
    title: 'Landing de Quasar',
    subtitle: 'UI responsiva',
    description: 'Una landing page construida con Quasar y buenas prácticas de accesibilidad.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=60',
    tags: ['Quasar', 'Vue', 'CSS'],
    demo: 'https://quasar.dev',
    source: 'https://github.com/quasarframework'
  },
  {
    title: 'Dashboard Admin',
    subtitle: 'Gráficos y tablas',
    description: 'Panel administrativo con componentes reutilizables y layouts adaptables.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=60',
    tags: ['Chart', 'Tables', 'SPA']
  },
  {
    title: 'eCommerce UI',
    subtitle: 'Carrito y checkout',
    description: 'Flujo de compra básico con integración ficticia de pagos.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=60',
    tags: ['Vue Router', 'State', 'UX']
  }
]

defineOptions({
  name: 'ProjectsPage'
})
</script>
