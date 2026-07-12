import { categorias, encontrarProduto } from "./catalogo.js";
import { PedidoModel } from "./model.js";
import { PedidoView } from "./view.js";

const PRIVACY_CONSENT_KEY = "pedidoSushi.privacidadeAceita";
const PRIVACY_CONSENT_DURATION_DAYS = 30;
const ONE_DAY_IN_MS = 24 * 60 * 60 * 1000;

function formatarTelefone(valor) {
    const numeros = valor.replace(/\D/g, "").slice(0, 11);

    if (numeros.length <= 2) {
        return numeros;
    }

    if (numeros.length <= 7) {
        return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
    }

    return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

function dataAtualFormatada() {
    return new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
    }).format(new Date());
}

function criarConsentimentoPrivacidade() {
    return {
        acceptedAt: Date.now(),
        expiresAt: Date.now() + (PRIVACY_CONSENT_DURATION_DAYS * ONE_DAY_IN_MS),
    };
}

function consentimentoPrivacidadeValido() {
    try {
        const consentimento = JSON.parse(localStorage.getItem(PRIVACY_CONSENT_KEY));

        if (!consentimento?.expiresAt || Date.now() > consentimento.expiresAt) {
            localStorage.removeItem(PRIVACY_CONSENT_KEY);
            return false;
        }

        return true;
    } catch {
        localStorage.removeItem(PRIVACY_CONSENT_KEY);
        return false;
    }
}

export class PedidoController {
    constructor() {
        this.model = new PedidoModel();
        this.view = new PedidoView();
        this.categoriaAtiva = categorias[0].id;

        // Bootstrap é carregado via CDN. Verificação explícita para evitar
        // falhas silenciosas caso o script não seja carregado corretamente.
        if (typeof bootstrap === "undefined") {
            console.error("Bootstrap não foi carregado. O modal de PDF não estará disponível.");
            this.modal = null;
        } else {
            this.modal = new bootstrap.Modal(document.getElementById("pdfModal"));
        }
    }

    iniciar() {
        this.renderizar();
        this.registrarEventos();
    }

    categoriaAtual() {
        return categorias.find((categoria) => categoria.id === this.categoriaAtiva) || categorias[0];
    }

    /**
     * Enriquece os itens do carrinho (que contêm apenas id e quantidade)
     * com o nome e preço vindos do catálogo.
     * @returns {{ id: string, nome: string, quantidade: number, preco: number }[]}
     */
    resolverItens() {
        return this.model.itens().map(({ id, quantidade }) => {
            const produto = encontrarProduto(id);
            return {
                id,
                nome: produto?.nome ?? id,
                quantidade,
                preco: produto?.preco ?? 0,
            };
        });
    }

    calcularTotalPreco(itens) {
        return itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
    }

    renderizar() {
        this.view.renderCategorias(categorias, this.categoriaAtiva);
        this.view.renderProdutos(this.categoriaAtual());
        this.atualizarCarrinho();
    }

    atualizarCarrinho() {
        const itens = this.resolverItens();
        this.view.renderCarrinho(itens, this.model.totalItens(), this.calcularTotalPreco(itens));
    }

    registrarEventos() {
        document.getElementById("categoryMenu").addEventListener("click", (event) => {
            const botao = event.target.closest("[data-category]");

            if (!botao) {
                return;
            }

            this.categoriaAtiva = botao.dataset.category;
            this.renderizar();
        });

        document.getElementById("produtosLista").addEventListener("click", (event) => {
            const botao = event.target.closest("[data-action]");

            if (!botao) {
                return;
            }

            this.alterarItem(botao.dataset.action, botao.dataset.product, botao.dataset.input);
        });

        // Delegação de eventos para o botão × de remoção direta no carrinho.
        document.getElementById("carrinhoLista").addEventListener("click", (event) => {
            const botao = event.target.closest("[data-cart-action]");

            if (!botao) {
                return;
            }

            if (botao.dataset.cartAction === "removeItem") {
                this.removerItemCarrinho(botao.dataset.product);
            }
        });

        document.getElementById("clienteForm").addEventListener("submit", (event) => {
            event.preventDefault();
            this.finalizarPedido();
        });

        this.registrarPrivacidade();

        document.getElementById("telefone").addEventListener("input", (event) => {
            event.target.value = formatarTelefone(event.target.value);
        });

        document.getElementById("limparPedido").addEventListener("click", () => {
            this.limparPedido();
        });

        document.getElementById("novoPedido").addEventListener("click", () => {
            this.limparPedido();
            this.modal?.hide();
        });

        document.getElementById("imprimirPdf").addEventListener("click", () => {
            window.print();
        });
    }

    registrarPrivacidade() {
        const banner = document.getElementById("privacyBanner");
        const botaoAceitar = document.getElementById("aceitarPrivacidade");

        if (!banner || !botaoAceitar) {
            return;
        }

        if (consentimentoPrivacidadeValido()) {
            banner.classList.add("is-hidden");
        }

        botaoAceitar.addEventListener("click", () => {
            localStorage.setItem(PRIVACY_CONSENT_KEY, JSON.stringify(criarConsentimentoPrivacidade()));
            banner.classList.add("is-hidden");
        });
    }

    alterarItem(acao, produtoId, inputId) {
        const input = document.getElementById(inputId);
        const quantidade = Number.parseInt(input.value, 10);

        if (Number.isNaN(quantidade) || quantidade <= 0) {
            this.view.mostrarMensagem("Informe uma quantidade maior que zero.");
            return;
        }

        if (acao === "add") {
            this.model.adicionar(produtoId, quantidade);
            this.view.mostrarMensagem(`${quantidade} unidade(s) adicionada(s) ao pedido.`, "success");
        } else {
            this.model.remover(produtoId, quantidade);
            this.view.mostrarMensagem("Item atualizado no pedido.", "info");
        }

        input.value = "";
        this.atualizarCarrinho();
    }

    removerItemCarrinho(id) {
        this.model.removerItem(id);
        this.atualizarCarrinho();
        this.view.mostrarMensagem("Item removido do pedido.", "info");
    }

    limparPedido() {
        this.model.limpar();
        this.view.limparInputsQuantidade();
        this.atualizarCarrinho();
        this.view.mostrarMensagem("Pedido limpo. Você pode iniciar uma nova lista.", "secondary");
    }

    finalizarPedido() {
        const nomeInput = document.getElementById("name");
        const telefoneInput = document.getElementById("telefone");
        const nome = nomeInput.value.trim();
        const telefoneLimpo = telefoneInput.value.replace(/\D/g, "");

        if (!this.model.totalItens()) {
            this.view.mostrarMensagem("Adicione algum item para finalizar o pedido.");
            return;
        }

        if (!nome || nome.length < 3) {
            this.view.mostrarMensagem("Informe o nome completo do cliente (mínimo 3 caracteres).");
            return;
        }

        if (!telefoneLimpo) {
            this.view.mostrarMensagem("Nome e telefone são obrigatórios para finalizar.");
            return;
        }

        if (telefoneLimpo.length !== 11) {
            this.view.mostrarMensagem("Preencha o telefone com 11 números. Exemplo: (31) 92222-2222.");
            return;
        }

        const itens = this.resolverItens();
        const totalItens = this.model.totalItens();
        const totalPreco = this.calcularTotalPreco(itens);

        this.view.renderPdfPreview({
            nome,
            telefone: formatarTelefone(telefoneInput.value),
            itens,
            totalItens,
            totalPreco,
            data: dataAtualFormatada(),
        });

        this.model.limpar();
        this.atualizarCarrinho();
        nomeInput.value = "";
        telefoneInput.value = "";
        this.modal?.show();
    }
}
