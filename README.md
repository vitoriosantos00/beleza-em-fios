# Beleza em Fios — Landing page

> **Beleza em Fios — por Rayssa Santos**
> *Cuidando da sua autoestima, fio a fio 💕*

Landing page oficial da marca **Beleza em Fios**: design de sobrancelhas, henna e beleza natural em **Boquim, Sergipe**, com atendimento mediante marcação prévia.

## Objetivo

Servir de vitrine profissional e de canal de conversão, pensada para quem chega pelo **link da bio do Instagram**. A conversão principal é o **agendamento pelo WhatsApp**.

## Identidade da marca

| Item | Valor |
|---|---|
| Marca | Beleza em Fios |
| Profissional | Rayssa Santos |
| Slogan oficial | Cuidando da sua autoestima, fio a fio 💕 |
| Especialidades | Sobrancelhas • Henna • Beleza natural |
| Localização | Boquim — Sergipe |
| Instagram | [@belezaemfios___](https://www.instagram.com/belezaemfios___/) |
| WhatsApp | (79) 99638-1342 |
| Funcionamento | Atendimento mediante marcação prévia |

Visual: tons terrosos, creme, off-white e verde-sálvia; títulos em **Cormorant Garamond** e textos em **DM Sans**.

## Tecnologias

- HTML5 semântico
- CSS3 (Custom Properties, Flexbox, Grid, `clamp()`)
- JavaScript puro, mínimo (menu mobile e pequenos detalhes de navegação)
- SVG para ícones e placeholders
- Fontes hospedadas no próprio projeto (licença SIL OFL, em `assets/fonts/`)

Sem frameworks, sem build, sem backend, sem banco de dados, sem rastreamento e sem dependências para instalar.

## Estrutura

```text
beleza-em-fios/
├── index.html                 # Estrutura e conteúdo
├── README.md
├── vercel.json                # Headers de segurança e cache
├── robots.txt
├── sitemap.xml
├── .gitignore
├── css/
│   ├── identidade-visual.css  # Cores, fontes, raios, sombras, espaçamentos (variáveis)
│   ├── style.css              # Layout e componentes (mobile-first)
│   └── responsive.css         # Menu mobile, tablet, desktop, movimento reduzido
├── js/
│   └── script.js              # Menu mobile, header na rolagem, botão flutuante, ano
└── assets/
    ├── fonts/                 # Cormorant Garamond e DM Sans (.woff2) + licenças
    ├── icons/                 # favicon.svg e apple-touch-icon.png
    └── images/
        ├── hero/              # Foto principal (provisória)
        ├── sobre/             # Retrato da Rayssa (provisório)
        ├── portfolio/         # Trabalhos 01 a 06 (provisórios)
        └── og/                # Imagem de compartilhamento (1200×630)
```

## Executar localmente

Por usar caminhos relativos, basta abrir o `index.html` no navegador. Para simular um servidor (recomendado), use um destes comandos dentro da pasta do projeto:

```bash
python3 -m http.server 8080
# ou
npx serve .
```

Depois acesse `http://localhost:8080`.

> Os headers de segurança do `vercel.json` só valem na Vercel. Localmente, a página funciona normalmente sem eles.

## Publicar na Vercel (gratuito)

1. Crie um repositório no GitHub e envie os arquivos:
   ```bash
   git init
   git add .
   git commit -m "Landing page Beleza em Fios"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/beleza-em-fios.git
   git push -u origin main
   ```
2. Em [vercel.com](https://vercel.com), entre com o GitHub e clique em **Add New › Project**.
3. Importe o repositório. Em **Framework Preset**, escolha **Other**. Não há comando de build nem pasta de saída.
4. Clique em **Deploy**. Cada novo `git push` publica automaticamente.
5. **Atualize o domínio** nos arquivos abaixo, trocando `https://belezaemfios.vercel.app` pelo endereço real que a Vercel gerar (ou pelo seu domínio próprio):
   - `index.html` → `canonical`, `og:url`, `og:image`
   - `robots.txt` → linha `Sitemap`
   - `sitemap.xml` → `<loc>`

O projeto também funciona em GitHub Pages, Netlify ou Cloudflare Pages. Nessas plataformas o `vercel.json` é ignorado; configure os headers equivalentes no painel delas, se quiser.

## Alterar a identidade visual

Edite **apenas** `css/identidade-visual.css`. Ali estão:

- `--color-*`: paleta (fundo, texto, marrom, sálvia, bordas)
- `--font-heading` e `--font-body`: famílias tipográficas
- `--text-*`: escala de tamanhos (fluida, com `clamp()`)
- `--radius-*`, `--shadow-*`, `--space-*`, `--container-width`

`style.css` e `responsive.css` só usam essas variáveis, então a página inteira acompanha a mudança.

Ao trocar cores, mantenha contraste mínimo de **4.5:1** entre texto e fundo (teste em [webaim.org/resources/contrastchecker](https://webaim.org/resources/contrastchecker/)).

**Trocar a fonte:** coloque os novos `.woff2` em `assets/fonts/`, ajuste os `@font-face` no topo de `identidade-visual.css` e os dois `<link rel="preload">` no `index.html`.

## Alterar textos

Todos os textos estão no `index.html`, organizados por seções comentadas (`HEADER`, `HERO`, `SOBRE`, `SERVIÇOS`, `RESULTADOS`, `EXPERIÊNCIA`, `COMO AGENDAR`, `INSTAGRAM`, `CONTATO`, `FOOTER`).

Blocos marcados como **“Texto provisório”** (com borda tracejada) aguardam informações reais:

- **Sobre:** apague o `<div class="placeholder-note">` e escreva a apresentação da Rayssa.
- **Serviços:** apague o `<p class="placeholder-inline">` do terceiro serviço e descreva os serviços oferecidos.

> Não publique certificações, cursos, preços, durações ou resultados que não sejam reais.

## Inserir imagens reais

1. Exporte as fotos em **WebP** (ou JPG), com largura entre 1000 e 1600 px e peso abaixo de ~250 KB.
2. Coloque o arquivo na pasta correspondente, por exemplo `assets/images/hero/hero.webp`.
3. No `index.html`, troque o `src`, ajuste `width`/`height` para as dimensões reais e reescreva o `alt` descrevendo a foto:
   ```html
   <img src="assets/images/hero/hero.webp" width="1200" height="1500"
        alt="Rayssa Santos finalizando um design de sobrancelhas">
   ```
4. Apague o arquivo `.svg` provisório que não for mais usado.

A foto do hero carrega imediatamente; as demais usam `loading="lazy"`.

**Monograma RS:** se quiser usar o monograma da identidade visual, salve-o em `assets/images/logo/` (crie a pasta) em SVG ou PNG e insira-o como elemento complementar, sem substituir o nome Beleza em Fios.

## Atualizar o portfólio

A galeria fica em `<ul class="gallery__grid">` (seção `RESULTADOS`). Cada foto é um `<li class="gallery__item">`.

- **Trocar uma foto:** siga o passo a passo de “Inserir imagens reais”.
- **Adicionar uma foto:** copie um `<li>` inteiro e altere `src` e `alt`.
- **Layout no desktop:** `gallery__item--tall` ocupa duas linhas e `gallery__item--wide` ocupa duas colunas. Com 6 fotos (1 *tall* + 1 *wide*), a grade fecha em 2 linhas de 4 colunas. Se mudar a quantidade, reequilibre essas classes.
- Use somente fotos de atendimentos reais da Beleza em Fios, com autorização das clientes.

## Atualizar serviços

Na seção `SERVIÇOS`, cada serviço é um `<li class="service">` com número, ícone, título (`h3`) e descrição. Copie um bloco para adicionar e apague para remover. No desktop, a lista mostra 3 colunas.

## Alterar o WhatsApp

O link segue o formato `https://wa.me/55DDDNUMERO?text=MENSAGEM`, com `55` (código do Brasil) antes do DDD, como exige o WhatsApp.

Atual: `https://wa.me/5579996381342?text=...`

Para mudar o número ou a mensagem, use **Localizar e substituir** no editor, no `index.html`:

- Número: substitua `5579996381342` em todas as ocorrências.
- Mensagem: gere o texto codificado (no console do navegador: `encodeURIComponent("Sua mensagem")`) e substitua o trecho depois de `?text=`.
- Atualize também o número exibido `(79) 99638-1342` na seção Contato e o `telephone` do bloco JSON-LD no `<head>`.

## Alterar o Instagram

Substitua `https://www.instagram.com/belezaemfios___/` e `@belezaemfios___` em todas as ocorrências do `index.html` (inclusive no bloco JSON-LD, em `sameAs`).

## Localização

O site mostra apenas **Boquim — Sergipe**, pois o endereço completo não foi informado. Quando houver endereço oficial, adicione um link no item `#localizacao` (há um comentário indicando o local):

```html
<a href="https://maps.google.com/?q=ENDERECO+CODIFICADO" target="_blank" rel="noopener noreferrer">Ver no mapa</a>
```

Não é preciso incorporar mapas (iframe); se fizer isso, a CSP precisará liberar `frame-src` para o domínio do mapa.

## Segurança

- Site 100% estático: sem backend, formulários, cookies, banco de dados ou analytics.
- Nenhuma dependência de terceiros em JavaScript; fontes servidas pelo próprio domínio.
- `script.js` não usa `innerHTML`, `eval` nem `new Function`; só altera classes, atributos e `textContent`.
- Links externos com `target="_blank" rel="noopener noreferrer"`.
- Headers no `vercel.json`:
  - `Content-Security-Policy` restritiva (tudo só de `'self'`, sem inline, sem frames, `frame-ancestors 'none'`)
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` desativando câmera, microfone, geolocalização etc.
  - `Strict-Transport-Security` (HTTPS obrigatório)
  - `Cross-Origin-Opener-Policy` e `X-Frame-Options`
- **Nunca** coloque senhas, tokens ou chaves no projeto: todo arquivo publicado é público.
- Ao adicionar qualquer recurso externo (fonte, mapa, script), lembre-se de liberá-lo na CSP. Caso contrário, o navegador irá bloqueá-lo.
- Não use atributos `style="..."` nem scripts inline no HTML: a CSP os bloqueia. Coloque estilos nos arquivos CSS.

## Acessibilidade

HTML semântico com hierarquia de títulos, link “Pular para o conteúdo”, foco visível, alvos de toque de pelo menos 44 px, menu mobile com `aria-expanded` e fechamento por Esc, textos alternativos, contraste AA e respeito a `prefers-reduced-motion`. Sem JavaScript, o menu aparece aberto como lista simples.

## Limitações

- Não há sistema de agendamento: o contato acontece pelo WhatsApp.
- O feed do Instagram não é exibido no site (sem APIs nem widgets, por privacidade e segurança).
- Fotos, apresentação da profissional e detalhes dos serviços estão **provisórios** até o envio do conteúdo real.
- Endereço completo e mapa não estão incluídos.
- O domínio `belezaemfios.vercel.app` usado em SEO é uma suposição; ajuste após o deploy.
