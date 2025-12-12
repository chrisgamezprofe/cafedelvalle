<script setup>
import TopBar from './components/TopBar.vue'
import Footer from './components/Footer.vue'
import { Notivue, Notification, push } from 'notivue'
</script>

<template>
  <Notivue v-slot="item">
    <Notification :item="item" />
  </Notivue>
  <TopBar />
  <router-view />
  <Footer />
</template>


