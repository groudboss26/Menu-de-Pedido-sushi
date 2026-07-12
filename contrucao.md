# Projeto: Lista de Pedidos de Sushi

## Refatoração do Projeto
Refatoração do projeto **Lista de Pedidos**, visando modernizar o código para facilitar a sua manutenção e atualização.

---

## Tecnologias Utilizadas
As tecnologias utilizadas serão:

1. **HTML5**
2. **JavaScript**
3. **CSS** (para padronização de cores e textos)
4. **Bootstrap** (para responsividade da página)

---

## Arquitetura
A arquitetura utilizada será baseada no padrão **MVC** (Model-View-Controller). O projeto não terá banco de dados inicialmente, mas a estrutura permitirá que ele seja implementado no futuro.

---

## Persistência de Dados
Para a persistência dos dados locais, será utilizado o `localStorage`.

---

## Padronização de Cores e Estilo de Texto
A página terá como padrão as seguintes cores:
* Vermelho, laranja, amarelo, branco e cinza.

O texto padrão utilizará a fonte **Arial**.

---

## Finalização do Pedido
Para finalizar o pedido, os dados de **nome** e **telefone** deverão ser preenchidos obrigatoriamente.

Ao finalizar, deverá aparecer o resumo do pedido em formato **PDF** na tela, antes mesmo de ser enviado para uma impressora térmica.

---

# Atualizações do Projeto

## 🔒 Implementação de Privacidade e LGPD

### 1. Banner de Consentimento e Cookies
- **Implementado:** Banner fixo no canto inferior direito exibindo aviso sobre armazenamento temporário.
- **Texto exibido:** "Utilizamos tecnologias de armazenamento temporário para gerenciar seu pedido. Ao continuar, você concorda com nossa política de privacidade."
- **Controle de expiração:** O aceite é armazenado na chave `pedidoSushi.privacidadeAceita` com validade de **30 dias**. Após esse prazo, o banner é exibido novamente.

### 2. Política de Retenção de Dados (LGPD)
- **Regra de Negócio:** Os dados do usuário são estritamente temporários. Eles são armazenados apenas durante a geração do pedido atual.
- **Chave de armazenamento do carrinho:** `pedidoSushi.carrinho` (separada da chave de privacidade).
- **Ciclo de vida:** Assim que um novo pedido é iniciado ou finalizado, os dados do pedido anterior são permanentemente excluídos do escopo ativo.
- **Objetivo:** Garantir a conformidade com a LGPD (Princípios de Finalidade e Minimização de Dados).

---

## 🔧 Refatoração e Melhorias (Julho 2026)

### 1. Separação do Catálogo de Produtos (`src/catalogo.js`)
- **O que foi feito:** O array `categorias` foi movido do `model.js` para um novo arquivo dedicado `src/catalogo.js`.
- **Motivo:** Model e catálogo são responsabilidades distintas. Separar facilita a adição de preços, imagens e futuras integrações com API ou banco de dados.
- **Exportações:** `categorias` (array completo) e `encontrarProduto(id)` (helper para buscar produto por ID).

### 2. Identificação de Itens no Carrinho por ID (Bug corrigido)
- **Problema anterior:** O carrinho usava o **nome** do produto como chave no `localStorage`, o que poderia causar colisões entre produtos de categorias diferentes.
- **Correção:** O carrinho agora usa o **`id`** do produto (ex: `"sushiAtum"`) como chave.
- **Impacto:** Carrinhos salvos com a versão anterior serão ignorados (esvaziados) na primeira carga após a atualização — comportamento esperado e seguro.

### 3. Campo de Preço nos Produtos
- **O que foi feito:** Adicionado campo `preco` (número) em cada produto do `src/catalogo.js`.
- **Estado inicial:** Todos os preços estão definidos como `0`. **Preencha os valores reais** diretamente no arquivo `src/catalogo.js`.
- **Comportamento:** Quando `preco === 0`, o card exibe "A definir" e o PDF omite a coluna de valores. Quando os preços forem preenchidos, o carrinho e o PDF exibem automaticamente os valores em R$.

### 4. Botão de Remoção Direta no Carrinho
- **O que foi feito:** Cada item do painel de pedido (carrinho) possui agora um botão **×** para remoção direta, sem necessidade de informar uma quantidade.
- **Implementação:** O botão usa `data-cart-action="removeItem"` com Event Delegation no `#carrinhoLista`. No Model, foi adicionado o método `removerItem(id)`.

### 5. Validação Aprimorada de Formulário
- **Nome mínimo:** O nome do cliente agora exige no mínimo **3 caracteres** (validação anterior aceitava qualquer string não vazia).
- **Mensagem de erro:** "Informe o nome completo do cliente (mínimo 3 caracteres)."
- **Textos corrigidos:** Todas as mensagens do sistema foram corrigidas com acentos e cedilhas adequados (português correto).

### 6. Inputs de Quantidade Aprimorados
- **Atributos adicionados:** `step="1"` (impede valores decimais) e `max="99"` (limita a quantidade máxima por adição).
- **Proteção lógica mantida:** O controller continua rejeitando valores ≤ 0 e NaN com mensagem de erro.

### 7. Correção de Textos (Acentos e Cedilhas)
- **Banner de privacidade (`index.html`):** Corrigidos "temporario" → "temporário", "voce" → "você", "politica" → "política".
- **Mensagem de limpar pedido (`controller.js`):** "Voce pode" → "Você pode".
- **Mensagem de validação (`controller.js`):** "sao obrigatorios" → "são obrigatórios", "numeros" → "números".
- **Nomes de produtos (`catalogo.js`):** Acentos corrigidos em todos os produtos (Salmão, Tilápia, Filadélfia, Califórnia, Maracujá, Rúcula, Amêndoas, Camarão etc.).

### 8. Verificação de Carregamento do Bootstrap
- **Melhoria:** O controller agora verifica se o objeto `bootstrap` existe antes de instanciar o modal (`typeof bootstrap === "undefined"`). Caso não esteja carregado, registra um erro no console em vez de quebrar a aplicação silenciosamente.

### 9. Compressão da Imagem de Fundo (Ação Manual Pendente)
- **Arquivo:** `style/img/sushi.jpg` — **2,5 MB**.
- **Recomendação:** Comprimir para menos de 300 KB usando ferramentas como [Squoosh](https://squoosh.app/) ou TinyJPG. A imagem fica coberta por um overlay quase opaco (`rgba(255,255,255,0.9)`), portanto a perda visual será imperceptível.