# language: pt
Funcionalidade: Extra Mercado - Navegação por Categorias
  Como cliente do supermercado online
  Quero navegar pelas categorias de produtos
  Para explorar os itens disponíveis

  @categoria @smoke
  Cenário: Acessar categoria Alimentos
    Dado que acesso o site "https://www.extramercado.com.br/?"
    Quando aceito os cookies se exibidos
    E acesso a categoria "Alimentos"
    Então a categoria "Alimentos" deve estar aberta
    E devo ver produtos listados

  @categoria
  Cenário: Acessar categoria Bebidas
    Dado que acesso o site "https://www.extramercado.com.br/?"
    Quando aceito os cookies se exibidos
    E acesso a categoria "Bebidas"
    Então a categoria "Bebidas" deve estar aberta
    E devo ver produtos listados

  @categoria
  Cenário: Acessar categoria Limpeza
    Dado que acesso o site "https://www.extramercado.com.br/?"
    Quando aceito os cookies se exibidos
    E acesso a categoria "Limpeza"
    Então a categoria "Limpeza" deve estar aberta
    E devo ver produtos listados
