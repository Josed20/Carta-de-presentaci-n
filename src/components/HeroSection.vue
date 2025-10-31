<template>
  <section class="q-py-xl hero-bg">
    <div class="row items-center q-col-gutter-lg">
      <div class="col-12 col-md-5 flex flex-center">
        <q-avatar size="260px" class="hero-avatar shadow-2">
          <q-img :src="avatarSrc" alt="Avatar José Cabrera" fit="contain" class="avatar-img" />
        </q-avatar>
      </div>
      <div class="col-12 col-md-7" data-aos="fade-up">
        <div class="hero-text">
          <div class="hero-title font-poppins gradient-text q-mb-sm">Hola, soy José Cabrera 👋</div>
          <div class="text-subtitle1 font-inter q-mb-md">
            Desarrollo soluciones web e inteligentes con propósito. <br />
            Estudiante de Ingeniería de Sistemas apasionado por el desarrollo web, la inteligencia artificial y la automatización de procesos.
          </div>
          <q-btn color="primary" label="Ver proyectos" @click="goProjects" class="q-mr-sm q-px-lg q-py-sm shadow-3 btn-gradient" />
          <q-btn color="secondary" outline label="Contáctame" @click="goContact" class="q-px-lg q-py-sm" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { scrollTo } from 'src/utils/scroll'
import avatar from 'assets/perfil.png'

const avatarSrc = avatar // reemplaza por: import avatar from 'assets/avatar.jpg'

function goProjects () {
  scrollTo('proyectos')
}
function goContact () {
  scrollTo('contacto')
}
</script>

<style scoped>
.hero-avatar {
  border: 4px solid rgba(46, 134, 193, 0.2);
  border-radius: 50%;
}
.avatar-img {
  padding: 12px;
}
@media (max-width: 600px) {
  .hero-avatar {
    width: 200px !important;
    height: 200px !important;
  }
  .avatar-img {
    padding: 8px;
  }
}
</style>
