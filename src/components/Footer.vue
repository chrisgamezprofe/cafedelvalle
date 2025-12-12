<template>
    <footer class="footer has-background-light">
        <div class="content has-text-centered">
            <p>
                <strong>Café del Valle</strong> por <a href="#">Tu Nombre</a>.
                <br>
                Elaborado con <span class="has-text-danger">❤</span> y mucha cafeína usando
                <a href="https://bulma.io">Bulma CSS</a>.
            </p>
            <div class="mt-4">
                <span class="icon is-large has-text-grey"><i class="fab fa-instagram fa-2x"></i></span>
                <span class="icon is-large has-text-grey"><i class="fab fa-facebook fa-2x"></i></span>
                <span class="icon is-large has-text-grey"><i class="fab fa-twitter fa-2x"></i></span>
            </div>
        </div>
    </footer>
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