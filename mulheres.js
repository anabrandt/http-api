import express from "express";
import { v4 as uuidv4 } from "uuid";

const app = express();
app.use(express.json());
const router = express.Router();

const porta = 3333;

const mulheres = [
  {
    nome: "Simara Conceicao",
    imagem: "github.com/anabrandt.png",
    minibio: "Desenvolvedora e instrutora",
  },
  {
    nome: "Lilian Tavares",
    imagem: "",
    minibio: "Psicóloga",
  },
];

// GET
function mostraMulheres(request, response) {
  response.json(mulheres);
}
// POST
function criaMulher(request, response) {
  const novaMulher = {
    id: uuidv4(),
    nome: request.body.nome,
    imagem: request.body.imagem,
    minibio: request.body.minibio,
  };
  mulheres.push(novaMulher);
  response.json(mulheres);
}

//PATCH
function corrigeMulher(request, response){
  function encontraMulher(){
    // condição pra encontrar
    if(mulheres.id === request.params.id){
      return mulher
    }
  }
  const mulherEncontrada = mulheres.find(encontraMulher)
  //esses ifs alteram SE...
  if(request.body.nome){
    mulherEncontrada.nome = request.body.nome
  }

  if(request.body.minibio){
    mulherEncontrada.minibio = request.body.minibio
  }

  if(request.body.imagem){
    mulherEncontrada.imagem = request.body.imagem
  }
  //resposta pra alteração feita
  response.json(mulheres)
}

// PORTA
function mostraPorta() {
  console.log("Servidor criado e rodando na porta", porta);
}

app.use(router.get("/mulheres", mostraMulheres));
app.use(router.post("/mulheres", criaMulher));
app.use(router.patch('/mulheres/:id', corrigeMulher))

app.use(router);
app.listen(porta, mostraPorta);
