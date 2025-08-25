let amigos = [];

function adicionarAmigo() {
    const input = document.getElementById('nome-amigo');
    const nome = input.value.trim();
    if (nome === "") {
        alert("Por favor, insira um nome.");
        return;
    }
    amigos.push(nome);
    input.value = "";
    mostrarAmigos();

    // Exibe mensagem de sucesso
    const mensagem = document.getElementById('mensagem-sucesso');
    if (mensagem) {
        mensagem.textContent = "Adicionado com sucesso!";
        mensagem.style.display = "block";
        setTimeout(() => {
            mensagem.style.display = "none";
        }, 2000);
    }
}

function mostrarAmigos() {
     const lista = document.getElementById('lista-amigos');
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
    const resultado = document.getElementById('resultado-sorteio');
    resultado.innerHTML = `Amigo sorteado: <strong>${amigoSorteado}</strong>`;
}

