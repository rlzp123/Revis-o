const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3004;

// TODO: Configurar storage do multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = ('./uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = (Date.now() + '-' + file.originalname);
        cb(null, uniqueName);
    }
});

// Configurar multer
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    }
});

app.use(express.json());
app.use(express.static('publica'));

// Rota para upload único
app.post('/upload', upload.single('arquivo'), (req, res) => {
    try{
        if (!req.file) {
            return res.status(400).json({ erro: 'Nenhum arquivo enviado'});
        }

        // Retorne informações do arquivo
        res.json({
            mensagem: 'Upload realizado com sucesso !!',
            arquivo: req.file
        });
    } catch (error) {
        res.status(500).json({ erro: error.message});
    }
});

app.get('/arquivos', (req, res) => {
    try {
        const arquivos = fs.readdirSync('./uploads');
        req.json({ arquivos });
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao listar arquivos' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor de upload rodando em https://localhost:${PORT}`);
});