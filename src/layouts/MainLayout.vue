<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title>
          Mi Portafolio
        </q-toolbar-title>

        <div class="gt-sm row items-center q-gutter-sm">
          <q-btn flat to="/" label="Inicio" />
          <q-btn flat to="/about" label="Sobre mí" />
          <q-btn flat to="/projects" label="Proyectos" />
          <q-btn flat to="/contact" label="Contacto" />
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
    >
      <q-list>
        <q-item-label header>
          Navegación
        </q-item-label>

        <q-item clickable tag="router-link" to="/" @click="leftDrawerOpen = false">
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>Inicio</q-item-section>
        </q-item>

        <q-item clickable tag="router-link" to="/about" @click="leftDrawerOpen = false">
          <q-item-section avatar>
            <q-icon name="person" />
          </q-item-section>
          <q-item-section>Sobre mí</q-item-section>
        </q-item>

        <q-item clickable tag="router-link" to="/projects" @click="leftDrawerOpen = false">
          <q-item-section avatar>
            <q-icon name="work" />
          </q-item-section>
          <q-item-section>Proyectos</q-item-section>
        </q-item>

        <q-item clickable tag="router-link" to="/contact" @click="leftDrawerOpen = false">
          <q-item-section avatar>
            <q-icon name="mail" />
          </q-item-section>
          <q-item-section>Contacto</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

defineOptions({
  name: 'MainLayout'
})

const leftDrawerOpen = ref(false)

function toggleLeftDrawer () {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
