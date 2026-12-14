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

## Contraste entre o texto e o fundo

O contraste indica quanto o texto se destaca do fundo. Um texto cinza-claro sobre um fundo quase branco pode ser difícil de ler, especialmente para pessoas com baixa visão. Quanto maior o primeiro número da relação de contraste, maior a diferença de luminosidade entre as duas cores.

O [critério 1.4.3 da WCAG 2.2 — Contraste mínimo (nível AA)](https://www.w3.org/Translations/WCAG22-pt-BR/#contrast-minimum) define os seguintes valores para o texto da página.

| Tamanho do texto | Contraste mínimo |
| --- | --- |
| Normal | **4,5:1** |
| Grande (a partir de 24 px ou de 18,67 px em negrito) | **3:1** |

### Exemplo do projeto

O parágrafo de abertura usa texto de 20 px sem negrito. Ele entra na categoria de texto normal e precisa atingir **4,5:1**. Veja o que mudou ao escurecer o texto da classe `.text-muted` e manter o fundo `#f8f9fa`.

| Cor do texto | Contraste aproximado | Resultado no nível AA |
| --- | --- | --- |
| Antes — `#6c757d` | 4,45:1 | Reprovado |
| Depois — `#51585d` | 6,86:1 | Aprovado |

Mesmo perto do mínimo, 4,45:1 ainda fica abaixo de 4,5:1. Não arredonde o resultado para decidir se ele passa.

## Transcrição descritiva de vídeos sem áudio

Uma transcrição descritiva conta em texto o que acontece no vídeo. Mesmo sem falas, um vídeo pode transmitir informações importantes por meio de imagens, movimentos e textos na tela.

O [critério 1.2.1 da WCAG 2.2 (nível A)](https://www.w3.org/Translations/WCAG22-pt-BR/#audio-only-and-video-only-prerecorded) permite oferecer uma descrição em texto ou uma faixa de áudio que transmita as mesmas informações do vídeo pré-gravado sem áudio. Há uma exceção quando o vídeo já é uma alternativa a um texto da página e está claramente identificado como tal.

### Exemplo do projeto

Os dois elementos `<video>` exibem o mesmo arquivo sem áudio, `demo-screen.mp4`. Por isso, ambos podem apontar para uma única descrição. Coloque um link visível perto de cada vídeo.

```html
<a href="#transcricaoVideo">Ler a descrição do vídeo</a>
```

No destino do link, use uma seção com `id="transcricaoVideo"`, um título e parágrafos. Descreva, na ordem em que aparecem, as ações, as mudanças na tela e os textos necessários para entender a demonstração.

O texto “Transcrição do vídeo” sozinho é apenas um título. O elemento `<transcript>` não faz parte do HTML padrão e `<link rel="transcript">` não cria um link visível. Veja o [guia de transcrições do W3C (em inglês)](https://www.w3.org/WAI/media/av/transcripts/).

## Como ocultar conteúdo com `d-none`, `visually-hidden` e `aria-hidden`

`d-none` e `visually-hidden` são classes do Bootstrap. Já `aria-hidden` é um atributo ARIA. A escolha depende de quem precisa acessar o conteúdo.

| Recurso | Aparece na tela? | O leitor de tela consegue ler? |
| --- | --- | --- |
| `d-none` | Não | Não, enquanto o elemento estiver com `display: none`. |
| `visually-hidden` | Não | Sim. |
| `aria-hidden="true"` | Sim, se já estiver visível. | Não. |

Use `d-none` para ocultar, por exemplo, uma mensagem de sucesso até que o formulário seja enviado. Use `visually-hidden` para complementar o texto de um link quando o contexto visual já deixa claro o destino.

```html
<a href="#recursos">Saiba mais<span class="visually-hidden"> sobre os recursos do aplicativo</span></a>
```

Na tela aparece “Saiba mais”. O leitor de tela pode anunciar “Saiba mais sobre os recursos do aplicativo”. Com `d-none` no `<span>`, o complemento também ficaria oculto para o leitor de tela.

Esse exemplo segue a [técnica C7 da WCAG 2.2](https://www.w3.org/WAI/WCAG22/Techniques/css/C7), que ajuda a atender ao critério 2.4.4 (nível A) sobre a finalidade dos links.

### Quando usar `aria-hidden="true"`

O atributo `aria-hidden="true"` oculta um elemento e tudo o que está dentro dele dos leitores de tela, sem alterar a aparência da página. Use-o em elementos decorativos ou que repetem uma informação já disponível em texto.

```html
<button type="button">
  <span aria-hidden="true">✕</span>
  Fechar
</button>
```

Na tela, o botão mostra o símbolo ✕ e a palavra “Fechar”. O leitor de tela anuncia o botão pelo nome “Fechar”, sem precisar ler o símbolo.

**Cuidado com o foco do teclado.** Aplique o atributo apenas ao símbolo. Se você colocar `aria-hidden="true"` no botão ou em um elemento que o contém, o botão ainda poderá receber foco pelo teclado e ficar sem identificação para quem usa leitor de tela.

Consulte a [definição de `aria-hidden` na especificação WAI-ARIA do W3C](https://www.w3.org/TR/wai-aria-1.2/#aria-hidden).

## Ferramentas para verificar a acessibilidade

### Site

No [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/), informe a cor do texto em **Foreground Color** e a do fundo em **Background Color**. Para repetir o exemplo, mantenha o fundo `#f8f9fa` e teste as duas cores da tabela. Confira o resultado de **WCAG AA** em **Normal Text**. *Pass* indica aprovação e *Fail* indica que o contraste ficou abaixo do mínimo.

### Extensões para o Chrome

| Ferramenta | Quando usar |
| --- | --- |
| [WCAG Color contrast checker](https://chromewebstore.google.com/detail/wcag-color-contrast-check/plnahcmalebffmaghcpcmpaciebdhgdf) | Para localizar textos com contraste insuficiente na página. |
| [WAVE Evaluation Tool](https://chromewebstore.google.com/detail/wave-evaluation-tool/jbbplnpkjmmeebjpijfedlgcdilocofh) | Para visualizar erros e alertas junto aos elementos da página e revisar a hierarquia de títulos. |
| [axe DevTools - Web Accessibility Testing](https://chromewebstore.google.com/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd) | Para executar testes automáticos no DevTools, localizar o HTML afetado e consultar sugestões de correção. |
| [Colour Contrast Checker](https://chromewebstore.google.com/detail/colour-contrast-checker/nmmjeclfkgjdomacpcflgdkgpphpmnfe) | Para selecionar duas cores diretamente na página e comparar o contraste entre elas. |

Ao comparar os resultados com os de uma aula, confira a versão da ferramenta e as regras ativadas. Complete a avaliação navegando pela página com o teclado e com um leitor de tela.
