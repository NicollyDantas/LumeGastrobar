
// LISTA

const produtos = [

    {
        id: 1,
        nome: "Hambúrguer Artesanal",
        descricao: "Hambúrguer com queijo, salada e molho especial.",
        preco: 32.00,
        categoria: "comidas",
        imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 2,
        nome: "Batata Especial",
        descricao: "Batatas fritas com queijo e temperos.",
        preco: 24.00,
        categoria: "comidas",
        imagem: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 3,
        nome: "Pizza da Casa",
        descricao: "Pizza artesanal com ingredientes especiais.",
        preco: 45.00,
        categoria: "comidas",
        imagem: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },

    {
        id: 4,
        nome: "Suco Natural",
        descricao: "Suco natural de frutas.",
        preco: 12.00,
        categoria: "nao-alcoolicas",
        imagem: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    },
    {
        id: 5,
        nome: "Refrigerante",
        descricao: "Refrigerante gelado.",
        preco: 8.00,
        categoria: "nao-alcoolicas",
        imagem: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=500"
    },
    {
        id: 6,
        nome: "Água Mineral",
        descricao: "Água mineral com ou sem gás.",
        preco: 5.00,
        categoria: "nao-alcoolicas",
        imagem: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500"
    },

    {
        id: 7,
        nome: "Limonada Especial",
        descricao: "Limão, hortelã e água com gás.",
        preco: 16.00,
        categoria: "drinks",
        imagem: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=687"
    },

    {
        id: 8,
        nome: "Drink Tropical",
        descricao: "Abacaxi, morango e frutas cítricas.",
        preco: 18.00,
        categoria: "drinks",
        imagem: "https://images.unsplash.com/photo-1625321643320-5321f48312b2?q=80&w=687"
    },

    {
        id: 9,
        nome: "Brownie com Sorvete",
        descricao: "Brownie de chocolate com sorvete.",
        preco: 20.00,
        categoria: "sobremesas",
        imagem: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
    },
    {
        id: 10,
        nome: "Cheesecake",
        descricao: "Cheesecake com cobertura de frutas.",
        preco: 18.00,
        categoria: "sobremesas",
        imagem: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500"
    }
];

// ----------------------------------------------

let carrinho = [];

function mostrarProdutos(lista) {

    const container = document.getElementById("lista-produtos");

    container.innerHTML = "";

    lista.forEach(produto => {

        container.innerHTML += `
            <div class="produto">

                <img src="${produto.imagem}"
                     alt="${produto.nome}"
                     loading="lazy">

                <h3>${produto.nome}</h3>

                <p>${produto.descricao}</p>

                <span class="preco">
                    R$ ${produto.preco.toFixed(2)}
                </span>

                <button onclick="adicionarCarrinho(${produto.id})">
                    Adicionar ao carrinho
                </button>

            </div>
        `;
    });
}




function filtrarProdutos(categoria, botao) {

    document.querySelectorAll(".categoria").forEach(item => {
        item.classList.remove("ativa");
    });


    botao.classList.add("ativa");

    const container = document.getElementById("lista-produtos");


    if (categoria === "alcoolicas") {

        container.innerHTML = `
            <p>
                A categoria de bebidas alcoólicas é destinada apenas para maiores de 18 anos. Por favor solicite o garçom
                para que a compra seja realizada.
            </p>
        `;

        return;
    }


    const produtosFiltrados = produtos.filter(produto => {
        return produto.categoria === categoria;
    });

    mostrarProdutos(produtosFiltrados);
}


// ADICIONAR PRODUTO 

function adicionarCarrinho(id) {

    const produto = produtos.find(item => item.id === id);

    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {

        itemExistente.quantidade++;

    } else {

        carrinho.push({
            ...produto,
            quantidade: 1
        });

    }

    atualizarCarrinho();

    alert(produto.nome + " adicionado ao carrinho!");
}


//  ATUALIZAR 

function atualizarCarrinho() {

    const container = document.getElementById("itens-carrinho");

    const contador = document.getElementById("contador-carrinho");

    const totalElemento = document.getElementById("total");

    container.innerHTML = "";

    let total = 0;

    let quantidadeTotal = 0;

    carrinho.forEach(item => {

        const subtotal = item.preco * item.quantidade;

        total += subtotal;

        quantidadeTotal += item.quantidade;

        container.innerHTML += `

            <div class="item-carrinho">

                <div>
                    <strong>${item.nome}</strong>

                    <p>
                        R$ ${item.preco.toFixed(2)}
                        x ${item.quantidade}
                    </p>
                </div>

                <button onclick="removerCarrinho(${item.id})">
                    Remover
                </button>

            </div>

        `;
    });

    contador.textContent = quantidadeTotal;

    totalElemento.textContent = total.toFixed(2);
}


//  EXCLUIR

function removerCarrinho(id) {

    carrinho = carrinho.filter(item => item.id !== id);

    atualizarCarrinho();

}


//  A/F CARRINHO

function abrirCarrinho() {

    document.getElementById("carrinho").style.display = "flex";

}

function fecharCarrinho() {

    document.getElementById("carrinho").style.display = "none";

}


// FINALIZAR 

function finalizarPedido() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;
    }

    const tipoPedido = document.querySelector(
        'input[name="tipo-pedido"]:checked'
    ).value;

    const total = carrinho.reduce((soma, item) => {
        return soma + item.preco * item.quantidade;
    }, 0);

    alert(
        "Pedido realizado com sucesso!\n\n" +
        "Tipo: " + tipoPedido + "\n" +
        "Total: R$ " + total.toFixed(2) +
        "\n\nEsta é uma simulação acadêmica."
    );

    carrinho = [];

    atualizarCarrinho();

    fecharCarrinho();

}


//  GARÇOM

function solicitarGarcom() {

    alert(
        "Solicitação registrada!\n\n" +
        "Um garçom será chamado para atendê-lo.\n\n");
}


// 11. RESERVA

document.getElementById("form-reserva").addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value;

        const data = document.getElementById("data").value;

        const horario = document.getElementById("horario").value;

        const pessoas = document.getElementById("pessoas").value;

        alert(
            "Reserva solicitada!\n\n" +
            "Nome: " + nome + "\n" +
            "Data: " + data + "\n" +
            "Horário: " + horario + "\n" +
            "Pessoas: " + pessoas +
            "\n\nEsta é uma simulação acadêmica."
        );

        this.reset();

    }
);


//  AVALIAÇÃO

document.getElementById("form-avaliacao").addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const nome = document.getElementById("avaliador").value;

        const nota = Number(document.getElementById("nota").value);

        const comentario = document.getElementById("comentario").value;

        // Cria o cartão da avaliação
        const avaliacao = document.createElement("div");

        avaliacao.classList.add("avaliacao-item");

        const titulo = document.createElement("h3");
        titulo.textContent = nome;

        const estrelas = document.createElement("p");
        estrelas.classList.add("estrelas");
        estrelas.textContent = "★".repeat(nota);

        const texto = document.createElement("p");
        texto.textContent = comentario;

        avaliacao.appendChild(titulo);
        avaliacao.appendChild(estrelas);
        avaliacao.appendChild(texto);

        document.getElementById("lista-avaliacoes").prepend(avaliacao);

        alert("Obrigado por avaliar o Lume Gastrobar!");

        this.reset();

    }
);


// INICIO

mostrarProdutos(
    produtos.filter(produto => produto.categoria === "comidas")
);

atualizarCarrinho();
