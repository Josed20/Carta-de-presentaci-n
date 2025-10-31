<template>
  <section>
    <h3 class="text-h5 text-primary text-center q-mb-sm font-poppins">Testimonios</h3>
    <div class="text-subtitle2 text-center q-mb-md font-inter">
      Lo que dicen mis clientes y colaboradores sobre mi trabajo:
    </div>
    <q-carousel animated arrows swipeable navigation height="240px" class="shadow-2" data-aos="fade-in">
      <q-carousel-slide name="t1" class="flex flex-center">
        <div class="text-center q-pa-md">
          <q-icon name="mdi-format-quote-open" size="lg" color="primary" />
          <div class="q-mt-sm">
            “José combina un gran dominio técnico con una actitud positiva y colaborativa.
            Su trabajo en el proyecto GreenLoop superó nuestras expectativas.”
          </div>
          <div class="text-caption text-grey-7 q-mt-sm">
            — María Gutiérrez, Coordinadora de Innovación – Universidad Agraria
          </div>
        </div>
      </q-carousel-slide>
      <q-carousel-slide name="t2" class="flex flex-center">
        <div class="text-center q-pa-md">
          <q-icon name="mdi-format-quote-open" size="lg" color="primary" />
          <div class="q-mt-sm">
            “Responsable, creativo y orientado a resultados. La implementación del sistema
            Farma Unidas fue un éxito gracias a su compromiso.”
          </div>
          <div class="text-caption text-grey-7 q-mt-sm">
            — David Huayhuas, Gerente de Proyecto – Farma Unidas
          </div>
        </div>
      </q-carousel-slide>
      <q-carousel-slide name="t3" class="flex flex-center">
        <div class="text-center q-pa-md">
          <q-icon name="mdi-format-quote-open" size="lg" color="primary" />
          <div class="q-mt-sm">
            “Excelente capacidad de análisis y enfoque ético en la inteligencia artificial aplicada.”
          </div>
          <div class="text-caption text-grey-7 q-mt-sm">
            — Ana Cusi, Investigadora IA
          </div>
        </div>
      </q-carousel-slide>
    </q-carousel>
  </section>
</template>

<script setup>
</script>

<style scoped>
</style>
