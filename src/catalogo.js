/**
 * Catálogo de produtos e categorias do cardápio.
 * Preços por unidade (em R$).
 */
export const categorias = [
    {
        id: "sushi",
        nome: "Sushi",
        produtos: [
            { id: "sushiAtum", nome: "Sushi Atum", preco: 3.50 },
            { id: "sushiEbi", nome: "Sushi Ebi", preco: 3.50 },
            { id: "sushiKani", nome: "Sushi Kani", preco: 3.50 },
            { id: "sushiPeixeBranco", nome: "Sushi Peixe Branco", preco: 3.50 },
            { id: "sushiSalmao", nome: "Sushi Salmão", preco: 3.50 },
            { id: "sushiSkin", nome: "Sushi Skin", preco: 3.50 },
            { id: "sushiTilapia", nome: "Sushi Tilápia", preco: 3.50 },
            { id: "djowSalmao", nome: "Djow Salmão", preco: 3.50 },
            { id: "djowGeleiaDePimenta", nome: "Djow de Geleia de Pimenta", preco: 3.50 },
            { id: "djowTilapiaAlhoPoro", nome: "Djow Tilápia e Alho Poró", preco: 3.50 },
            { id: "djowTilapiaLimaoSiciliano", nome: "Djow Tilápia de Limão Siciliano", preco: 3.50 },
            { id: "rigaware", nome: "Rigaware", preco: 3.50 },
        ],
    },
    {
        id: "sushiPremium",
        nome: "Sushi Premium",
        produtos: [
            { id: "atumMorno", nome: "Atum Morno", preco: 4.00 },
            { id: "bombaMaki", nome: "Bomba Maki", preco: 4.00 },
            { id: "brocolisHo", nome: "Brócolis Ho", preco: 4.00 },
            { id: "ebiPremium", nome: "Ebi Premium", preco: 4.00 },
            { id: "furaiMaki", nome: "Furai Maki", preco: 4.00 },
            { id: "joAcelga", nome: "Jo Acelga", preco: 4.00 },
            { id: "sakeComAmendoas", nome: "Sake com Amêndoas", preco: 4.00 },
            { id: "joHaddock", nome: "Jo Haddock", preco: 4.00 },
            { id: "trouxinhaDefumada", nome: "Trouxinha Defumada", preco: 4.00 },
            { id: "uramakiSalmaoFiladelfiaDoritos", nome: "Uramaki Salmão Filadélfia com Doritos", preco: 4.00 },
        ],
    },
    {
        id: "sashimi",
        nome: "Sashimi",
        produtos: [
            { id: "sashimiSalmao", nome: "Sashimi Salmão", preco: 4.50 },
            { id: "sashimiAtum", nome: "Sashimi Atum", preco: 4.50 },
            { id: "sashimiPeixeBranco", nome: "Sashimi Peixe Branco", preco: 4.50 },
            { id: "sashimiTilapia", nome: "Sashimi Tilápia", preco: 4.50 },
        ],
    },
    {
        id: "sashimiPremium",
        nome: "Sashimi Premium",
        produtos: [
            { id: "sashimiSalmaoMel", nome: "Sashimi Salmão com Molho de Mel", preco: 4.65 },
            { id: "sashimiSalmaoMaracuja", nome: "Sashimi Salmão com Molho de Maracujá", preco: 4.65 },
        ],
    },
    {
        id: "hotPremium",
        nome: "Hot Premium",
        produtos: [
            { id: "banana", nome: "Banana", preco: 4.00 },
            { id: "salmaoFiladelfia", nome: "Salmão Filadélfia", preco: 4.00 },
            { id: "hotRollEbi", nome: "Hot Roll Ebi Filadélfia", preco: 4.00 },
            { id: "hotRollSalmao", nome: "Hot Roll Salmão", preco: 4.00 },
            { id: "hotRollSalmaoFiladelfia", nome: "Hot Roll Salmão Filadélfia", preco: 4.00 },
            { id: "hotFiladelfiaCouveCrispy", nome: "Hot Filadélfia com Couve Crispy", preco: 4.00 },
            { id: "hotFiladelfiaDoritos", nome: "Hot Filadélfia com Doritos", preco: 4.00 },
            { id: "temakiHotFiladelfia", nome: "Temaki Hot Filadélfia", preco: 25.00 },
        ],
    },
    {
        id: "uramaki",
        nome: "Uramaki",
        produtos: [
            { id: "uramakiCalifornia", nome: "Uramaki Califórnia", preco: 3.50 },
            { id: "uramakiPeleSalmao", nome: "Uramaki Pele de Salmão", preco: 3.50 },
            { id: "uramakiSalmao", nome: "Uramaki Salmão", preco: 3.50 },
            { id: "uramakiSalmaoFiladelfia", nome: "Uramaki Salmão Filadélfia", preco: 3.50 },
            { id: "uramakiSkin", nome: "Uramaki Skin", preco: 3.50 },
            { id: "uramakiSkinFiladelfia", nome: "Uramaki Skin Filadélfia", preco: 3.50 },
            { id: "uramakiTomateRucula", nome: "Uramaki Tomate Seco e Rúcula", preco: 3.50 },
            { id: "uramakiTomateRuculaFiladelfia", nome: "Uramaki Tomate Seco e Rúcula Filadélfia", preco: 3.50 },
            { id: "uramakiTropical", nome: "Uramaki Tropical", preco: 3.50 },
            { id: "uramakiAtumGeleia", nome: "Uramaki Atum com Geleia de Pimenta Defumada", preco: 3.50 },
            { id: "uramakiTilapiaGrelhada", nome: "Uramaki Tilápia Grelhada", preco: 3.50 },
        ],
    },
    {
        id: "maki",
        nome: "Maki",
        produtos: [
            { id: "makiAtum", nome: "Maki Atum", preco: 3.50 },
            { id: "makiAtumFiladelfia", nome: "Maki Atum Filadélfia", preco: 3.50 },
            { id: "makiEbi", nome: "Maki Ebi", preco: 3.50 },
            { id: "makiKani", nome: "Maki Kani", preco: 3.50 },
            { id: "makiPeixeBranco", nome: "Maki Peixe Branco", preco: 3.50 },
            { id: "makiPepino", nome: "Maki Pepino", preco: 3.50 },
            { id: "makiSalmao", nome: "Maki Salmão", preco: 3.50 },
            { id: "makiSalmaoFiladelfia", nome: "Maki Salmão Filadélfia", preco: 3.50 },
            { id: "makiSkin", nome: "Maki Skin", preco: 3.50 },
        ],
    },
    {
        id: "temaki",
        nome: "Temaki",
        produtos: [
            { id: "temakiAtum", nome: "Temaki Atum", preco: 20.00 },
            { id: "temakiAtumSpice", nome: "Temaki Atum Spice", preco: 20.00 },
            { id: "temakiCalifornia", nome: "Temaki Califórnia", preco: 20.00 },
            { id: "temakiCamaraoSimples", nome: "Temaki Camarão Simples", preco: 20.00 },
            { id: "temakiCamaraoFiladelfia", nome: "Temaki Camarão Filadélfia", preco: 20.00 },
            { id: "temakiSalmaoCream", nome: "Temaki Salmão Cream", preco: 20.00 },
            { id: "temakiSalmaoEspecial", nome: "Temaki Salmão Especial", preco: 20.00 },
            { id: "temakiSalmaoSimples", nome: "Temaki Salmão Simples", preco: 20.00 },
            { id: "temakiSkin", nome: "Temaki Skin", preco: 20.00 },
        ],
    },
];

/**
 * Busca um produto pelo seu ID em todas as categorias do catálogo.
 * @param {string} id - ID único do produto.
 * @returns {{ id: string, nome: string, preco: number }|null}
 */
export function encontrarProduto(id) {
    for (const categoria of categorias) {
        const produto = categoria.produtos.find((p) => p.id === id);
        if (produto) return produto;
    }
    return null;
}
