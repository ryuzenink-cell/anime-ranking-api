const express = require('express'); // Importação do framework EXPRESS

const app = express(); // Código que cria uma instância no servidor
const port = 3000;     //Pre definição da porta onde o servidor irá rodar 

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
    res.json(animes); // Quando alguém acessar /animes, o servidor responderá com todos os dados do banco fake
});

//GET - busca animes pelo id
app.get('/animes/:id', (req, res) => {  // Definição da rota - Metodo PUT - id = parametro | GET obtem dados
    const id = Number(req.params.id);   // 'req.params.id vem como string | Number() converte para número
    const anime = animes.find(u => u.id === id);  // Busca no array o anime com o id escolhido

    if(!anime){  // BOA PRATICA - 404 = recurso não encontrado
        return res.status(404).json({ mensagem: 'Anime não encontrado' });
    }

    res.json(anime);  // Retorna o anime buscado
});

//POST - adiciona um novo anime
app.post('/animes', (req, res) => {     // Definição da rota /animes - POST envia dados
    const {name, ranking } = req.body;  // Extração dos dados enviados pelo cliente

    // Garente que o cliente enviou dados validos  - 400 = requisição invalida
    if(!name || ranking === undefined){  
        return res.status(400).json({mensagem: 'Nome e ranking são obrigatórios'});
    }

    // Código que monta um novo registro
    const novoAnime = {
        id: animes.length + 1,
        name,
        ranking
    }

    // Adiciona o novo registro no array simulando banco de dados
    animes.push(novoAnime);

    // 201 = criado com sucesso + retorna o anime adicionado
    res.status(201).json(novoAnime);
});

// PUT - atualizar anime da lista
app.put('/animes/:id', (req, res) => {  // Definição da rota - Metodo PUT - id = parametro
    const id = Number(req.params.id);   // 'req.params.id vem como string | Number() converte para número
    const {name, ranking} = req.body;   // Coleta dos dados enviados pelo cliente

    const anime = animes.find(u => u.id === id);   // Busca no array o anime com o id escolhido

    // BOA PRATICA - 404 = recurso não encontrado
    if(!anime){
        return res.status(404).json({ mensagem: 'Anime não encontrado' });
    }

    // Garente que o cliente enviou dados validos  - 400 = requisição invalida
    if(!name || ranking === undefined){
        return res.status(400).json({mensagem: 'Nome e ranking são obrigatórios'});
    }

    anime.name = name;         // Modificação direta do objeto no array
    anime.ranking = ranking;   // Modificação direta do objeto no array

    res.json(anime);           // Retorna o anime atualizado
});

// Servidor ouvindo na porta 3000
app.listen(port, () => {  // API passa a ouvir requisições na porta definida em 'port' (const port = 3000)
    console.log(`Servidor rodando em http://localhost:${port}`);  // roda quando o servidor inicia com sucesso
});