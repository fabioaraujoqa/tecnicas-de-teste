# Tabela de Decisão — gerador de casos de teste (CTFL 4.2.3)

Ferramenta gratuita, em português, para montar a tabela de decisão de qualquer regra de negócio e gerar os casos de teste com cobertura.

Baseada na seção **4.2.3 — Teste de tabela de decisão** do syllabus ISTQB CTFL v4.0.1 (objetivo de aprendizagem FL-4.2.3, K3). Não é uma ferramenta oficial do ISTQB.

## Como usar

1. **Escreva as condições**, uma por linha, como perguntas de sim ou não (`Usuário cadastrado?`). Para uma condição com vários valores (entrada estendida), use dois-pontos e ponto e vírgula: `Faixa de renda: até R$ 2.000; R$ 2.001 a R$ 5.000; acima de R$ 5.000`.
2. **Escreva as ações**, uma por linha (`Acessar o sistema`).
3. Clique em **Montar tabela**. O preenchimento **regra a regra** abre sozinho: para cada combinação, diga se cada ação ocorre ou não, ou marque a combinação como impossível (N/A).
4. Veja a tabela **completa**, **sem inviáveis** ou **minimizada**, marque os casos executados e **exporte** (Markdown, CSV, Gherkin, PDF).

Quem prefere pode trocar para **Editar uma a uma** e clicar direto nas células da tabela.

## O que tem

- Condições booleanas (entrada limitada) ou com valores/partições (entrada estendida).
- Notações T/F com X (CTFL), V/F, Sim/Não, 1/0; colunas como “Regra” ou “Cenário”.
- Lacunas: regras viáveis sem resultado definido aparecem como “pergunte ao PO”.
- Cobertura = colunas exercitadas ÷ colunas viáveis.
- Exemplos: login com bloqueio de conta (com combinações N/A), frete grátis e cupom, aprovação de crédito (entrada estendida).
- Salva sozinho no navegador; “Salvar projeto” gera um `.json` para guardar ou compartilhar.
- Fontes hospedadas no próprio site (pasta `fonts/`), sem chamadas a serviços externos.

## Publicar no Vercel

Site estático, sem build.

**Pelo site:** suba esta pasta para um repositório no GitHub, entre em vercel.com → *Add New → Project*, importe o repositório e clique em *Deploy* (framework: “Other”, sem comando de build).

**Pela linha de comando:**

```bash
npm i -g vercel
cd tabela-decisao
vercel --prod
```

## Prévia no LinkedIn

O `og.png` (1200×627) é a imagem que aparece quando alguém compartilha o link. O LinkedIn exige endereço completo: depois do deploy, troque no `index.html`

```html
<meta property="og:image" content="/og.png">
```

pelo endereço real, por exemplo `https://seu-projeto.vercel.app/og.png`, e confira em https://www.linkedin.com/post-inspector/.

## Personalizar

- Rodapé com seu nome ou perfil: procure `<footer>` no `index.html`.
- Cores: variáveis no início do `<style>` (`--lavanda`, `--rosa`, `--tinta`…).
- Exemplos: objeto `EXEMPLOS` no `<script>`.

## Fontes e licenças

- ISTQB CTFL Syllabus v4.0.1: https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
- BSTQB (CTFL em português): https://bstqb.org.br/b9/sobre-ctfl
- Glossário ISTQB em português: https://istqb-glossary.page/pt/
- Fontes tipográficas Atkinson Hyperlegible e Kalam, licença SIL Open Font License (ver `fonts/`).
