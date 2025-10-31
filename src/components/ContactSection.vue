<template>
  <section class="q-py-xl">
    <div class="text-h5 text-weight-bold font-poppins text-primary text-center q-mb-sm">Contáctame</div>
    <div class="text-subtitle2 text-center q-mb-md">
      ¿Tienes una idea o proyecto en mente?<br />
      Estaré encantado de conversar contigo y ayudarte a hacerlo realidad 🚀.
    </div>

    <div style="max-width: 600px; margin: 0 auto;" data-aos="zoom-in">
      <q-form @submit.prevent="onSubmit">
        <q-input v-model="nombre" label="Nombre" outlined class="q-mb-md" />
        <q-input v-model="email" type="email" label="Correo electrónico" outlined class="q-mb-md" />
        <q-input v-model="mensaje" type="textarea" autogrow label="Mensaje" outlined class="q-mb-md" />
        <div class="text-center">
          <q-btn type="submit" color="primary" label="Enviar" unelevated />
        </div>
      </q-form>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { Notify } from 'quasar'

const nombre = ref('')
const email = ref('')
const mensaje = ref('')

function onSubmit () {
  if (!nombre.value || !email.value || !mensaje.value) {
    Notify.create({ message: 'Completa todos los campos', color: 'negative' })
    return
  }
  Notify.create({ message: 'Mensaje enviado correctamente', color: 'positive' })
  nombre.value = ''
  email.value = ''
  mensaje.value = ''
}
</script>

<style scoped>
</style>
