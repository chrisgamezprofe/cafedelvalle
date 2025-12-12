import axios from "axios";
import { defineStore } from "pinia";
import { URL_BASE_API } from './../utils/constants'

export const useProductosStore = defineStore('productos',{
    state:()=>({
        productos:[],
        pagina:1,
        limite:6,
        producto: null
    }),

    actions:{
        async fetchProductos(pagina=1){
            const {data} = await axios.get(`${URL_BASE_API}/productos?page=${pagina}&limit=${this.limite}`)
            this.productos = data
            this.pagina = data.pagina
        },
        async fetchProducto(id){
            const {data} = await axios.get(`${URL_BASE_API}/productos/${id}`)
            this.producto = data
        },
    }
})