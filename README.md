# Técnicas de teste — ferramentas gratuitas baseadas no CTFL

Site com uma ferramenta para cada técnica de teste caixa-preta da seção 4.2 do syllabus ISTQB CTFL v4.0.1. Em português, sem cadastro e sem build: HTML, CSS e JavaScript puros.

Publicado em https://tecnicas-de-teste.vercel.app/

| Página | Seção do CTFL | O que faz |
|---|---|---|
| `/` | — | Apresenta as técnicas e leva para cada ferramenta |
| `/particionamento/` | 4.2.1 | Variáveis numéricas ou de categorias, partições válidas e inválidas, valor de teste de cada partição, casos de teste com cobertura Each Choice |
| `/valor-limite/` | 4.2.2 | Valores-limite e vizinhos nas versões de 2 e de 3 valores, com a precisão de cada variável e o motivo de cada valor |
| `/tabela-decisao/` | 4.2.3 | Condições e ações, tabela completa, sem inviáveis e minimizada, preenchimento regra a regra, lacunas |
| `/transicao-estado/` | 4.2.4 | Estados, eventos e transições (com guarda e ação), diagrama, tabela de estados e testes para todos os estados, transições válidas e todas as transições |

As técnicas se ligam: no particionamento, cada variável pode ser enviada para a análise de valor limite ou virar uma condição de entrada estendida na tabela de decisão.

Todas as páginas exportam Markdown, CSV (abre no Excel), Gherkin em português e PDF (impressão), salvam sozinhas no navegador e permitem salvar/abrir o projeto em `.json`.

## Estrutura

```
index.html                 página inicial
particionamento/index.html
valor-limite/index.html
tabela-decisao/index.html
transicao-estado/index.html
assets/estilo.css          visual compartilhado
assets/comum.js            funções compartilhadas (arquivos, avisos, armazenamento, transferência entre técnicas)
assets/particoes.js        partições numéricas (usado por particionamento e valor limite)
fonts/                     Atkinson Hyperlegible e Kalam (SIL Open Font License)
og/                        imagens de prévia para LinkedIn e outras redes
vercel.json                trailingSlash: true, para os caminhos relativos funcionarem em /pagina e /pagina/
```

O diagrama da transição de estado usa o [Mermaid](https://mermaid.js.org/) 11.17.2, carregado do jsDelivr. Se ele não carregar, a tabela de estados continua mostrando o mesmo modelo.

## Rodar no computador

Os caminhos são relativos, então dá para abrir os arquivos direto, mas o ideal é um servidor local:

```bash
npx serve .
# ou
python3 -m http.server
```

## Publicar

No Vercel, sem configuração extra: framework “Other”, sem comando de build. Cada push na branch principal publica de novo.

## Prévia no LinkedIn

Cada página tem a sua imagem em `og/` com o endereço completo em `og:image`. Depois de publicar, confira em https://www.linkedin.com/post-inspector/ (ele também limpa o cache de prévias antigas).

## Fontes

- ISTQB CTFL Syllabus v4.0.1: https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
- BSTQB (CTFL em português): https://bstqb.org.br/b9/sobre-ctfl
- Glossário ISTQB em português: https://istqb-glossary.page/pt/

ISTQB® e CTFL são marcas do International Software Testing Qualifications Board. Este site não é oficial nem afiliado ao ISTQB.
