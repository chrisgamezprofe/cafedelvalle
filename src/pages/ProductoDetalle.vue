<script setup>
import { onMounted, ref } from 'vue'
import {useRoute} from 'vue-router'
import { useProductosStore } from './../stores/productos'
import { useCarritoStore } from './../stores/carrito'

const route = useRoute()
const productos = useProductosStore()
const carrito = useCarritoStore()
const cantidad = ref(1)

onMounted(()=> productos.fetchProducto(route.params?.id))

const tipo_molienda = ref([
        'Grano Entero (Sin moler)',
        'Molido Fino (Espresso)',
        'Molido Medio (Cafetera Goteo)',
        'Molido Grueso (Prensa Francesa)'
])


</script>

<template>
  <section class="section pt-6 mt-6">
        <div class="container">
            <div v-if="productos" class="columns is-variable is-8">
                
                <div class="column is-6">
                    <figure class="image is-4by3">
                        <img :src="productos?.producto?.imagenes[0]">
                    </figure>
                    
                    <div class="columns is-mobile mt-2">
                        <div v-if="productos?.producto?.imagenes[1]" class="column is-3">
                            <figure class="image is-square">
                                <img :src="productos?.producto?.imagenes[1]" style="border-radius: 4px; cursor: pointer; opacity: 0.7;">
                            </figure>
                        </div>
                        <div v-if="productos?.producto?.imagenes[2]" class="column is-3">
                            <figure class="image is-square">
                                <img :src="productos?.producto?.imagenes[2]" style="border-radius: 4px; cursor: pointer; opacity: 0.7;">
                            </figure>
                        </div>
                    </div>
                </div>

                <div class="column is-6">
                    <h1 class="title is-2 mb-2">{{productos?.producto?.nombre}}</h1>
                    <div class="mb-4">
                        <span v-for="n in parseInt(productos?.producto?.calificacion) || 0" :key="n" class="icon has-text-warning"><i class="fas fa-star"></i></span>
                        <small class="has-text-grey">({{productos?.producto?.numero_opiniones}} Opiniones)</small>
                    </div>
                    
                    <p class="product-price mb-4">${{productos?.producto?.precio}} <span class="tag is-light is-medium" style="vertical-align: middle;">{{productos?.producto?.gramos}}g</span></p>

                    <p class="content is-medium">
                        {{productos?.producto?.descripcion}}
                    </p>

                    <hr>

                    <div class="field">
                        <label class="label">Tipo de Molienda</label>
                        <div class="control">
                            <div class="select is-fullwidth">
                                <select>
                                    <option v-for="m in tipo_molienda" :key="m">{{m}}</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="field is-grouped">
                        <div class="control">
                            <label class="label">Cantidad</label>
                            <input v-model="cantidad" class="input" type="number" min="1" style="width: 80px;">
                        </div>
                        <div class="control is-expanded">
                            <label class="label">&nbsp;</label> 
                            <button class="button is-coffee is-fullwidth" @click="carrito.agregar(productos?.producto,cantidad)">
                                <span class="icon"><i class="fas fa-shopping-cart"></i></span>
                                <span>Agregar al Carrito</span>
                            </button>
                        </div>
                    </div>

                    <p class="help has-text-grey mt-2">
                        <i class="fas fa-truck"></i> Envío gratis en pedidos superiores a $50.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="section has-background-light">
        <div class="container">
            <div class="columns">
                <div class="column is-8 is-offset-2">
                    <div class="tabs is-centered is-boxed">
                        <ul>
                            <li class="is-active"><a>Especificaciones</a></li>
                            <li><a>Origen</a></li>
                            <li><a>Preparación</a></li>
                        </ul>
                    </div>

                    <div class="box">
                        <h3 class="title is-4">Detalles del Grano</h3>
                        <table class="table is-fullwidth is-striped is-specs">
                            <tbody>
                                <tr>
                                    <th>Región</th>
                                    <td>Huila, Colombia</td>
                                </tr>
                                <tr>
                                    <th>Altura</th>
                                    <td>1.600 - 1.800 m.s.n.m</td>
                                </tr>
                                <tr>
                                    <th>Proceso</th>
                                    <td>Lavado, secado al sol</td>
                                </tr>
                                <tr>
                                    <th>Notas de Cata</th>
                                    <td>Cacao, Nuez, Caramelo</td>
                                </tr>
                                <tr>
                                    <th>Nivel de Tueste</th>
                                    <td>Oscuro (Dark Roast)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="section">
        <div class="container">
            <h3 class="title is-3 has-text-centered mb-5">También te podría gustar</h3>
            <div class="columns">
                <div class="column is-4">
                    <div class="card">
                        <div class="card-image">
                            <figure class="image is-4by3">
                                <img src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&amp;fit=crop&amp;w=600&amp;q=80">
                            </figure>
                        </div>
                        <div class="card-content">
                            <p class="title is-5">House Blend</p>
                            <p class="subtitle is-6">$22.50</p>
                        </div>
                    </div>
                </div>
                <div class="column is-4">
                    <div class="card">
                        <div class="card-image">
                            <figure class="image is-4by3">
                                <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&amp;fit=crop&amp;w=600&amp;q=80">
                            </figure>
                        </div>
                        <div class="card-content">
                            <p class="title is-5">Sumatra Mandheling</p>
                            <p class="subtitle is-6">$24.00</p>
                        </div>
                    </div>
                </div>
                <div class="column is-4">
                    <div class="card">
                        <div class="card-image">
                            <figure class="image is-4by3">
                                <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&amp;fit=crop&amp;w=600&amp;q=80">
                            </figure>
                        </div>
                        <div class="card-content">
                            <p class="title is-5">French Roast</p>
                            <p class="subtitle is-6">$19.50</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
<style>
        /* Mismos colores que el index */
        :root {
            --coffee-primary: #6F4E37;
            --coffee-secondary: #ECF0F1;
            --coffee-accent: #D2691E;
        }

        .navbar { background-color: var(--coffee-primary); }
        .navbar-item, .navbar-link, .navbar-burger { color: white !important; }
        
        .button.is-coffee {
            background-color: var(--coffee-primary);
            color: white;
            transition: 0.3s;
        }
        .button.is-coffee:hover {
            background-color: var(--coffee-accent);
        }

        .product-price {
            font-size: 2rem;
            color: var(--coffee-primary);
            font-weight: bold;
        }

        /* Estilo para la tabla de especificaciones */
        .table.is-specs th {
            color: var(--coffee-primary);
            background-color: #fcf8f5;
            width: 30%;
        }
    </style>