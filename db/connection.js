const { Sequelize } = require('sequelize');
// Sequelize: ferramenta que conecta com o banco

const sequelize = new Sequelize({
  dialect: 'sqlite', 
  // dialect: tipo de banco (sqlite)

  storage: './banco.sqlite'
  // storage: nome do arquivo do banco (vai ser criado automaticamente)
});

module.exports = sequelize;
// exporta a conexão para usar no projeto