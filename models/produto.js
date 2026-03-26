
// Esse arquivo define a estrutura de um Produto.
// É bom pra manter o código organizado e ajudar em futuras integrações com banco de dados. mas por enquanto nao precisa dele, ta aqui pra bonito.

class Produto {
    constructor(id, nome) {
        this.id = id;   // identificador único do produto
        this.nome = nome; // nome do produto
    }
}

// Exporta a classe para ser usada em outros arquivos (ex: controller)
module.exports = Produto;


//SERVE PRA NADA MAS VAI FICAR