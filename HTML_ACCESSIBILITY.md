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
