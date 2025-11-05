const express = require('express');
const app = express();

const port = 5100;

app.get('/', (req, res) => {
    res.send("Hola server en Express");
});

app.listen(port, () => {
    console.log(`Servidor funcionando en http://localhost:${port}`);
});
