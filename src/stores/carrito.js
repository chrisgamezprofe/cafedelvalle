import { defineStore } from 'pinia'
import { push } from 'notivue'

export const useCarritoStore = defineStore('carrito', {
  state: () => ({
    items: []
  }),

  getters: {
    total(state) {
      return state.items.reduce((s, i) => s + i.precio * i.cantidad, 0)
    },
    totalItems(state) {
      return state.items.reduce((s, i) => s + i.cantidad, 0)
    }
  },

  actions: {
    agregar(producto, cantidad = 1) {
      const existe = this.items.find(i => i.id === producto.id)

      if (existe) {
        existe.cantidad += cantidad
      } else {
        this.items.push({ ...producto, cantidad })
      }

      push.success(`Se agregó ${cantidad} producto${cantidad > 1 ? 's' : ''} al pedido`)
    },

    disminuir(id) {
      const item = this.items.find(i => i.id === id)
      if (!item) return

      if (item.cantidad > 1) {
        item.cantidad--
      } else {
        this.items = this.items.filter(i => i.id !== id)
        push.info('Producto eliminado del carrito')
      }
    },

    quitar(id) {
      this.items = this.items.filter(i => i.id !== id)
      push.info('Producto eliminado del carrito')
    },

    vaciar() {
      this.items = []
      push.warning('Carrito vaciado')
    }
  },

  persist: true
})
