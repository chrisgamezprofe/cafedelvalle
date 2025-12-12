<script setup>
import { onMounted, ref } from 'vue'
import {useRoute,useRouter} from 'vue-router'
import { useCarritoStore } from './../stores/carrito'
import {storeToRefs} from 'pinia'

const route = useRoute()
const router = useRouter()
const carrito = useCarritoStore()
const { totalItems } = storeToRefs(carrito)

onMounted(()=> {
    if(totalItems.value===0){
        router.push('/')
    }
})


</script>

<template>
    <section class="section mt-6 pt-6">
        <div class="container">
            
            <ul class="steps">
                <li class="step-item"><i class="fas fa-check"></i> Carrito</li>
                <li class="step-item is-active">2. Datos y Envío</li>
                <li class="step-item">3. Pago</li>
            </ul>

            <h1 class="title is-3 mb-5">Finalizar Compra</h1>

            <div class="columns is-variable is-6">
                
                <div class="column is-7-desktop is-12-tablet">
                    
                    <div class="box mb-5">
                        <h3 class="title is-5 mb-4"><i class="fas fa-shopping-basket mr-2"></i> Tu Pedido ({{totalItems}} Items)</h3>
                        
                        <article class="media" v-for="item in carrito.items" :key="item.id">
                            <figure class="media-left">
                                <p class="image">
                                    <img :src="item.imagenes[0]"  style="width:150px; height:100px">
                                </p>
                            </figure>
                            <div class="media-content">
                                <div class="content">
                                    <p>
                                        <strong>{{item.nombre}}</strong> <br>
                                        <small class="has-text-grey">Molienda: {{item.tipo_molienda[0]}}</small>
                                    </p>
                                    <button class="button" @click="carrito.agregar(item,1)">
                                        +
                                    </button>
                                        {{item.cantidad}}
                                    <button class="button" @click="carrito.disminuir(item.id)">
                                        -
                                    </button>

                                    <button class="button" @click="carrito.quitar(item.id)">
                                        Quitar
                                    </button>
                                </div>
                            </div>
                            <div class="media-right has-text-right">
                                <p class="is-size-5 has-text-weight-bold">${{item.precio}}</p>
                                <div class="field has-addons is-justify-content-flex-end">
                                    <p class="control">
                                        <a class="button is-small is-static">x{{item.cantidad}}</a>
                                    </p>
                                </div>
                            </div>
                        </article>

                        <hr>

                    </div>

                    <div class="box">
                        <h3 class="title is-5 mb-4"><i class="fas fa-truck mr-2"></i> Datos de Envío</h3>
                        
                        <div class="columns">
                            <div class="column is-6">
                                <div class="field">
                                    <label class="label">Nombre</label>
                                    <div class="control has-icons-left">
                                        <input class="input" type="text" placeholder="Tu nombre">
                                        <span class="icon is-small is-left"><i class="fas fa-user"></i></span>
                                    </div>
                                </div>
                            </div>
                            <div class="column is-6">
                                <div class="field">
                                    <label class="label">Apellido</label>
                                    <div class="control">
                                        <input class="input" type="text" placeholder="Tu apellido">
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="field">
                            <label class="label">Email</label>
                            <div class="control has-icons-left">
                                <input class="input" type="email" placeholder="ejemplo@correo.com">
                                <span class="icon is-small is-left"><i class="fas fa-envelope"></i></span>
                            </div>
                        </div>

                        <div class="field">
                            <label class="label">Dirección</label>
                            <div class="control has-icons-left">
                                <input class="input" type="text" placeholder="Calle 123 # 45-67">
                                <span class="icon is-small is-left"><i class="fas fa-map-marker-alt"></i></span>
                            </div>
                        </div>

                        <div class="columns">
                            <div class="column is-6">
                                <div class="field">
                                    <label class="label">Ciudad</label>
                                    <div class="control">
                                        <input class="input" type="text" placeholder="Bogotá">
                                    </div>
                                </div>
                            </div>
                            <div class="column is-6">
                                <div class="field">
                                    <label class="label">Código Postal</label>
                                    <div class="control">
                                        <input class="input" type="text" placeholder="110111">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <div class="column is-5-desktop is-12-tablet">
                    <div class="card order-summary-card">
                        <div class="card-content">
                            <h3 class="title is-4">Resumen</h3>
                            
                            <div class="level is-mobile mb-2">
                                <div class="level-left">Subtotal</div>
                                <div class="level-right">${{carrito.total}}</div>
                            </div>
                            <div class="level is-mobile mb-2">
                                <div class="level-left">Envío (Estándar)</div>
                                <div class="level-right">$5.00</div>
                            </div>
                            <div class="level is-mobile mb-4 has-text-grey-light">
                                <div class="level-left">Impuestos (19%)</div>
                                <div class="level-right">${{(carrito.total*0.19)}}</div>
                            </div>

                            <hr>

                            <div class="level is-mobile mb-5">
                                <div class="level-left"><span class="title is-4">Total</span></div>
                                <div class="level-right"><span class="title is-4 has-text-primary-dark" style="color: var(--coffee-primary);">${{carrito.total+(carrito.total*0.19)+5}}</span></div>
                            </div>

                            <router-link  :to="totalItems>0?'/pago':'/'" class="button is-coffee is-fullwidth is-medium is-rounded shadow">
                                {{totalItems>0?'Confirmar y Pagar':'Ir a Catálogo'}}
                            </router-link>
                            
                            <p class="help has-text-centered mt-3">
                                <i class="fas fa-lock"></i> Pago 100% seguro y encriptado.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<style>
        :root {
            --coffee-primary: #6F4E37;
            --coffee-secondary: #ECF0F1;
            --coffee-accent: #D2691E;
        }

        body { background-color: #fdfbf7; } /* Fondo crema muy suave */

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

        /* Estilos del resumen lateral */
        .order-summary-card {
            background-color: white;
            border-radius: 8px;
            box-shadow: 0 2px 15px rgba(0,0,0,0.05);
            position: sticky;
            top: 5rem; /* Se queda fijo al hacer scroll */
        }

        /* Pasos de compra (Wizard) */
        .steps {
            display: flex;
            justify-content: center;
            margin-bottom: 2rem;
            list-style: none;
        }
        .step-item {
            margin: 0 1rem;
            color: #b5b5b5;
            font-weight: bold;
        }
        .step-item.is-active {
            color: var(--coffee-primary);
            border-bottom: 2px solid var(--coffee-primary);
        }

        /* Imagen pequeña en la lista */
        .item-thumbnail {
            width: 64px;
            height: 64px;
            object-fit: cover;
            border-radius: 4px;
        }
    </style>