const fs = require('fs');
const path = require('path');

// TODO: Definir o caminho do arquivo
const arquivoUsuarios = (path.join(__dirname, 'usuarios.json'));

// TODO: Função para criar arquivo inicial
function criarArquivoInicial() {
    const usuariosIniciais = [
    { id: 1, nome: 'Maria Andrade', email: 'maria.andrade@email.com', idade: 48 },
    { id: 2, nome: 'Ryan Luca', email: 'ryan.luca@email.com', idade: 17 },
    { id: 3, nome: 'Mariana Oliveira', email: 'mariana.oliveira@email.com', idade: 32 }
    ];

    if (!fs.existsSync(arquivoUsuarios)) {
        fs.writeFileSync(arquivoUsuarios, JSON.stringify([], null, 2));
        console.log('Arquivo usuarios.json criado!');
    }
}

// Função para ler usuários 

function lerUsuarios() {
    try {
        const dados = fs.readFileSync(arquivoUsuarios, 'utf8');
        return JSON.parse(dados);
    } catch (error) {
        console.error('Error ao ler usuários:', error.message);
        return [];
    }
}

// Função para adicionar um novo usuário
function adicionarUsuario(nome, email, idade) {
    const usuarios = lerUsuarios();

    const novoUsuario = {
        id: usuarios.lenght + 1,
        nome,
        email,
        idade
    };

    usuarios.push(novoUsuario);

    fs.writeFileSync(arquivoUsuarios, JSON.stringify(usuarios, null,2));
    console.log(`Usuário ${nome} adicionado!`);
}

// Função para listar usuário
function listarUsuarios() {
    const usuarios = lerUsuarios();
    console.log('=== LISTA de USUÁRIOS ===');
    usuarios.forEach(usuario => {
        console.log(`ID: ${usuario.id} | Nome: ${usuario.nome} | Email: ${usuario.email} | Idade: ${usuario.idade}`);
    });
}


// Execução do programa
criarArquivoInicial();

adicionarUsuario('Ana', 'ana@email.com', 25);
adicionarUsuario('Carlos', 'carlos@email.com', 30);

listarUsuarios();