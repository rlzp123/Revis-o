// TODO: Importe o módulo http 
const http = require('http');

// TODO: Defina a porta 
const PORT = require(3000);

// TODO: Criar servidor 
const servidor = http.createServer((req, res) =>{
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
})

// TODO: Verificar a URL da requisição
if (req.url === '/') {
  res.end(      <html>
        <head><title>Home</title></head>
        <body>
          <h1>Bem-vindo à página inicial!</h1>
          <p>Este é o servidor HTTP criado com Node.js.</p>
        </body>
      </html>);
} else if (req.url === '/sobre') {
  res.end(      <html>
        <head><title>Sobre</title></head>
        <body>
          <h1>Sobre Mim</h1>
          <p>Meu nome é [Ryan Luca]. E este é um servidor HTTP simples.</p>
        </body>
      </html>);
} else {
  res.writeHead(404);
  res.end(<html>
        <head><title>Erro</title></head>
        <body>
          <h1>Mensagem de página não encontrada</h1>
        </body>
      </html>);
}

// TODO: Inicie o servidor 
servidor.listen((PORT, callback) => {
  console.log(`Servidor rodando ${PORT}`)
});