// Simulação de banco de dados em memória
let produtos = [];

// Página inicial
exports.getIndex = (req, res) => {
    res.render('index');
};

// Página Sobre
exports.getSobre = (req, res) => {
    res.render('sobre');
};

// Página Contato
exports.getContato = (req, res) => {
    res.render('contato');
};

// Página Produtos (lista todos os produtos)
exports.getProdutos = (req, res) => {
    res.render('produtos', { produtos });
};

// Adicionar produto
exports.postAddProduto = (req, res) => {
    const { nome } = req.body;
    if (nome) {
        produtos.push({ id: Date.now(), nome });
    }
    res.redirect('/produtos');
};

// Deletar produto
exports.postDeleteProduto = (req, res) => {
    const id = parseInt(req.params.id);
    produtos = produtos.filter(p => p.id !== id);
    res.redirect('/produtos');
};

// Mostrar formulário de edição
exports.getEditProduto = (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if (!produto) {
        return res.redirect('/produtos');
    }
    res.render('edit', { produto });
};

// Atualizar produto
exports.postUpdateProduto = (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if (produto) {
        produto.nome = req.body.nome;
    }
    res.redirect('/produtos');
};
