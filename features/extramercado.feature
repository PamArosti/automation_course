# language: pt
Funcionalidade: Extra Mercado - Página Inicial
  Como cliente do supermercado online
  Quero acessar a página inicial do Extra Mercado
  Para validar os elementos principais da loja

  @smoke
  Cenário: Acessar a homepage do Extra Mercado
    Dado que acesso o site "https://www.extramercado.com.br/?"
    Quando aceito os cookies se exibidos
    Então a página deve conter o título com "Extra Mercado"
    E a url deve conter "extramercado.com.br"
    E devo ver o logo do Extra Mercado
    E devo ver o campo de busca
    E devo ver o botão "BUSCAR"
    E devo ver o texto "Entrar"

  @smoke
  Cenário: Validar categorias principais na homepage
    Dado que acesso o site "https://www.extramercado.com.br/?"
    Quando aceito os cookies se exibidos
    Então devo ver a categoria "Alimentos"
    E devo ver a categoria "Bebidas"
    E devo ver a categoria "Limpeza"
