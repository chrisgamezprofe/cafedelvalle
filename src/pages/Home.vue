<script setup>
import { onMounted } from 'vue'
import { useProductosStore } from './../stores/productos'
const store = useProductosStore()

onMounted(()=> store.fetchProductos(store.pagina))

const siguiente = () =>{
  if(store.pagina < store.productos.total){
    store.fetchProductos(store.pagina + 1)
  }
}

const anterior = () =>{
  if(store.pagina > 1){
    store.fetchProductos(store.pagina - 1)
  }
}
</script>

<template>
  <section class="hero is-medium">
    <div class="hero-body">
      <div class="container has-text-centered">
        <p class="title has-text-white is-1">Despierta tus sentidos</p>
        <p class="subtitle has-text-white is-3">
          El mejor café de especialidad, directo a tu taza.
        </p>
        <button
          class="button is-coffee is-large is-rounded mt-4"
          onclick="document.getElementById('productos').scrollIntoView({behavior: 'smooth'});"
        >
          Ver Catálogo
        </button>
      </div>
    </div>
  </section>

  <section class="section" id="productos">
    <div class="container">
      <h2
        class="title is-2 has-text-centered mb-6"
        style="color: var(--coffee-primary)"
      >
        Nuestra Selección de Granos
      </h2>

      <div class="columns is-multiline">
        <div v-for="p in store.productos?.items" :key="p.id" class="column is-12-mobile is-6-tablet is-4-desktop">
          <router-link :to="'/producto/'+p.id">
            <div class="card">
            
                <div class="card-image">
                <figure class="image is-4by3">
                    <img
                    :src="p.imagenes[0]"
                    alt="Espresso Intenso"
                    />
                </figure>
                </div>
            
            <div class="card-content">
              <div class="media">
                <div class="media-content">
                  <p class="title is-4">{{p.nombre}}</p>
                  <p class="subtitle is-6">{{p.categorias[0]}}</p>
                </div>
              </div>
              <div class="content">
                {{p.descripcion}}
                <br />
                <span class="tag is-light mt-2">Origen: {{p.pais_origen}}</span>
              </div>
            </div>
            <div
              class="card-footer is-flex is-justify-content-space-between is-align-items-center"
            >
              <span class="tag is-price">${{p.precio}}</span>
              <button
                class="button is-coffee is-outlined"
                onclick="addToCart('Espresso Intenso')"
              >
                <span class="icon"><i class="fas fa-plus"></i></span>
                <span>Agregar</span>
              </button>
            </div>
            </div>
          </router-link>
        </div>

        

        
      </div>
      <div class="is-centered mt-5">
          <div class="is-4 has-text-centered">
            <button
            :disabled="store.pagina === 1"
            class="button mx-2" @click="anterior"> < Anterior</button>

            <button
            :disabled="store.pagina === Math.ceil(store.productos.total/store.limite)"
            class="button mx-2" @click="siguiente">Siguiente > </button>
            <p class="mt-3">
              Página {{store.pagina}} de {{Math.ceil(store.productos.total/store.limite)}} ({{store.productos.total }} productos)
            </p>
          </div>
        </div>
    </div>
  </section>
</template>
