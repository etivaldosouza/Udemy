const Sequelize = require('sequelize')
const connection = require('./database')


// criando o model Resposta
const Resposta = connection.define('respostas', {

    //definindo campo e tipos
    corpo:{
        type: Sequelize.TEXT,
        allowNull: false,
    },
    perguntaId:{
        type: Sequelize.INTEGER,
        allowNull: false,
    }

})

// sincronizando o model com o bco de dados
Resposta.sync({force:false});

module.exports = Resposta;