var estadoSemaforo = "verde";
var contador = 0;

function mostrarEstado() {
    console.log("Semáforo: " + estadoSemaforo);
}


while (contador < 10) {  // Se ejecuta el ciclo 
    mostrarEstado();

    if (estadoSemaforo === "verde") {
        // Cambiar de verde a amarillo
        estadoSemaforo = "amarillo";
    } else if (estadoSemaforo === "amarillo") {
        // Cambiar de amarillo a rojo
        estadoSemaforo = "rojo";
    } else if (estadoSemaforo === "rojo") {
        // Cambiar de rojo a verde
        estadoSemaforo = "verde";
    }

    contador++;
}



// Iniciar hora en minutos (00:00 son 0 minutos y 04:30 son 270 min)

var minutos = 0; // (0 min) (00:00 horas)
var estadoSemaforo = "verde"; 

function mostrarEstado(hora, estado){

  console.log("Hora: " + hora + " - Semaforo: "+ estado);
}

while (minutos <= 270){
    var horas = Math,floor(minutos /60);
    var minutosRestantes 


}