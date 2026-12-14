# Teste de acessibilidade com Cypress e axe

O teste “Validação total de acessibilidade” do arquivo [hello-world.cy.js](cypress/e2e/hello-world.cy.js) encontrou **4 regras com violações** na página [Gourmet Catering da W3Schools](https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm).

## O que faz o `cy.checkA11y()`?

O comando `cy.checkA11y()` do plugin `cypress-axe` usa o axe-core para verificar automaticamente a acessibilidade da página. No teste, `injectAxe()` carrega o axe-core após a visita à página. Em seguida, `cy.checkA11y()` executa a análise e, por padrão, faz o teste falhar se encontrar violações.

## Resultado no Cypress

![Painel do Cypress com falhas de contraste, hierarquia de títulos, região principal e conteúdo fora de regiões. O teste esperava zero violações e encontrou quatro.](images/accessibility-error-test.png)

| Regra | Nós sinalizados | O que revisar |
| --- | ---: | --- |
| `color-contrast` | 1 | O contraste entre o texto e a cor de fundo. |
| `heading-order` | 2 | A sequência dos títulos, procurando saltos de nível, como passar de `<h1>` para `<h3>`. |
| `landmark-one-main` | 1 | Se a página tem uma única região principal, identificada por `<main>` ou `role="main"`. |
| `region` | 10 | Quais conteúdos ficaram fora das regiões de navegação da página, como `<nav>`, `<main>` e `<footer>`. |

A mensagem `expected 4 to equal 0` compara a quantidade de regras com violações ao valor esperado pelo teste. Por exemplo, a regra `region` sinalizou 10 nós da página, mas contou apenas uma vez no resultado.
