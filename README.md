# BXTech — Landing Page

Página oficial da BXTech (manutenção de computadores e notebooks em Vitória, Serra, Vila Velha e Cariacica/ES).
Site estático puro: HTML + CSS + JavaScript, sem framework e sem build. É só publicar a pasta.

## Estrutura do projeto

```
bxtech-landing/
├── index.html                  ← todo o conteúdo (textos, preços, links)
├── README.md                   ← este guia
├── netlify.toml                ← configuração de publicação na Netlify
├── .gitignore                  ← arquivos que o Git deve ignorar
├── assets/
│   ├── logo-bxtech.png         ← logo oficial (fundo transparente, também é o favicon)
│   └── og-bxtech.png           ← imagem de prévia ao compartilhar o link (1200×630)
├── css/
│   ├── variaveis.css           ← TODAS as cores da página (mude cor só aqui)
│   ├── base.css                ← reset, fontes e fundo ambiente
│   ├── cabecalho-e-hero.css    ← cabeçalho fixo, botões e primeira tela
│   ├── sintomas.css            ← cards clicáveis de sintomas
│   ├── servicos-e-precos.css   ← diagnóstico, tabela de preços e blocos de preço
│   ├── secoes.css              ← como funciona, área, garantia, FAQ e rodapé
│   ├── responsivo.css          ← ajustes de tablet e celular
│   └── utilidades.css          ← classes pequenas de ajuste pontual
└── js/
    └── main.js                 ← cabeçalho ao rolar, animações, sintomas e FAQ
```

Regras do projeto:

- **Cor só em `css/variaveis.css`.** Nenhum outro arquivo usa cor direta; tudo é `var(--nome-da-cor)`.
  Para trocar o verde da marca na página inteira, mude `--green` (e, se quiser, `--green-bright`).
  O número no fim das variáveis de transparência é a opacidade: `--verde-transparente-070` = verde com 7% de opacidade.
- **A ordem dos `<link>` de CSS no `index.html` importa.** `variaveis.css` primeiro;
  `responsivo.css` e `utilidades.css` por último, porque eles sobrescrevem os anteriores.
- **Sem `style=""` inline.** Ajuste pontual vira classe em `css/utilidades.css`.

## Como rodar no seu computador (VS Code)

Opção 1 — Live Server (recomendado):

1. Abra a pasta `bxtech-landing` no VS Code.
2. Instale a extensão **Live Server** (se ainda não tiver).
3. Clique com o botão direito em `index.html` → **Open with Live Server**.
4. A página abre no navegador e atualiza sozinha a cada salvamento.

Opção 2 — sem extensão, pelo terminal na pasta do projeto:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador.

> Abrir o `index.html` com dois cliques também funciona, mas o Live Server
> evita cache antigo e mostra as mudanças na hora.

## Como editar

### Preços e textos

Tudo fica no `index.html`, com comentários marcando cada seção
(`<!-- SERVIÇOS E PREÇOS: ... -->`, `<!-- SINTOMAS: ... -->` etc.).

- **Mudar um preço:** procure o valor no arquivo (ex.: `R$ 130`) e troque o texto.
  Atenção: alguns valores aparecem em mais de um lugar (diagnóstico R$ 80 aparece
  no hero, nos sintomas, no bloco de destaque e no FAQ). Use **Ctrl+H** no VS Code
  para trocar todas as ocorrências de uma vez — e confira o contexto de cada uma.
- **Mudar um texto:** edite direto no HTML da seção correspondente.

### Cores

Só em `css/variaveis.css`. Cada variável tem um comentário dizendo onde ela é usada.
Exemplo: `--bg` é o fundo da página, `--ink` o texto principal, `--green` o verde da marca.

### WhatsApp

Os botões são links `https://wa.me/5527988111330` com a mensagem já preenchida
(o texto depois de `?text=`). Para trocar o número, use Ctrl+H procurando
`5527988111330` no `index.html` e substitua em todos os lugares.

### Logo

Substitua `assets/logo-bxtech.png` por outro PNG com o mesmo nome
(de preferência fundo transparente). Ela é usada no cabeçalho, no hero,
na chamada final, no rodapé e como ícone da aba do navegador (favicon).

### Fontes

Archivo (títulos), Manrope (texto) e JetBrains Mono (preços) vêm do Google Fonts,
carregadas no `<head>` do `index.html`. Sem internet, a página usa as fontes do aparelho.

## Como subir no GitHub

Na pasta do projeto, pelo terminal:

```bash
git init
git add .
git commit -m "Landing page BXTech"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/bxtech-landing.git
git push -u origin main
```

(Crie antes o repositório vazio `bxtech-landing` no GitHub, sem README, para não dar conflito.)

Depois, a cada alteração:

```bash
git add .
git commit -m "Descreva o que mudou"
git push
```

## Como publicar na Netlify

1. Entre em [netlify.com](https://www.netlify.com) → **Add new site** → **Import an existing project**.
2. Conecte o GitHub e escolha o repositório `bxtech-landing`.
3. **Build command:** deixe vazio (não há build).
   **Publish directory:** `.` (a raiz do projeto — o `netlify.toml` já diz isso).
4. Clique em **Deploy**. Em segundos o site está no ar num endereço
   tipo `bxtech-landing.netlify.app` (dá para renomear em **Site settings → Change site name**).
5. Daí em diante, **cada `git push` republica o site automaticamente**.
6. **Confira o endereço nas tags de compartilhamento:** no topo do `index.html`,
   `og:url` e `og:image` apontam para `bxtech.netlify.app`. Se o nome do site
   na Netlify ficar diferente, troque esse endereço pelo real (Ctrl+H),
   senão a prévia ao compartilhar no WhatsApp/Facebook não carrega a logo.

Alternativa rápida sem Git: arrastar a pasta do projeto para a área de deploy manual da Netlify.
Funciona, mas o caminho GitHub → Netlify é melhor porque atualiza sozinho a cada push.

### Domínio próprio (quando quiser)

Em **Domain settings** na Netlify, adicione o domínio (ex.: `bxtech.com.br`)
e siga as instruções de DNS que ela mostra. O HTTPS é ativado automaticamente.
Depois de publicado, lembre de trocar o link da bio do Instagram para o endereço novo.

## Checklist antes de publicar uma alteração

- [ ] Abri no Live Server e olhei a página inteira
- [ ] Testei no celular (ou na visualização mobile do navegador, F12 → ícone de celular)
- [ ] Cliquei num card de sintoma e numa pergunta do FAQ
- [ ] Cliquei num botão de WhatsApp e a mensagem veio preenchida
- [ ] Se mudei preço, procurei o valor antigo no arquivo inteiro (Ctrl+F)

## Observações

- A página não coleta dados: sem formulário, sem analytics, sem cookies.
  Se um dia quiser medir visitas, dá para ligar o analytics da Netlify ou o Google Analytics.
- O arquivo único antigo (`landing-page-bxtech-designer.html`, com tudo embutido)
  continua guardado como reserva; este projeto é a versão organizada dele,
  com o mesmo visual e o mesmo conteúdo.
