const http = require('http');
const port = 5021; 

const server = http.createServer((req, res) =>{
    res.writeHead(200, {'content-type': 'text/plain'});
    res.end('Hola server');
})

server.listen(port, () =>{
    console.log(`Servidor en http://localhost:${port}`);    
});