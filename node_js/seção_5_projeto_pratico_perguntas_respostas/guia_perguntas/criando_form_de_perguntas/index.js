const express = require("express"); // importando o express
const app = express(); // iniciando o express e passando essa inicial. a var app
const bodyParser = require("body-parser");
const connection = require("./database/database"); // caminho completo pois ñ o arquivo ñ está na mesma pasta
const Pergunta = require("./database/Pergunta");
const Resposta = require("./database/Resposta")

// testando database
connection
    .authenticate()
    .then(() => {
        console.log("Conexão feita com o banco de dados!");
    })
    .catch((msgErro) => {
        console.log(msgErro);
    });

// Estou dizendo para o Express usar o EJS como View engine
app.set("view engine", "ejs");

// body-parser
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

//definindo o uso de arquivos estáticos
app.use(express.static("public"));

// rotas
app.get("/", function (req, res) {
    Pergunta.findAll({
        raw: true,
        order: [
            //Pergunta.findAll = select * from perguntas
            ["id", "desc"], // order e os parametros id e desc ordena as perguntas na forma decrescente de id(no bco a ultima pergunta tem o id maior)
        ],
    }).then((perguntas) => {
        // equivalente ao select * from perguntas
        res.render("index", {
            perguntas: perguntas,
        });
    });
});

app.get("/perguntar", (req, res) => {
    res.render("perguntar");
});

//rota que recebe os dados do formulario
app.post("/salvarpergunta", function (req, res) {
    var titulo = req.body.titulo;
    var descricao = req.body.descricao;
    //res.send(`Formulario recebido! <br>Titulo: ${titulo}<br> Descrição: ${descricao}`)

    // salvando as perguntas no banco
    Pergunta.create({
        // equivalente ao insert into
        titulo: titulo,
        descricao: descricao,
    }).then(() => {
        // aqui eu estou redirecionando o usuario p/ pag. principal após enviar a pergunta
        res.render('sucesso')
             
    });
});


//rota para pagina de uma pergunta especifica  pegando id do bco como parâmetro
app.get("/pergunta/:id", (req, res) => {
    var id = req.params.id; // pega o nr digitado no parametro  
    Pergunta.findOne({   // findOne(busca um dado do banco(pergunta))
        where: { id: id }, // onde id do params == id da pergunta do banco
    }).then(perguntaSelec => { // variavel criada p/ armazenar a pegunta do id informado
        if(perguntaSelec != undefined) { // achou pergunta      
                 
            Resposta.findAll({
                where: {perguntaId: perguntaSelec.id}, // id da resposta igual o id da pagina  
                order:[['id','desc']]
            }).then(respostas =>{
                    res.render('pergunta',{ // exibe pagina pergunta(view pergunta.ejs)
                    perguntaSelec1: perguntaSelec,  // perguntaSelec1: var criada p/armazenar perguntaSelec p/ ser usada na view pergunta.ejs
                    respostas: respostas
                }) 
            })
        }else{ // pergunta ñ encontrada 
            res.redirect('/') // redireciona p/ pág.principal
        }
    });
});


// rota para resposta
app.post('/responder',(req,res) => {
    var corpo = req.body.corpo
    var perguntaId = req.body.pergunta

    //salva resposta no banco
    Resposta.create({
        corpo: corpo,
        perguntaId: perguntaId

    }).then(() => {  //
        res.render('respondida',{
            perguntaId:perguntaId
        })
    })
})


app.listen(8080, () => {
    console.log("App rodando na porta 8080!");
});
