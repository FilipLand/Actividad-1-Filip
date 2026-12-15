const boton = document.querySelector("#boton");
const tarjeta = document.querySelector("#tarjeta");
const contenedor = document.querySelector("#contenedor");

boton.addEventListener("click", () => {
    console.log("BOTÓN");
});

tarjeta.addEventListener("click", () => {
    console.log("TARJETA");
});
contenedor.addEventListener("click", () => {
    console.log("CONTENEDOR");
});

contenedor.addEventListener("click", evento => {
    console.log("-----------------------\nTarget y currentTarget");
    console.log(evento.target.id);
    console.log(evento.currentTarget.id);
});

contenedor.addEventListener("click", () => {
console.log("CAPTURA - CONTENEDOR \n-----------------------");
}, {
    capture: true
});
tarjeta.addEventListener("click" , () => {
console.log("CAPTURA - TARJETA \n-----------------------");
}, {
    capture: true
});
