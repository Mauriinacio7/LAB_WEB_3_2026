const { DataTypes } = require('sequelize');
// DataTypes: define os tipos das colunas

const db = require('../db/connection');
// pega a conexão com o banco

const Contato = db.define('Contato', {
  id: {
    type: DataTypes.INTEGER, // número inteiro
    autoIncrement: true,     // aumenta sozinho
    primaryKey: true         // chave principal
  },

  nome: {
    type: DataTypes.STRING // texto
  },

  idade: {
    type: DataTypes.INTEGER // número inteiro
  },

  empresa: {
    type: DataTypes.STRING // texto
  },

  email: {
    type: DataTypes.STRING // texto
  }

}, {
  timestamps: true // cria createdAt e updatedAt automático
});

module.exports = Contato;
// exporta o model