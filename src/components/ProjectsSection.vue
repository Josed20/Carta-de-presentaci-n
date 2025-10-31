<template>
  <section class="q-py-xl">
    <div class="text-h5 text-weight-bold font-poppins text-primary text-center q-mb-md">Proyectos destacados</div>

    <div class="row q-col-gutter-md">
      <div class="col-12 col-sm-6">
        <q-card class="project-card q-pa-md shadow-4 hover-card" data-aos="fade-up">
          <q-card-section>
            <div class="text-h6 font-poppins">GreenLoop</div>
            <div class="text-body2 font-inter q-mt-sm">
              Plataforma de reciclaje inteligente que combina IoT, sensores de llenado y un sistema de puntos para usuarios comprometidos con el medio ambiente.
            </div>
          </q-card-section>
          <q-separator />
          <q-card-actions align="right">
            <q-btn color="primary" flat label="Ver más" />
          </q-card-actions>
        </q-card>
      </div>

      <div class="col-12 col-sm-6">
        <q-card class="project-card q-pa-md shadow-4 hover-card" data-aos="fade-up">
          <q-card-section>
            <div class="text-h6 font-poppins">Farma Unidas</div>
            <div class="text-body2 font-inter q-mt-sm">
              Sistema que mejora la gestión de boticas rurales, optimizando el control de inventario y el acceso a medicamentos en comunidades vulnerables.
            </div>
          </q-card-section>
          <q-separator />
          <q-card-actions align="right">
            <q-btn color="primary" flat label="Ver más" />
          </q-card-actions>
        </q-card>
      </div>

      <div class="col-12 col-sm-6">
        <q-card class="project-card q-pa-md shadow-4 hover-card" data-aos="fade-up">
          <q-card-section>
            <div class="text-h6 font-poppins">Detector IA</div>
            <div class="text-body2 font-inter q-mt-sm">
              Aplicación basada en Raspberry Pi para detección visual mediante modelos de inteligencia artificial, enfocada en seguridad y automatización.
            </div>
          </q-card-section>
          <q-separator />
          <q-card-actions align="right">
            <q-btn color="primary" flat label="Ver más" />
          </q-card-actions>
        </q-card>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
.project-card {
  transition: all 0.3s ease;
}
.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.08);
}
.hover-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.hover-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--q-shadow-6);
}
</style>
