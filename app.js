const express = require('express');

const app = express();
const port = 3000;

// Permite receber JSON no body das requisições
app.use(express.json());

//Banco de dados fake
let animes = [
    {id: 1, name: "Boku no Hero Academia", ranking: 1068},
    {id: 2, name: "Attack on Titan", ranking: 125},
    {id: 3, name: "Re:Zero Starting Life in Another World", ranking: 378},
    {id: 4, name: "Jujutsu Kaisen", ranking: 159},
    {id: 5, name: "No Game No Life", ranking: 698},
    {id: 6, name: "Your Lie in April", ranking: 88},
    {id: 7, name: "Toradora", ranking: 686},
    {id: 8, name: "Angel Beats", ranking: 654},
    {id: 9, name: "KonoSuba", ranking: 598},
    {id: 10, name: "Cowboy Bebop", ranking: 51}
];

//GET - lista todos os animes do catálogo
app.get('/animes', (req, res) => {
    res.json(animes);
});

//GET - busca animes pelo id
app.get('/animes/:id', (req, res) => {
    const id = Number(req.params.id);
    const anime = animes.find(u => u.id === id);

    if(!anime){
        return res.status(404).json({ mensagem: 'Anime não encontrado' });
    }

    res.json(anime);
});

//POST - adiciona um novo anime
app.post('/animes', (req, res) => {
    const {name, ranking } = req.body;

    if(!name || ranking === undefined){
        return res.status(400).json({mensagem: 'Nome e ranking são obrigatórios'});
    }

    const novoAnime = {
        id: animes.length + 1,
        name,
        ranking
    }

    animes.push(novoAnime);

    res.status(201).json(novoAnime);
});

//Servidor ouvindo na porta 3000
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});