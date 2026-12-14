# Acessibilidade em HTML

## Texto alternativo para imagens

Para decidir o que escrever no atributo `alt`, pergunte o que a pessoa perderia se não pudesse ver a imagem.

### Imagens informativas

Descreva a informação que a imagem transmite naquele contexto.

O [critério 1.1.1 da WCAG 2.2 — Conteúdo Não Textual (nível A)](https://www.w3.org/Translations/WCAG22-pt-BR/#non-text-content) pede uma alternativa em texto que cumpra a mesma função da imagem. No exemplo, o mapa indica onde fica a entrada acessível.

```html
<img src="mapa.png" alt="A entrada acessível fica na Rua das Flores, 20." />
```

### Imagens decorativas

Se a imagem serve apenas de enfeite, use `alt=""` para que os leitores de tela possam ignorá-la. Mantenha o atributo vazio, sem espaços.

```html
<img src="ornamento.svg" alt="" role="presentation" />
```

Porém para esse ornamento, o `alt=""` sozinho já cumpre essa função, como explica o [guia do W3C sobre imagens decorativas](https://www.w3.org/WAI/tutorials/images/decorative/).

O [critério 1.1.1 da WCAG 2.2 — Conteúdo Não Textual (nível A)](https://www.w3.org/Translations/WCAG22-pt-BR/#non-text-content) prevê uma exceção para imagens decorativas. Elas devem ser marcadas de forma que as tecnologias assistivas possam ignorá-las.

## Hierarquia de títulos

Uma boa prática é usar um único `<h1>` para o título principal da página. Use `<h2>` para as seções e `<h3>` para as subseções. Essa hierarquia ajuda quem usa um leitor de tela a navegar pelo conteúdo.

```html
<h1>Guia do evento</h1>
<h2>Como chegar</h2>
<h3>Entrada acessível</h3>
<h2>Programação</h2>
```

Dois critérios da WCAG 2.2 ajudam a revisar os títulos da página.

- [1.3.1 — Informações e Relações (nível A)](https://www.w3.org/Translations/WCAG22-pt-BR/#info-and-relationships). A estrutura visual deve ser identificável pelo software ou estar disponível em texto. No exemplo, o `<h3>` indica que “Entrada acessível” faz parte de “Como chegar”.
- [2.4.6 — Cabeçalhos e Rótulos (nível AA)](https://www.w3.org/Translations/WCAG22-pt-BR/#headings-and-labels). Cada título deve descrever o assunto ou a finalidade da seção. “Como chegar” indica que a seção traz orientações de acesso ao evento.

### Títulos com `role="heading"` e `aria-level`

Um `<span>` com texto grande e em negrito pode parecer um título, mas a aparência por si só não comunica essa função aos leitores de tela.

Para a seção “Como chegar”, prefira `<h2>Como chegar</h2>`. Se precisar manter o `<span>`, use os dois atributos juntos.

```html
<span role="heading" aria-level="2">Como chegar</span>
```

- `role="heading"` identifica o texto como título e permite que ele seja encontrado na navegação por títulos do leitor de tela.
- `aria-level="2"` indica que o título está no segundo nível da hierarquia, assim como um `<h2>`. No guia do evento, “Como chegar” é uma seção do título principal. Já “Entrada acessível” é uma subseção de “Como chegar” e usaria `aria-level="3"`.

Os atributos ARIA não mudam a aparência do texto. Use CSS para definir o tamanho e o peso da fonte.

A [técnica ARIA12 do W3C (em inglês)](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA12) explica como essa marcação ajuda a atender ao critério 1.3.1 da WCAG 2.2.

## Estrutura semântica da página

Quem usa um leitor de tela pode navegar pelas regiões da página (_landmarks_) e ir direto ao conteúdo principal, sem percorrer o menu a cada visita. Para facilitar essa navegação, escolha as tags de acordo com a função de cada bloco.

| Tag         | Quando usar                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| `<header>`  | No cabeçalho da página ou de uma seção, para reunir elementos como logotipo, título e introdução.         |
| `<nav>`     | Em blocos de navegação importantes, como o menu principal ou um índice.                                   |
| `<main>`    | Para delimitar o conteúdo principal da página. Mantenha apenas um `<main>` visível por vez.               |
| `<section>` | Para agrupar conteúdo sobre um mesmo tema, geralmente com um título próprio.                              |
| `<article>` | Para conteúdo que faz sentido de forma independente, como uma notícia ou uma publicação de blog.          |
| `<aside>`   | Para informações complementares, como uma lista de leituras relacionadas.                                 |
| `<footer>`  | No rodapé da página ou de uma seção, para informações como autoria, direitos autorais e links de contato. |

### Exemplo de uma página de aplicativo

```html
<header>
  <h1>Guia do evento</h1>
  <nav>
    <a href="#recursos">Recursos</a>
    <a href="#download">Baixar o aplicativo</a>
  </nav>
</header>

<main>
  <section id="recursos" aria-labelledby="titulo-recursos">
    <h2 id="titulo-recursos">Recursos</h2>
    <p>Consulte a programação e o mapa do evento.</p>
  </section>

  <section id="download" aria-labelledby="titulo-download">
    <h2 id="titulo-download">Baixar o aplicativo</h2>
    <p>Procure por “Guia do evento” na loja do seu celular.</p>
  </section>
</main>

<footer>
  <p>Organização do evento</p>
</footer>
```

No exemplo, o `href="#recursos"` leva ao bloco com `id="recursos"`. Já o `aria-labelledby="titulo-recursos"` usa o texto do `<h2>` como nome acessível da seção. Com esse nome, a `<section>` aparece na lista de regiões do leitor de tela.

Reserve essa identificação para seções importantes. Para um agrupamento que serve apenas para aplicar estilos, use `<div>`.

O `<header>` e o `<footer>` do exemplo identificam o cabeçalho e o rodapé da página. Quando ficam dentro de um `<article>` ou de uma `<section>`, representam o cabeçalho e o rodapé daquele bloco.

### Quando usar `aria-label` ou `aria-labelledby`

O `aria-label` define diretamente o **nome acessível** de um elemento, ou seja, o texto que um leitor de tela usa para identificá-lo. Esse nome não aparece na tela.

Por exemplo, se a página tiver dois menus sem títulos visíveis, dê a cada um um nome que indique sua finalidade.

```html
<nav aria-label="Principal">
  <a href="#recursos">Recursos</a>
  <a href="#download">Baixar o aplicativo</a>
</nav>

<nav aria-label="Redes sociais">
  <a href="https://www.instagram.com/">Instagram</a>
  <a href="https://www.linkedin.com/">LinkedIn</a>
</nav>
```

O `<nav>` já informa que a região é de navegação. Os nomes “Principal” e “Redes sociais” ajudam a distinguir os menus na lista de regiões do leitor de tela.

- Use `aria-label="Principal"` quando precisar fornecer o nome diretamente e não houver um texto visível adequado para isso (uma explicação do contexto do conteúdo por exemplo).

```html
<section id="features" aria-label="Funcionalidades do App">...</section>
```

- Prefira `aria-labelledby="titulo-recursos"` quando já existir um título visível que identifique a região. O valor é o `id` do elemento que contém o texto, como no exemplo da seção “Recursos”.

### Referências da WCAG 2.2

- [1.3.1 — Informações e Relações (nível A)](https://www.w3.org/Translations/WCAG22-pt-BR/#info-and-relationships). A marcação semântica ajuda as tecnologias assistivas a reconhecer a estrutura da página.
- [2.4.1 — Ignorar Blocos (nível A)](https://www.w3.org/Translations/WCAG22-pt-BR/#bypass-blocks). A navegação por regiões é uma forma de pular blocos repetidos em várias páginas, como o menu do site. Veja a [técnica H101 do W3C (em inglês)](https://www.w3.org/WAI/WCAG22/Techniques/html/H101).
