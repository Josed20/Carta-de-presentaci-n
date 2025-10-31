<template>
  <section>
    <h3 class="text-h5 text-primary text-center q-mb-sm font-poppins">Habilidades y Tecnologías</h3>
    <div class="text-subtitle2 text-center q-mb-lg font-inter">
      Tecnologías que domino y utilizo para construir soluciones eficientes y escalables:
    </div>

    <!-- Frontend -->
    <div class="q-mb-md" data-aos="fade-up">
      <div class="text-subtitle2 text-weight-medium q-mb-sm">Frontend</div>
      <div class="row q-col-gutter-md">
        <div
          v-for="(skill, idx) in categories.frontend"
          :key="`fe-${idx}`"
          class="col-6 col-sm-3"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
        >
          <q-card flat bordered class="q-pa-md text-center hover-card">
            <q-icon :name="skill.icon" size="32px" :color="skill.color || 'primary'" />
            <div class="text-body2 q-mt-sm">{{ skill.label }}</div>
          </q-card>
        </div>
      </div>
    </div>

    <!-- Backend -->
    <div class="q-mb-md" data-aos="fade-up">
      <div class="text-subtitle2 text-weight-medium q-mb-sm">Backend</div>
      <div class="row q-col-gutter-md">
        <div
          v-for="(skill, idx) in categories.backend"
          :key="`be-${idx}`"
          class="col-6 col-sm-3"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
        >
          <q-card flat bordered class="q-pa-md text-center hover-card">
            <q-icon :name="skill.icon" size="32px" :color="skill.color || 'secondary'" />
            <div class="text-body2 q-mt-sm">{{ skill.label }}</div>
          </q-card>
        </div>
      </div>
    </div>

    <!-- IA y Ciencia de Datos -->
    <div class="q-mb-md" data-aos="fade-up">
      <div class="text-subtitle2 text-weight-medium q-mb-sm">IA y Ciencia de Datos</div>
      <div class="row q-col-gutter-md">
        <div
          v-for="(skill, idx) in categories.ai"
          :key="`ai-${idx}`"
          class="col-6 col-sm-3"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
        >
          <q-card flat bordered class="q-pa-md text-center hover-card">
            <q-icon :name="skill.icon" size="32px" :color="skill.color || 'accent'" />
            <div class="text-body2 q-mt-sm">{{ skill.label }}</div>
          </q-card>
        </div>
      </div>
    </div>

    <!-- Herramientas -->
    <div data-aos="fade-up">
      <div class="text-subtitle2 text-weight-medium q-mb-sm">Herramientas</div>
      <div class="row q-col-gutter-md">
        <div
          v-for="(skill, idx) in categories.tools"
          :key="`tl-${idx}`"
          class="col-6 col-sm-3"
          data-aos="fade-up"
          :data-aos-delay="idx * 80"
        >
          <q-card flat bordered class="q-pa-md text-center hover-card">
            <q-icon :name="skill.icon" size="32px" :color="skill.color || 'primary'" />
            <div class="text-body2 q-mt-sm">{{ skill.label }}</div>
          </q-card>
        </div>
      </div>
    </div>
  </section>
 </template>

<script setup>
const categories = {
  frontend: [
    { label: 'Vue.js', icon: 'mdi-vuejs', color: 'green-5' },
    { label: 'Quasar', icon: 'mdi-atom', color: 'primary' },
    { label: 'HTML5', icon: 'mdi-language-html5', color: 'deep-orange-5' },
    { label: 'CSS3', icon: 'mdi-language-css3', color: 'blue-6' },
    { label: 'JavaScript', icon: 'mdi-language-javascript', color: 'amber-8' }
  ],
  backend: [
    { label: 'Node.js', icon: 'mdi-nodejs', color: 'green-6' },
    { label: 'Express.js', icon: 'mdi-cog', color: 'grey-7' },
    { label: 'PostgreSQL', icon: 'mdi-database', color: 'indigo-6' },
    { label: 'Supabase', icon: 'mdi-database-outline', color: 'teal-6' }
  ],
  ai: [
    { label: 'Python', icon: 'mdi-language-python', color: 'blue-7' },
    { label: 'TensorFlow', icon: 'mdi-brain', color: 'deep-orange-6' },
    { label: 'OpenCV', icon: 'mdi-camera-outline', color: 'cyan-6' },
    { label: 'Pandas', icon: 'mdi-table', color: 'purple-5' }
  ],
  tools: [
    { label: 'GitHub', icon: 'mdi-github', color: 'grey-9' },
    { label: 'Docker', icon: 'mdi-docker', color: 'blue-7' },
    { label: 'Figma', icon: 'mdi-figma', color: 'deep-purple-5' },
    { label: 'Raspberry Pi', icon: 'mdi-raspberry-pi', color: 'red-6' }
  ]
}
</script>

<style scoped>
.hover-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  border-color: rgba(0, 0, 0, 0.05);
}
.hover-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border-color: var(--q-primary);
}
</style>
