<template>
  <q-page class="q-pa-md">
    <div id="inicio" class="q-mx-auto q-pa-md" style="max-width: 1000px;">
      <HeroSection />
    </div>

    <div id="sobre-mi" class="q-mx-auto q-pa-xl" style="max-width: 1000px;" data-aos="fade-up">
      <AboutSection />
    </div>

    <div id="habilidades" class="q-mx-auto q-pa-xl bg-alt" style="max-width: 1100px;" data-aos="fade-up">
      <SkillsSection />
    </div>

    <div id="experiencia" class="q-mx-auto q-pa-xl" style="max-width: 1000px;" data-aos="fade-up">
      <ExperienceSection />
    </div>

    <div id="proyectos" class="q-mx-auto q-pa-xl" style="max-width: 1000px;" data-aos="fade-up">
      <ProjectsSection />
    </div>

    <div id="testimonios" class="q-mx-auto q-pa-xl bg-alt" style="max-width: 1000px;" data-aos="fade-in">
      <TestimonialsSection />
    </div>

    <div id="contacto" class="q-mx-auto q-pa-xl" style="max-width: 900px;" data-aos="fade-up">
      <ContactSection />
    </div>
  </q-page>

</template>

<script setup>
import HeroSection from 'components/HeroSection.vue'
import AboutSection from 'components/AboutSection.vue'
import SkillsSection from 'components/SkillsSection.vue'
import ExperienceSection from 'components/ExperienceSection.vue'
import ProjectsSection from 'components/ProjectsSection.vue'
import TestimonialsSection from 'components/TestimonialsSection.vue'
import ContactSection from 'components/ContactSection.vue'
defineOptions({ name: 'IndexPage' })
</script>
