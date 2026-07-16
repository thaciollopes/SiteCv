# CV — Thacio Lopes (Node/Express)

Currículo online em **Node + Express + EJS**. A página é montada no servidor
(bom para o Google indexar), e **todo o conteúdo fica em um único arquivo**:
`data/content.js`. Para mudar qualquer texto ou projeto, edite só esse arquivo.

## Estrutura

```
cv-node/
├─ server.js            # servidor Express (não precisa mexer)
├─ package.json         # dependências e scripts
├─ data/
│  └─ content.js        # 👉 TODO o conteúdo (perfil, projetos, skills, etc.)
├─ views/
│  └─ index.ejs         # o "molde" HTML (raramente se mexe)
└─ public/
   ├─ styles.css        # visual
   └─ app.js            # animações + modais dos projetos
```

## Rodar no seu PC

Precisa do **Node.js 18+** instalado.

```bash
cd cv-node
npm install      # só na primeira vez (baixa express e ejs)
npm start        # sobe em http://localhost:3000
```

Abra `http://localhost:3000` no navegador. Para desenvolver com recarga automática:
`npm run dev`.

## Como editar o conteúdo

Abra `data/content.js`. Está tudo comentado e organizado:
- **profile / contato** — seus dados e links.
- **projetos** — cada projeto tem `titulo`, `desafio`, `atuacao` (lista),
  `tecnologias` (lista) e `resultado`. Para adicionar um novo projeto, copie um
  bloco `{ ... }` existente, troque os textos e dê um `id` novo (sem espaços).
  Ele aparece sozinho como card clicável + modal.
- **experiencia / skills / formacao** — mesma ideia: listas simples.

Salvou? Se estiver rodando, o servidor recarrega (com `npm run dev`) ou reinicie
o `npm start`.

## Subir na Hostinger (plano com Node.js)

1. **hPanel → Avançado → Node.js** (ou "Configurar aplicativo Node.js").
2. **Criar aplicativo:**
   - **Versão do Node:** 18 ou superior.
   - **Pasta raiz (application root):** onde você vai colocar os arquivos (ex.: `cv`).
   - **Arquivo de inicialização (startup file):** `server.js`.
3. **Envie os arquivos** desta pasta (`cv-node`) para essa pasta raiz — pelo
   Gerenciador de Arquivos ou por Git. **Não envie a pasta `node_modules`.**
4. No painel do Node.js, clique em **Run NPM Install** (ele instala express e ejs).
5. Clique em **Start / Restart**. O app sobe.
6. Aponte o domínio `awaydev.com.br` para esse aplicativo (o hPanel do Node
   costuma ter um campo de domínio; ou a Hostinger indica o proxy).

> Se a hospedagem Node der trabalho, existe um **plano B pronto**: a versão
> estática de página única em `../cv-thacio/index.html` — é só subir aquele
> arquivo em `public_html`. Perde a organização em Node, mas fica no ar na hora.

## Publicar no GitHub (opcional, mas conta como portfólio)

```bash
cd cv-node
git init
git add .
git commit -m "CV em Node/Express, data-driven, com projetos interativos"
```

Depois crie um repositório e faça o `push`. O `.gitignore` já ignora o
`node_modules`.
