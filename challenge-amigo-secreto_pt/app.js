let amigos = [];

function adicionarAmigo() {
    const input = document.getElementById('amigo'); // Corrigido para 'amigo'
    const nome = input.value.trim();
    if (nome === "") {
        alert("Por favor, insira um nome.");
        return;
    }
    amigos.push(nome);
    input.value = "";
    mostrarAmigos();
}

function mostrarAmigos() {
    const lista = document.getElementById('listaAmigos'); // Corrigido para 'listaAmigos'
    lista.innerHTML = "";
    for (const nome of amigos) { 
        const li = document.createElement('li');
        li.textContent = nome;
        lista.appendChild(li);
    }   
}

function sortearAmigo() {
    if (amigos.length <= 0) {
        alert("Nenhum amigo disponível para sortear.");
        return;
    }
    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>Amigo sorteado: <strong>${amigoSorteado}</strong></li>`;
}

function limparLista() {
    amigos = [];
    mostrarAmigos();
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = "";
}

