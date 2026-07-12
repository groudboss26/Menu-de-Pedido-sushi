const STORAGE_KEY = "pedidoSushi.carrinho";

export class PedidoModel {
    constructor(storage = localStorage) {
        this.storage = storage;
        this.carrinho = this.carregar();
    }

    carregar() {
        try {
            return JSON.parse(this.storage.getItem(STORAGE_KEY)) || {};
        } catch {
            return {};
        }
    }

    salvar() {
        this.storage.setItem(STORAGE_KEY, JSON.stringify(this.carrinho));
    }

    /**
     * Adiciona uma quantidade de unidades de um produto ao carrinho.
     * @param {string} id - ID único do produto (ex: "sushiAtum").
     * @param {number} quantidade - Quantidade a adicionar.
     */
    adicionar(id, quantidade) {
        this.carrinho[id] = (this.carrinho[id] || 0) + quantidade;
        this.salvar();
    }

    /**
     * Remove uma quantidade de unidades de um produto do carrinho.
     * Remove o item completamente se a quantidade chegar a zero.
     * @param {string} id - ID único do produto.
     * @param {number} quantidade - Quantidade a remover.
     */
    remover(id, quantidade) {
        if (!this.carrinho[id]) {
            return;
        }

        this.carrinho[id] = Math.max(this.carrinho[id] - quantidade, 0);

        if (this.carrinho[id] === 0) {
            delete this.carrinho[id];
        }

        this.salvar();
    }

    /**
     * Remove um item inteiramente do carrinho, independente da quantidade.
     * @param {string} id - ID único do produto.
     */
    removerItem(id) {
        if (!this.carrinho[id]) {
            return;
        }
        delete this.carrinho[id];
        this.salvar();
    }

    limpar() {
        this.carrinho = {};
        this.storage.removeItem(STORAGE_KEY);
    }

    totalItens() {
        return Object.values(this.carrinho).reduce((total, quantidade) => total + quantidade, 0);
    }

    /**
     * Retorna os itens do carrinho como array de objetos { id, quantidade }.
     * A resolução do nome e preço é feita pelo controller via catalogo.js.
     * @returns {{ id: string, quantidade: number }[]}
     */
    itens() {
        return Object.entries(this.carrinho).map(([id, quantidade]) => ({ id, quantidade }));
    }
}
