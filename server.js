// =============================================================================
// CV de Thacio Lopes — servidor Node/Express.
// Renderiza a pagina no servidor (bom pra SEO: o Google le tudo pronto).
// TODO O CONTEUDO fica em data/content.js — edite la, nao aqui.
// =============================================================================
const path = require('path');
const express = require('express');
const content = require('./data/content');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS: templates HTML com pedacinhos de dados (views/index.ejs)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// arquivos estaticos (css, js, imagens) ficam em /public
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));

// pagina principal
app.get('/', (req, res) => {
  res.render('index', { c: content });
});

// checagem de saude (util em hospedagem pra saber se o app esta de pe)
app.get('/health', (req, res) => res.json({ ok: true, uptime: process.uptime() }));

app.listen(PORT, () => {
  console.log('CV no ar em http://localhost:' + PORT);
});
