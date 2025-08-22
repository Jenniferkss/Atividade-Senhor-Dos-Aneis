import express from "express";
import personagens from "./src/data/personagens.js";


const app = express();
app.use(express.json());

const serverPort = 3000;

app.get("/",(req,res) => {
    res.send("Bem vindo ao servidor do Mundo do Senhor dos Anéis ...")
});

app.get("/personagens", (req,res) => {
    res.json(personagens);
});

app.get("/personagens/id/:id",(req,res)=> {
    const id = parseInt(req.params.id);
    const personagem = personagens.find(p => p.id === id);

    if(personagem){
        res.status(200).json(personagem)
    } else{
        res.status(404).json({
            mensagem: "Personagem não encontrado"
        })
    }
})
app.get("/personagens/nome/:nome",(req,res) => {
let nome = req.params.nome;
nome = nome.toLowerCase();
const nomesFiltrados = personagens.filter(p => p.nome.toLowerCase().includes(nome));
if (nomesFiltrados){
    res.status(200).json(nomesFiltrados)
} else{
    res.status(404).json({
        mensagem: "Personagem não encontrado"
    })
};
}); 
app.get("/personagens/raca/:raca",(req,res) => {
let raca = req.params.raca;
raca = raca.toLowerCase();

const racaFiltrado = personagens.filter(p => p.raca.toLowerCase().includes(raca));

if (racaFiltrado.length > 0){
    res.status(200).json(racaFiltrado)
} else{
    res.status(404).json({
        mensagem: "Nenhum personagem da dessa raça encontrado"
    })
};
});

 app.get("/personagens/vivos",(req,res) => {
let vivo = req.params.vivo;
const vivoFiltrado = personagens.filter(p => p.vivo);
if (vivoFiltrado){
    res.status(200).json(vivoFiltrado)
} else {
    res.status(404).json({
        mensagem: "O personagem não esta vivo"
    })
};
}); 

app.listen(serverPort,()=> {
    console.log(`Servidor esta rodando em http://localhost:${serverPort}...`);
    
});