let numeroSecreto = 0;
let intentos = 0;
let listaDeNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento("p", `¡Acertaste! El número era ${numeroSecreto}. Lo hiciste en ${intentos} ${intentos === 1 ? "intento" : "intentos"}.`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El número secreto es menor");
        } else {
            asignarTextoElemento("p", "El número secreto es mayor");
        }
        intentos++;
        limpiarCaja();
    }
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaDeNumerosSorteados);
    //ya sorteamos todos los numeros
    if(listaDeNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'ya se sortearon todos los numeros posibles');
    } else {
        //si el numero generado esta en la lista
        if(listaDeNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();

        }else{
            listaDeNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
}
}

function condicionesIniciales(){
    asignarTextoElemento("h1", "Juego del Número Secreto");
    asignarTextoElemento("p", `}Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //indicar mensaje de intervalos de número
    //generar el número aleatorio
    //inicializar numeros de intentos
    condicionesIniciales();
    //deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');

}

condicionesIniciales();


