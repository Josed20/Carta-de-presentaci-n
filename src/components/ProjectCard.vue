<template>
  <q-card flat bordered class="project-card full-height">
    <q-img :src="image" :ratio="16/9" :alt="title" />
    <q-card-section>
      <div class="text-h6">{{ title }}</div>
      <div class="text-caption text-grey-7 q-mt-xs">{{ subtitle }}</div>
      <div class="q-mt-sm">{{ description }}</div>
      <div class="q-mt-md row q-col-gutter-xs">
        <q-chip
          v-for="(t, i) in tags"
          :key="i"
          size="sm"
          dense
          color="primary"
          text-color="white"
          icon="sell"
        >{{ t }}</q-chip>
      </div>
    </q-card-section>
    <q-separator />
    <q-card-actions align="between">
      <q-btn v-if="demo" flat color="primary" icon="open_in_new" label="Demo" :href="demo" target="_blank" />
      <q-btn v-if="source" flat color="secondary" icon="code" label="Código" :href="source" target="_blank" />
    </q-card-actions>
  </q-card>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  description: { type: String, default: '' },
  image: { type: String, default: 'https://via.placeholder.com/800x450?text=Proyecto' },
  tags: { type: Array, default: () => [] },
  demo: { type: String, default: '' },
  source: { type: String, default: '' }
})

defineOptions({
  name: 'ProjectCard'
})
</script>

<style scoped>
.project-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.project-card:hover {
  transform: translateY(-2px);
}
</style>
