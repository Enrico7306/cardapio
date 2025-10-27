const express = require('express');
const path = require('path'); // Para trabalhar com caminhos de arquivo
const app = express();
const port = 5001; 

app.listen(port, () => {
    console.log(`Servidor Node.js rodando em http://localhost:${port}`);
});