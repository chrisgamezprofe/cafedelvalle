<script setup>
import { onMounted, ref,computed, watch, nextTick } from 'vue'
import {useRouter} from 'vue-router'
import { useCarritoStore } from './../stores/carrito'
import {storeToRefs} from 'pinia'

const router = useRouter()
const carrito = useCarritoStore()
const { totalItems } = storeToRefs(carrito)

onMounted(()=> {
    if(totalItems.value===0){
        router.push('/')
    }
})


const inputNumber = ref('');
const cardName = ref('');
const inputExpiry = ref('');
const cvv = ref('');

// Estado de la UI
const isLoading = ref(false);
const isModalActive = ref(false);

// =======================================================
// 2. PROPIEDADES COMPUTADAS (computed)
// =======================================================

// Formatea el número de tarjeta con espacios (solo para visualización)
const formattedCardNumber = computed(() => {
  const cleanValue = inputNumber.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  return cleanValue.match(/.{1,4}/g)?.join(' ') || '';
});

// Formatea el vencimiento (MM/YY) (solo para visualización)
const formattedCardExpiry = computed(() => {
  const cleanValue = inputExpiry.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  if (cleanValue.length >= 2) {
    return cleanValue.substring(0, 2) + '/' + cleanValue.substring(2, 4);
  }
  return cleanValue;
});

// =======================================================
// 3. WATCHERS (watch)
// =======================================================

// Watcher para el formato del número de tarjeta DENTRO del input
watch(inputNumber, (newValue) => {
  const cleanValue = newValue.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  const formatted = cleanValue.match(/.{1,4}/g)?.join(' ') || '';

  if (formatted !== newValue) {
    // Usamos nextTick (similar a $nextTick)
    nextTick(() => {
      inputNumber.value = formatted;
    });
  }
});

// Watcher para el formato del vencimiento (MM/YY) DENTRO del input
watch(inputExpiry, (newValue) => {
  let cleanValue = newValue.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  let formatted = cleanValue;

  if (cleanValue.length > 2) {
    formatted = cleanValue.substring(0, 2) + '/' + cleanValue.substring(2, 4);
  }
  
  // Limitar la longitud final (MM/YY)
  if (formatted.length > 5) {
      formatted = formatted.substring(0, 5);
  }

  if (formatted !== newValue) {
    nextTick(() => {
      inputExpiry.value = formatted;
    });
  }
});


// =======================================================
// 4. MÉTODOS (Funciones)
// =======================================================

const submitPayment = () => {
  // 1. Activar estado de carga
  isLoading.value = true;

  // 2. Simular espera de red (3 segundos)
  setTimeout(() => {
    // 3. Desactivar carga
    isLoading.value = false;
    
    // 4. Mostrar modal
    isModalActive.value = true;
    
    // Opcional: Resetear el formulario después del éxito
    inputNumber.value = '';
    cardName.value = '';
    inputExpiry.value = '';
    cvv.value = '';
    carrito.vaciar()
    router.push("/")
  }, 3000);
};
</script>

<template>
  <div>
   
    <section class="section mt-6 pt-6">
      <div class="container">
        <div class="columns is-centered">
          <div class="column is-5">
            <div class="credit-card-display">
              <div class="is-flex is-justify-content-space-between">
                <div class="chip"></div>
                <i class="fab fa-cc-visa fa-2x"></i>
              </div>
              <div class="card-number-display">
                {{ formattedCardNumber || '#### #### #### ####' }}
              </div>
              <div class="card-details-display">
                <div>
                  <span class="card-label">Titular</span>
                  <span>{{ cardName.toUpperCase() || 'NOMBRE APELLIDO' }}</span>
                </div>
                <div>
                  <span class="card-label">Expira</span>
                  <span>{{ formattedCardExpiry || 'MM/YY' }}</span>
                </div>
              </div>
            </div>

            <form @submit.prevent="submitPayment">
              <div class="field">
                <label class="label">Número de Tarjeta</label>
                <div class="control has-icons-left">
                  <input
                    class="input"
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    maxlength="19"
                    v-model="inputNumber"
                    required
                  />
                  <span class="icon is-small is-left"><i class="fas fa-credit-card"></i></span>
                </div>
              </div>

              <div class="field">
                <label class="label">Nombre del Titular</label>
                <div class="control has-icons-left">
                  <input
                    class="input"
                    type="text"
                    placeholder="Como aparece en la tarjeta"
                    maxlength="25"
                    v-model="cardName"
                    required
                  />
                  <span class="icon is-small is-left"><i class="fas fa-user"></i></span>
                </div>
              </div>

              <div class="columns is-mobile">
                <div class="column is-6">
                  <div class="field">
                    <label class="label">Vencimiento</label>
                    <div class="control has-icons-left">
                      <input
                        class="input"
                        type="text"
                        placeholder="MM/YY"
                        maxlength="5"
                        v-model="inputExpiry"
                        required
                      />
                      <span class="icon is-small is-left"><i class="fas fa-calendar-alt"></i></span>
                    </div>
                  </div>
                </div>
                <div class="column is-6">
                  <div class="field">
                    <label class="label">CVV</label>
                    <div class="control has-icons-left">
                      <input class="input" type="password" placeholder="123" maxlength="3" v-model="cvv" required/>
                      <span class="icon is-small is-left"><i class="fas fa-lock"></i></span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="field mt-5">
                <button
                  type="submit"
                  :class="['button is-pay is-large is-fullwidth', { 'is-loading': isLoading }]"
                  :disabled="isLoading"
                >
                  Pagar ${{(carrito.total+(carrito.total*0.19)+5)}}
                </button>
                <p class="help has-text-centered mt-2">
                  <i class="fas fa-shield-alt"></i> Transacción encriptada de extremo a extremo.
                </p>
              </div>
            </form>
          </div>

          <div class="column is-4 is-offset-1">
            <div class="box has-background-white-ter">
              <h3 class="title is-5">Resumen de la Orden</h3>
              <div class="is-flex is-justify-content-space-between mb-2" v-for="item in carrito.items" :key="item.id">
                <span>{{item.nombre}}</span>
                <span>{{item.precio * item.cantidad}}</span>
              </div>

              <hr class="has-background-grey-lighter" />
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
            </div>
            <article class="message is-info is-small mt-4">
              <div class="message-body">
                <strong>Nota para el desarrollador:</strong> Esta es una simulación. No introduzcas datos reales de tarjetas de crédito.
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <div :class="['modal', { 'is-active': isModalActive }]">
      <div class="modal-background"></div>
      <div class="modal-content">
        <div class="box has-text-centered py-6">
          <div class="success-icon">
            <i class="fas fa-check-circle"></i>
          </div>
          <h3 class="title is-3">¡Pago Exitoso!</h3>
          <p class="subtitle is-5">Tu pedido #8492 ha sido confirmado.</p>
          <p class="mb-5">Hemos enviado un recibo a tu correo electrónico. Prepararemos tu café de inmediato.</p>
          <router-link to="/" class="button is-coffee">Volver a la Tienda</router-link>
        </div>
      </div>
      <button class="modal-close is-large" aria-label="close" @click="isModalActive = false"></button>
    </div>
  </div>
</template>

<style scoped>
/* Las etiquetas <style> se convierten en scoped para que solo apliquen a este componente */

/* Variables originales */
:root {
  --coffee-primary: #6F4E37;
  --coffee-secondary: #ECF0F1;
  --coffee-dark: #3E2723;
}

/* El body solo aplica si el componente cubre toda la página,
   de lo contrario se definiría en el archivo CSS global. */
body {
  background-color: #f5f7fa;
}

.navbar {
  background-color: var(--coffee-primary);
}
.navbar-item,
.navbar-link {
  color: white !important;
}

/* Estilos de la Tarjeta de Crédito Visual */
.credit-card-display {
  background: linear-gradient(135deg, #485563, #29323c);
  border-radius: 15px;
  color: #fff;
  height: 220px;
  width: 100%;
  max-width: 400px;
  margin: 0 auto 2rem auto;
  padding: 25px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  font-family: 'Share Tech Mono', monospace;
}
.chip {
  width: 50px;
  height: 35px;
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  border-radius: 5px;
  margin-bottom: 20px;
}
.card-number-display {
  font-size: 1.6rem;
  letter-spacing: 2px;
  margin-bottom: 20px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
}
.card-details-display {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  text-transform: uppercase;
}
.card-label {
  font-size: 0.6rem;
  color: #bdc3c7;
  display: block;
  margin-bottom: 5px;
}

/* Botón de pago personalizado */
.button.is-pay {
  background-color: #27ae60;
  color: white;
  font-weight: bold;
  transition: all 0.3s;
}
.button.is-pay:hover {
  background-color: #219150;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(39, 174, 96, 0.4);
}

/* Botón de volver a la tienda personalizado (coffee) */
.button.is-coffee {
    background-color: var(--coffee-primary);
    color: white;
}
.button.is-coffee:hover {
    background-color: var(--coffee-dark);
    color: white;
}


/* Modal de éxito */
.success-icon {
  color: #27ae60;
  font-size: 4rem;
  margin-bottom: 1rem;
}
</style>