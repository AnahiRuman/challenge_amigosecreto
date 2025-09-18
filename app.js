// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === '') {
        alert('Por favor, ingresa un nombre válido.');
        return;
    }

    amigos.push(nombre);

    const lista = document.getElementById('listaAmigos');
    const li = document.createElement('li');
    li.textContent = nombre;
    li.className = 'name-item';
    lista.appendChild(li);

    input.value = '';
    input.focus();
}

function sortearAmigo() {
    const resultado = document.getElementById('resultado');

    resultado.innerHTML = '';

    if (amigos.length === 0) {
        alert('No hay amigos agregados. Por favor, añade al menos uno.');
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];

    const li = document.createElement('li');
    li.textContent = `🎉 ¡El amigo secreto sorteado es: ${amigoSorteado}!`;
    li.className = 'result-item';
    resultado.appendChild(li);

    resultado.scrollIntoView({ behavior: 'smooth' });
}