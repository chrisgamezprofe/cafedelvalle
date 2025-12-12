<script setup>
import {storeToRefs} from 'pinia'
import { useCarritoStore } from './../stores/carrito'

const carrito = useCarritoStore()
const { totalItems } = storeToRefs(carrito)

</script>

<template>
    <nav class="navbar is-fixed-top" role="navigation" aria-label="main navigation">
        <div class="container">
            <div class="navbar-brand">
                <a class="navbar-item" href="#">
                    <i class="fas fa-mug-hot fa-lg mr-2"></i>
                    <strong>CAFÉ DEL VALLE</strong>
                </a>

                <a role="button" class="navbar-burger" aria-label="menu" aria-expanded="false" data-target="navbarBasic">
                    <span aria-hidden="true"></span>
                    <span aria-hidden="true"></span>
                    <span aria-hidden="true"></span>
                </a>
            </div>

            <div id="navbarBasic" class="navbar-menu">
                <div class="navbar-end">
                    <router-link to="/" class="navbar-item">Inicio</router-link>
                    <a class="navbar-item">Nuestros Granos</a>
                    <a class="navbar-item">Accesorios</a>
                    <div class="navbar-item">
                        <router-link to="/pedido">
                            <div class="button is-light">
                                <span class="icon">
                                    <i class="fas fa-shopping-cart"></i>
                                </span>
                                <span id="cart-count">{{ totalItems }}</span>
                            </div>
                        </router-link>
                    </div>
                </div>
            </div>
        </div>
    </nav>

</template>
<style>
        /* Personalización ligera para colores "Café" */
        :root {
            --coffee-primary: #6F4E37; /* Marrón Café */
            --coffee-secondary: #ECF0F1;
            --coffee-accent: #D2691E; /* Chocolate */
        }

        .navbar {
            background-color: var(--coffee-primary);
        }
        .navbar-item, .navbar-link, .navbar-burger {
            color: white !important;
        }
        .button.is-coffee {
            background-color: var(--coffee-primary);
            color: white;
            transition: 0.3s;
        }
        .button.is-coffee:hover {
            background-color: var(--coffee-accent);
        }
        .hero {
            background-image: url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80');
            background-size: cover;
            background-position: center;
            position: relative;
        }
        /* Capa oscura sobre la imagen del hero para que se lea el texto */
        .hero::before {
            content: "";
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background-color: rgba(0,0,0,0.5);
        }
        .hero-body {
            position: relative;
            z-index: 1;
        }
        .card {
            height: 100%;
            display: flex;
            flex-direction: column;
            transition: transform 0.2s;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        .card-footer {
            margin-top: auto;
            border-top: none;
            padding: 1.5rem;
        }
        .tag.is-price {
            font-size: 1.25rem;
            font-weight: bold;
            color: var(--coffee-primary);
        }
    </style>