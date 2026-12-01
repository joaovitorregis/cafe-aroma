// LISTA DE PRODUTOS
const produtos = [
    {
        id: 1,
        nome: "Brasa Clássico",
        descricao: "Hambúrguer na brasa, queijo, salada fresca e molho da casa.",
        preco: 22.0,
        imagem: "https://images.pexels.com/photos/36869526/pexels-photo-36869526.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
        id: 2,
        nome: "Cheese Bacon",
        descricao: "Hambúrguer, queijo derretido e bacon crocante.",
        preco: 27.0,
        imagem: "https://images.pexels.com/photos/9397242/pexels-photo-9397242.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
        id: 3,
        nome: "Duplo Brasa",
        descricao: "Duas carnes, queijo em dobro e muito sabor.",
        preco: 32.0,
        imagem: "https://images.pexels.com/photos/14709723/pexels-photo-14709723.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
        id: 4,
        nome: "Frango Crocante",
        descricao: "Filé de frango empanado, queijo e alface.",
        preco: 24.0,
        imagem: "https://images.pexels.com/photos/9211149/pexels-photo-9211149.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
        id: 5,
        nome: "Veggie da Casa",
        descricao: "Hambúrguer vegetal, verduras frescas e molho cremoso.",
        preco: 25.0,
        imagem: "https://images.pexels.com/photos/12431640/pexels-photo-12431640.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
        id: 6,
        nome: "Batata Frita",
        descricao: "Porção sequinha e crocante, com molho.",
        preco: 14.0,
        imagem: "https://images.pexels.com/photos/5779487/pexels-photo-5779487.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
        id: 7,
        nome: "Milkshake de Chocolate",
        descricao: "Cremoso, gelado e coberto com chantilly.",
        preco: 18.0,
        imagem: "https://images.pexels.com/photos/32469289/pexels-photo-32469289.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
        id: 8,
        nome: "Refrigerante",
        descricao: "Copo bem gelado para acompanhar o lanche.",
        preco: 7.0,
        imagem: "https://images.pexels.com/photos/8879626/pexels-photo-8879626.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
];

// NÚMERO DA LOJA (55 + DDD + número)
const WHATSAPP_LOJA = "5583981266987";

// VARIÁVEIS DO SISTEMA
let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;
let temServidor = false;

// ELEMENTOS DO HTML
const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.querySelector("#carrinho .offcanvas-body ul");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-imagem");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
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

// MOSTRAR PRODUTOS NA TELA
function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card card-brasa h-100" onclick="abrirModal(${produto.id})">

                    <img
                        class="card-img-top"
                        src="${produto.imagem}"
                        alt="${produto.descricao}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>

                        <p class="card-text text-muted small">
                            ${produto.descricao}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">
                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button class="btn-add" type="button">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

// ABRIR MODAL DO PRODUTO
function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    atualizarModal();

    modal.show();
}

// ATUALIZAR INFORMAÇÕES DO MODAL
function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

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

    adicionarAoCarrinho(produtoSelecionado, quantidade);

    modal.hide();
});

// REMOVER PRODUTO DO CARRINHO PELO MODAL
btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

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
