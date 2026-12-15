// ROL B — DELEGACIÓN DE EVENTOS
// Solo debes modificar este archivo durante tu primer reto.
import { alternarResuelta, eliminarIncidencia } from "./estado.js";
import { renderizar, mostrarMensaje } from "./interfaz.js";

export function iniciarAcciones() {
  const lista = document.querySelector("#lista-incidencias");

  // RETO B — Completa estos pasos:

  lista.addEventListener("click",evento=>{
   const boton = evento.target.closest("button[data-accion]")
    if(!boton|| !lista.contains(boton))return;
    const accion = boton.dataset.accion;
    const id =Number(boton.dataset.id);
    if(accion === "alternar"){
      alternarResuelta(id);
    }else if(accion === "eliminar"){
      eliminarIncidencia(id);
    }else{
      return;
    }
    renderizar();
    mostrarMensaje();
  });
 
  // Mientras esta función esté incompleta, las tarjetas se ven pero no reaccionan.
  // void lista;
  // void alternarResuelta;
  // void eliminarIncidencia;
  // void renderizar;
  // void mostrarMensaje;
}
