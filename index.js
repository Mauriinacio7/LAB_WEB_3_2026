const express = require('express');
// express: cria o servidor

const app = express();
// app: nosso servidor

const db = require('./db/connection');
// conexão com o banco

const Contato = require('./models/Contato');
// model (tabela)

app.use(express.json());
// permite receber JSON

// 🔄 sincroniza o banco (cria tabela automaticamente)
db.sync()
  .then(() => {
    console.log('Banco conectado!');

    app.listen(3000, () => {
      console.log('Servidor rodando em http://localhost:3000');
    });
  })
  .catch(err => console.log(err));


// 🔥 ROTA POST → CRIAR CONTATO
app.post('/contatos', async (req, res) => {
  const { nome, idade, empresa, email } = req.body;

  try {
    await Contato.create({
      nome,
      idade,
      empresa,
      email
    });

    res.send('Contato criado com sucesso!');
  } catch (err) {
    res.send('Erro ao criar contato');
  }
});


// 🔥 ROTA GET → BUSCAR CONTATOS
app.get('/contatos', async (req, res) => {
  try {
    const contatos = await Contato.findAll();
    res.json(contatos);
  } catch (err) {
    res.send('Erro ao buscar contatos');
  }
});