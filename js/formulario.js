// ROL A — FORMULARIO
// Solo debes modificar este archivo durante tu primer reto.
import { crearIncidencia } from "./estado.js";
import { renderizar, mostrarMensaje } from "./interfaz.js";

export function iniciarFormulario() {
  const formulario = document.querySelector("#form-incidencia");

  formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const datos = new FormData(formulario);
    const titulo = datos.get("titulo");
    const prioridad = datos.get("prioridad");

    if (typeof titulo !== "string" || titulo.trim().length < 3) {
      mostrarMensaje("El título debe tener al menos 3 caracteres.");
      return;
    }

    const creada = crearIncidencia({ titulo, prioridad });
    if (creada) {
      renderizar();
      formulario.reset();
    }
    mostrarMensaje(datos);
  })
  // 2. Usa evento.preventDefault() para impedir la recarga de la página.
  // 3. Lee el título y la prioridad con new FormData(formulario).
  // 4. Comprueba que el título, sin espacios en los extremos, tenga >= 3 caracteres.
  // 5. Llama a crearIncidencia({ titulo, prioridad }).
  // 6. Si se ha creado, llama a renderizar() y formulario.reset().
  // 7. Usa mostrarMensaje() para informar del resultado.

  // PISTA: formulario.addEventListener("submit", evento => { ... });
  // PISTA: const datos = new FormData(formulario);
  // PISTA: datos.get("titulo") y datos.get("prioridad")

  // Mientras esta función esté incompleta, el formulario no añade tarjetas.
  // void formulario;
  // void crearIncidencia;
  // void renderizar;
  // void mostrarMensaje;
}
