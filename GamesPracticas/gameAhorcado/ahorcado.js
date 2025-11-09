let palabras = [["atlantico", "Un océano"], ["ordenador", "Una máquina"], ["laurel", "Un árbol"], ["plaza", "Espacio público"], ["rueda", "Gran invento"], ["cereza", "Una fruta"], ["petanca", "Un juego"], ["higuera", "Un árbol"], ["everest", "Un monte"], ["relampago", "Antecede al trueno"], ["jirafa", "Un animal"], ["luxemburgo", "Un país"], ["uruguay", "Un país"], ["ilustracion", "Representación gráfica"], ["excursion", "Actividad en la naturaleza"], ["empanadilla", "De la panadería"], ["pastel", "De la pastelería"], ["colegio", "Lugar para estudiar"], ["carrera", "Competición"], ["mermelada", "Confitura"]];
let palabra = "";
let ran;
let palabraOculta = [];
let hueco = document.getElementById("palabra");
let cont = 6
let buttons = document.getElementsByClassName('letra');
let btnInicio = .getElementById(reset);


function generaPalabra() {
    ran = (Math.random() * 19).toFixed(0);
    palabra = palabras[ran][0].toUpperCase();
    console.log(palabra);
}


function pintarGuiones(num) {
    for (var i = 0; i < num; i++) {
        oculta[i] = "_";
    }
    hueco.innerHTML = oculta.join("");
}


function generaABC(a, z) {
    document.getElementById("abecedario").innerHTML = "";
    let i = a.charCodeAt(0), j = z.charCodeAt(0);
    let letra = "";
    for (; i <= j; i++) {
        letra = String.fromCharCode(i).toUpperCase();
        document.getElementById("abecedario").innerHTML += "<button value='" + letra + "' onclick='intento(\"" + letra + "\")' class='letra' id='" + letra + "'>" + letra + "</button>";
        if (i == 110) {
            document.getElementById("abecedario").innerHTML += "<button value='Ñ' onclick='intento(\"Ñ\")' class='letra' id='" + letra + "'>Ñ</button>";
        }
    }
}

function intento(letra) {
    document.getElementById(letra).disabled = true;
    if(palabra.indexOf(letra) != -1) {
        for(let i=0; i<palabra.length; i++) {
            if (palabra[i]==letra) oculta[i] = letra;
        }
        hueco.innerHTML = oculta.join("");
        document.getElementById("acierto").innerHTML = "BIen!";
        document.getElementById("acierto").className += "acierto verde";
    }else{
        cont--;
        document.getElementById("intentos").innerHTML = cont;
        documen
    }
}
