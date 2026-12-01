// CATEGORIAS DO CARDÁPIO
const categorias = [
    { id: "hamburgueres", nome: "Hambúrgueres" },
    { id: "porcoes", nome: "Batatas e Porções" },
    { id: "bebidas", nome: "Bebidas" },
    { id: "milkshakes", nome: "Milkshakes" },
];

// MONTAR O ENDEREÇO DA FOTO NO PEXELS
function foto(id) {
    return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;
}

// TAMANHOS DOS REFRIGERANTES
const TAMANHOS_REFRI = [
    { nome: "Lata 350 ml", preco: 7.0 },
    { nome: "600 ml", preco: 9.0 },
    { nome: "1 L", preco: 11.0 },
    { nome: "2 L", preco: 15.0 },
];

// LISTA DE PRODUTOS
const produtos = [
    {
        id: 1,
        categoria: "hamburgueres",
        nome: "Brasa Clássico",
        descricao: "Hambúrguer na brasa, queijo, salada fresca e molho da casa.",
        preco: 22.0,
        imagem: foto(36869526),
    },
    {
        id: 2,
        categoria: "hamburgueres",
        nome: "Cheese Bacon",
        descricao: "Hambúrguer, queijo derretido e bacon crocante.",
        preco: 27.0,
        imagem: foto(9397242),
    },
    {
        id: 3,
        categoria: "hamburgueres",
        nome: "Duplo Brasa",
        descricao: "Duas carnes, queijo em dobro e muito sabor.",
        preco: 32.0,
        imagem: foto(14709723),
    },
    {
        id: 9,
        categoria: "hamburgueres",
        nome: "Triplo Monstro",
        descricao: "Três carnes na brasa com muito queijo derretido.",
        preco: 39.0,
        imagem: foto(12325120),
    },
    {
        id: 10,
        categoria: "hamburgueres",
        nome: "Barbecue Cebola",
        descricao: "Carne, cheddar, cebola caramelizada, alface e molho barbecue.",
        preco: 30.0,
        imagem: foto(12325104),
    },
    {
        id: 11,
        categoria: "hamburgueres",
        nome: "Australiano Cheddar",
        descricao: "Pão australiano, carne, cheddar cremoso e molhos.",
        preco: 29.0,
        imagem: foto(15523382),
    },
    {
        id: 4,
        categoria: "hamburgueres",
        nome: "Frango Crocante",
        descricao: "Filé de frango empanado, queijo e alface.",
        preco: 24.0,
        imagem: foto(9211149),
    },
    {
        id: 5,
        categoria: "hamburgueres",
        nome: "Veggie da Casa",
        descricao: "Hambúrguer vegetal, verduras frescas e molho cremoso.",
        preco: 25.0,
        imagem: foto(12431640),
    },
    {
        id: 6,
        categoria: "porcoes",
        nome: "Batata Frita Tradicional",
        descricao: "Porção sequinha e crocante, com molho.",
        preco: 14.0,
        imagem: foto(5779487),
    },
    {
        id: 12,
        categoria: "porcoes",
        nome: "Batata com Cheddar e Bacon",
        descricao: "Batata frita coberta com cheddar e bacon picado.",
        preco: 22.0,
        imagem: foto(37121075),
    },
    {
        id: 13,
        categoria: "porcoes",
        nome: "Batata com Molho Rosé",
        descricao: "Batata frita coberta com molho rosé da casa.",
        preco: 19.0,
        imagem: foto(27758758),
    },
    {
        id: 14,
        categoria: "porcoes",
        nome: "Batata Rústica",
        descricao: "Gomos com casca, dourados e temperados.",
        preco: 17.0,
        imagem: foto(34722097),
    },
    {
        id: 15,
        categoria: "porcoes",
        nome: "Batata Doce Frita",
        descricao: "Batata doce crocante, servida com molho.",
        preco: 18.0,
        imagem: foto(15801055),
    },
    {
        id: 16,
        categoria: "porcoes",
        nome: "Anéis de Cebola",
        descricao: "Cebola empanada e crocante, com molho.",
        preco: 19.0,
        imagem: foto(17313960),
    },
    {
        id: 17,
        categoria: "bebidas",
        nome: "Coca-Cola",
        descricao: "Lata, 600 ml, 1 L ou 2 L.",
        tamanhos: TAMANHOS_REFRI,
        imagem: foto(11256166),
    },
    {
        id: 18,
        categoria: "bebidas",
        nome: "Coca-Cola Zero",
        descricao: "Sem açúcar. Lata, 600 ml, 1 L ou 2 L.",
        tamanhos: TAMANHOS_REFRI,
        imagem: foto(19504042),
    },
    {
        id: 20,
        categoria: "bebidas",
        nome: "Guaraná Antarctica",
        descricao: "Lata, 600 ml, 1 L ou 2 L.",
        tamanhos: TAMANHOS_REFRI,
        imagem: foto(32183186),
    },
    {
        id: 27,
        categoria: "bebidas",
        nome: "Guaraná Antarctica Zero",
        descricao: "Sem açúcar. Lata, 600 ml, 1 L ou 2 L.",
        tamanhos: TAMANHOS_REFRI,
        imagem: foto(32183186),
        seloZero: true,
    },
    {
        id: 21,
        categoria: "bebidas",
        nome: "Fanta Laranja",
        descricao: "Lata, 600 ml, 1 L ou 2 L.",
        tamanhos: TAMANHOS_REFRI,
        imagem: foto(17408558),
    },
    {
        id: 28,
        categoria: "bebidas",
        nome: "Fanta Laranja Zero",
        descricao: "Sem açúcar. Lata, 600 ml, 1 L ou 2 L.",
        tamanhos: TAMANHOS_REFRI,
        imagem: foto(17408558),
        seloZero: true,
    },
    {
        id: 22,
        categoria: "bebidas",
        nome: "Sprite",
        descricao: "Lata, 600 ml, 1 L ou 2 L.",
        tamanhos: TAMANHOS_REFRI,
        imagem: foto(4161715),
    },
    {
        id: 29,
        categoria: "bebidas",
        nome: "Sprite Zero",
        descricao: "Sem açúcar. Lata, 600 ml, 1 L ou 2 L.",
        tamanhos: TAMANHOS_REFRI,
        imagem: foto(4161715),
        seloZero: true,
    },
    {
        id: 23,
        categoria: "bebidas",
        nome: "Água Mineral",
        descricao: "Garrafa de 500 ml, sem gás.",
        preco: 4.0,
        imagem: foto(1540235),
    },
    {
        id: 7,
        categoria: "milkshakes",
        nome: "Milkshake de Chocolate",
        descricao: "Cremoso, gelado e coberto com chantilly.",
        preco: 18.0,
        imagem: foto(32469289),
    },
    {
        id: 24,
        categoria: "milkshakes",
        nome: "Milkshake de Morango",
        descricao: "Morango cremoso com chantilly.",
        preco: 18.0,
        imagem: foto(10066812),
    },
    {
        id: 25,
        categoria: "milkshakes",
        nome: "Milkshake de Baunilha",
        descricao: "Clássico, suave e bem gelado.",
        preco: 17.0,
        imagem: foto(28525197),
    },
    {
        id: 26,
        categoria: "milkshakes",
        nome: "Milkshake de Oreo",
        descricao: "Com biscoito Oreo, chantilly e calda de chocolate.",
        preco: 21.0,
        imagem: foto(16825488),
    },
];

// NÚMERO DA LOJA (55 + DDD + número)
const WHATSAPP_LOJA = "5583981266987";

// VARIÁVEIS DO SISTEMA
let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;
let tamanhoSelecionado = 0;
let temServidor = false;

// ELEMENTOS DO HTML
const listaProdutos = document.getElementById("lista-produtos");
const atalhos = document.getElementById("atalhos");
const itensCarrinho = document.querySelector("#carrinho .offcanvas-body ul");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-imagem");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalTamanhos = document.getElementById("modal-tamanhos");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover =
    document.getElementById("btn-remover") ||
    document.querySelector("#modalProduto .modal-footer .btn-outline-danger");

const modal = new bootstrap.Modal(
    document.getElementById("modalProduto")
);

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS NA TELA, SEPARADOS POR CATEGORIA
function renderizarProdutos() {
    atalhos.innerHTML = categorias.map((categoria) => `
        <a class="btn btn-categoria" href="#${categoria.id}">${categoria.nome}</a>
    `).join("");

    listaProdutos.innerHTML = categorias.map((categoria) => `
        <section id="${categoria.id}" class="categoria">
            <h3 class="titulo-categoria">${categoria.nome}</h3>

            <div class="row g-4">
                ${produtos
                    .filter((produto) => produto.categoria === categoria.id)
                    .map(criarCard)
                    .join("")}
            </div>
        </section>
    `).join("");
}

// CRIAR O CARD DE UM PRODUTO
function criarCard(produto) {
    return `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="card card-brasa h-100" onclick="abrirModal(${produto.id})">
                ${produto.seloZero ? '<span class="selo-zero">ZERO</span>' : ""}

                <img
                    class="card-img-top"
                    src="${produto.imagem}"
                    alt="${produto.nome}"
                    loading="lazy"
                >

                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${produto.nome}</h5>

                    <p class="card-text text-muted small">
                        ${produto.descricao}
                    </p>

                    <div class="d-flex justify-content-between align-items-center mt-auto">
                        <span class="preco">
                            ${produto.tamanhos ? '<small class="a-partir">a partir de</small>' : ""}
                            ${formatarPreco(produto.tamanhos ? produto.tamanhos[0].preco : produto.preco)}
                        </span>

                        <button class="btn-add" type="button">+</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ABRIR MODAL DO PRODUTO
function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;
    tamanhoSelecionado = 0;

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;

    renderizarTamanhos();
    atualizarModal();

    modal.show();
}

// MOSTRAR OS TAMANHOS DA BEBIDA
function renderizarTamanhos() {
    modalTamanhos.innerHTML = (produtoSelecionado.tamanhos || []).map((tamanho, indice) => `
        <button
            type="button"
            class="btn-tamanho ${indice === tamanhoSelecionado ? "ativo" : ""}"
            onclick="escolherTamanho(${indice})"
        >${tamanho.nome}</button>
    `).join("");
}

// TROCAR O TAMANHO ESCOLHIDO
function escolherTamanho(indice) {
    tamanhoSelecionado = indice;

    renderizarTamanhos();
    atualizarModal();
}

// PRODUTO COM O TAMANHO ESCOLHIDO
function itemSelecionado() {
    if (!produtoSelecionado.tamanhos) return produtoSelecionado;

    const tamanho = produtoSelecionado.tamanhos[tamanhoSelecionado];

    return {
        ...produtoSelecionado,
        // Cada tamanho vira um item diferente no carrinho
        id: produtoSelecionado.id * 10 + tamanhoSelecionado,
        nome: `${produtoSelecionado.nome} ${tamanho.nome}`,
        preco: tamanho.preco
    };
}

// ATUALIZAR INFORMAÇÕES DO MODAL
function atualizarModal() {
    modalQtd.textContent = quantidade;

    const { preco } = itemSelecionado();
    const subtotal = preco * quantidade;

    modalPreco.textContent = formatarPreco(preco);
    btnAdicionar.textContent = `Adicionar ${formatarPreco(subtotal)}`;
}

// AUMENTAR QUANTIDADE NO MODAL
document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;
    atualizarModal();
});

// DIMINUIR QUANTIDADE NO MODAL
document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;
        atualizarModal();
    }
});

// ADICIONAR PRODUTO AO CARRINHO
btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(itemSelecionado(), quantidade);

    modal.hide();
});

// REMOVER PRODUTO DO CARRINHO PELO MODAL
btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(itemSelecionado().id);

    modal.hide();
});

// FUNÇÃO PARA ADICIONAR PRODUTO
function adicionarAoCarrinho(produto, qtd) {
    const item = carrinho.find((item) => item.id === produto.id);

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: qtd
        });
    }

    atualizarCarrinho();
}

// ALTERAR QUANTIDADE DO PRODUTO NO CARRINHO
function alterarQuantidade(id, valor) {
    const item = carrinho.find((item) => item.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
    } else {
        atualizarCarrinho();
    }
}

// REMOVER PRODUTO DO CARRINHO
function removerDoCarrinho(id) {
    carrinho = carrinho.filter((item) => item.id !== id);

    atualizarCarrinho();
}

// MOSTRAR ITENS DO CARRINHO
function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-muted mt-5">
                Seu carrinho está vazio.
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="flex-grow-1">
                    <strong>${item.nome}</strong>

                    <div class="text-muted small">
                        ${formatarPreco(item.preco)}
                    </div>
                </div>

                <div class="quantidade">
                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, -1)"
                    >-</button>

                    <span>${item.quantidade}</span>

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, 1)"
                    >+</button>
                </div>

                <button
                    class="btn btn-sm text-danger"
                    onclick="removerDoCarrinho(${item.id})"
                >
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    // CALCULAR QUANTIDADE DE ITENS
    const totalItens = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(calcularTotal());
    contador.textContent = totalItens;
}

// CALCULAR VALOR TOTAL
function calcularTotal() {
    return carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}

// LIMPAR CARRINHO
document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});

// MONTAR A MENSAGEM DO PEDIDO
function montarMensagemPedido() {
    const linhas = carrinho.map((item) => {
        const subtotal = formatarPreco(item.preco * item.quantidade);

        return `${item.quantidade}x ${item.nome} (${formatarPreco(item.preco)}) = ${subtotal}`;
    });

    return [
        "Olá! Quero fazer este pedido na Brasa Burger:",
        "",
        ...linhas,
        "",
        `Total: ${formatarPreco(calcularTotal())}`
    ].join("\n");
}

// FINALIZAR PEDIDO PELO WHATSAPP
document.getElementById("btn-finalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    const mensagem = encodeURIComponent(montarMensagemPedido());
    const url = `https://wa.me/${WHATSAPP_LOJA}?text=${mensagem}`;
    const janela = window.open(url, "_blank");

    // Se a nova aba for bloqueada, abre na mesma e mantém o carrinho
    if (!janela) {
        window.location.href = url;
        return;
    }

    janela.opener = null;
    carrinho = [];
    atualizarCarrinho();
});

// SALVAR CARRINHO NO NAVEGADOR E NO SERVIDOR
async function salvarCarrinho() {
    localStorage.setItem("brasa-carrinho", JSON.stringify(carrinho))

    if (!temServidor) return

    await fetch("api/carrinho", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(carrinho)
    })
}

// CARREGAR CARRINHO SALVO
async function carregarCarrinho() {
    try {
        const resposta = await fetch("api/carrinho")
        if (!resposta.ok) throw new Error("API indisponível")

        carrinho = await resposta.json()
        temServidor = true
        avisoStorage.textContent = "Salvando no SQLite (brasa.db)"
    } catch (erro) {
        // Sem servidor (GitHub Pages), usa o armazenamento do navegador
        carrinho = JSON.parse(localStorage.getItem("brasa-carrinho")) || []
        avisoStorage.textContent = "Salvando no navegador"
    }
}

carregarCarrinho().then(renderizarCarrinho)
renderizarProdutos();
