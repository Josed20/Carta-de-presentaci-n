<template>
  <q-page class="q-pa-xl">
    <div class="row items-center q-mb-lg">
      <div class="col">
        <h1 class="text-h4 text-weight-bold">Contacto</h1>
        <p class="text-subtitle2 text-grey-7">¿Tienes una idea? ¡Hablemos!</p>
      </div>
    </div>

    <q-form @submit.prevent="onSubmit" class="q-gutter-md" style="max-width: 640px">
      <q-input v-model="form.name" label="Nombre" :rules="[val => !!val || 'Requerido']" />
      <q-input v-model="form.email" label="Email" type="email" :rules="[val => !!val || 'Requerido']" />
      <q-input v-model="form.message" label="Mensaje" type="textarea" :rules="[val => !!val || 'Requerido']" />

      <div class="row items-center q-gutter-sm">
        <q-btn color="primary" label="Enviar" type="submit" />
        <q-btn flat color="grey-7" label="Limpiar" @click="reset" />
      </div>
    </q-form>
  </q-page>
</template>

<script setup>
import { reactive } from 'vue'
import { useQuasar } from 'quasar'

defineOptions({
  name: 'ContactPage'
})

const $q = useQuasar()

const form = reactive({
  name: '',
  email: '',
  message: ''
})

function reset () {
  form.name = ''
  form.email = ''
  form.message = ''
}

function onSubmit () {
  $q.notify({
    type: 'positive',
    message: '¡Gracias! Te responderé pronto.'
  })
  reset()
}
</script>
