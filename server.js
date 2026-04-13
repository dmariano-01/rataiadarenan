const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// conexão com MySQL (XAMPP)
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // padrão do XAMPP é vazio
  database: 'gang_fivem'
});

db.connect(err => {
  if (err) {
    console.error('Erro ao conectar:', err);
  } else {
    console.log('Conectado ao MySQL 🔥');
  }
});

// rota pra salvar
app.post('/salvar', (req, res) => {
  const data = req.body;

  const sql = `
    INSERT INTO fichas 
    (nick, idade, tempo_pvp, gang_antes, gang_historico, nivel_pvp, horas_dia, horario, motivo, pontos, microfone, extra)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.nick,
    data.idade,
    data.tempo_pvp,
    data.gang_antes,
    data.gang_historico,
    data.nivel_pvp,
    data.horas_dia,
    JSON.stringify(data.horario),
    data.motivo,
    JSON.stringify(data.pontos),
    data.microfone,
    data.extra
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error(err);
      return res.json({ status: 'erro', msg: 'Erro ao salvar' });
    }

    res.json({ status: 'sucesso' });
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('Servidor rodando 🚀');
});
