// Importando o Express
const express = require('express');
const app = express();
const port = 3000;

// Middleware para permitir a leitura de dados JSON no corpo das requisições
app.use(express.json());

// Dados simulados (em memória)
let clientes = [
  { _id: "123456789", nome: "João", sobreNome: "da Silva" },
  { _id: "123456710", nome: "Zé", sobreNome: "de Souza" },
  { _id: "123456711", nome: "Maria", sobreNome: "de Souza" }
];

// Rota GET para listar todos os clientes
app.get('/clientes', (req, res) => {
  res.status(200).json(clientes);
});

// Rota POST para cadastrar um cliente
app.post('/clientes', (req, res) => {
  const { nome, sobreNome } = req.body;
  const novoCliente = {
    _id: (Math.random() * 1000000000).toFixed(0), // Gerando ID único aleatório
    nome,
    sobreNome
  };
  clientes.push(novoCliente);
  res.status(200).send();
});

// Rota PUT para atualizar um cliente
app.put('/clientes/:id', (req, res) => {
  const { id } = req.params;
  const { nome, sobreNome } = req.body;

  let cliente = clientes.find(c => c._id === id);
  if (cliente) {
    cliente.nome = nome || cliente.nome;
    cliente.sobreNome = sobreNome || cliente.sobreNome;
    res.status(200).json(cliente);
  } else {
    res.status(404).send('Cliente não encontrado');
  }
});

// Rota DELETE para remover um cliente
app.delete('/clientes/:id', (req, res) => {
  const { id } = req.params;
  const index = clientes.findIndex(c => c._id === id);
  if (index !== -1) {
    clientes.splice(index, 1);
    res.status(200).send();
  } else {
    res.status(404).send('Cliente não encontrado');
  }
});

// Iniciando o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
