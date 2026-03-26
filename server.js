
const http = require('http');
const fs = require('fs');
const path = require('path');


function serveHTML(res, filePath) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Erro interno do servidor');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        }
    });
}

const server = http.createServer((req, res) => {
    console.log(`Rota acessada: ${req.url}`);

   
    const publicPath = path.join(__dirname, 'public');

    
    if (req.url === '/' || req.url === '/index.html') {
        serveHTML(res, path.join(publicPath, 'index.html'));
    } else if (req.url === '/pagina-1') {
        serveHTML(res, path.join(publicPath, 'pagina-1.html'));
    } else if (req.url === '/pagina-2') {
        serveHTML(res, path.join(publicPath, 'pagina-2.html'));
    } else if (req.url === '/pagina-3') {
        serveHTML(res, path.join(publicPath, 'pagina-3.html'));
    } else if (req.url === '/pagina-4') {
        serveHTML(res, path.join(publicPath, 'pagina-4.html'));
    } else if (req.url === '/pagina-5') {
        serveHTML(res, path.join(publicPath, 'pagina-5.html'));
    } else {
       
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Página não encontrada');
    }
});


const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});