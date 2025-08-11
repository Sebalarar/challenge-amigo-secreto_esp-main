// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
const listaAmigos = [];
const listaAmigosUl = document.getElementById("listaAmigos");
const resultadoUl = document.getElementById("resultado");

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    // Validación
    if (nombre === "") {
        alert("Por favor, ingrese un nombre válido.");
        return;
    }

    if (listaAmigos.includes(nombre)) {
        alert("Este nombre ya fue ingresado.");
        return;
    }

    // Agregar nombre a la lista
    listaAmigos.push(nombre);
    mostrarLista();

    // Limpiar el campo de entrada
    input.value = "";
}

function mostrarLista() {
    listaAmigosUl.innerHTML = "";
    listaAmigos.forEach((nombre) => {
        const li = document.createElement("li");
        li.textContent = nombre;
        listaAmigosUl.appendChild(li);
    });
}

function sortearAmigo() {
    resultadoUl.innerHTML = "";

    if (listaAmigos.length < 2) {
        alert("Debes ingresar al menos 2 nombres para realizar el sorteo.");
        return;
    }

    // Copiar y desordenar lista
    let copia = [...listaAmigos];
    let mezcla;

    // Asegurar que nadie se asigne a sí mismo
    let intento = 0;
    do {
        mezcla = shuffleArray([...copia]);
        intento++;
        if (intento > 1000) {
            alert("No se pudo realizar un sorteo válido. Intenta de nuevo.");
            return;
        }
    } while (!esSorteoValido(listaAmigos, mezcla));

    // Mostrar resultados
    listaAmigos.forEach((nombre, i) => {
        const li = document.createElement("li");
        li.textContent = `${nombre} le regala a ${mezcla[i]}`;
        resultadoUl.appendChild(li);
    });
}

// Función para desordenar la lista (Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Asegura que nadie se asigne a sí mismo
function esSorteoValido(original, mezclada) {
    for (let i = 0; i < original.length; i++) {
        if (original[i] === mezclada[i]) {
            return false;
        }
    }
    return true;
}

// Reiniciar todo
function reiniciarSorteo() {
    if (confirm("¿Estás seguro de que deseas reiniciar la lista y los resultados?")) {
        listaAmigos.length = 0; // Vacía el arreglo
        listaAmigosUl.innerHTML = "";
        resultadoUl.innerHTML = "";
        document.getElementById("amigo").value = "";
    }
}
