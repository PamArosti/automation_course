# language: pt
Funcionalidade: Extra Mercado - Busca de Produtos
  Como cliente do supermercado online
  Quero buscar produtos na loja
  Para encontrar itens rapidamente

  @busca @smoke
  Cenário: Buscar produto por termo "arroz"
    Dado que acesso o site "https://www.extramercado.com.br/?"
    Quando aceito os cookies se exibidos
    E pesquiso por "arroz"
    Então devo ver resultados para "arroz"
    E devo ver produtos listados
    E a página deve exibir produtos relacionados a "arroz"

  @busca
  Cenário: Buscar produto por termo "leite"
    Dado que acesso o site "https://www.extramercado.com.br/?"
    Quando aceito os cookies se exibidos
    E pesquiso por "leite"
    Então devo ver resultados para "leite"
    E devo ver produtos listados
    E a página deve exibir produtos relacionados a "leite"
