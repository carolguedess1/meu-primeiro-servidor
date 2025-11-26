// 1° Importa a biblioteca Express 
const express = require('express');

// 2° Cria a instância do servidor (objeto principal)
const app = express(); 

// 3° Define a porta onde o servidor vai "atender"
const port = 3000;    // A porta é o "apartamento" no "prédio" (localhost). A porta 3000 é um valor comum para desenvolvimento.

 // 4° Cria a rota raiz 
app.get('/', (req, res) => {
  res.send('Olá, Mundo do Back-end!');   
});

// 5° Inicia o servidor e escuta na porta definida
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
}); 