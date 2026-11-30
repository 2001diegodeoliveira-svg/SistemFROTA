const express = require('express');
const router = express.Router();
const prisma = require('../prisma');
const bcrypt = require('bcryptjs');

router.post('/login', async (req, res, next) => {
  try {
    const { login, senha } = req.body;
    if (!login || !senha) return res.status(400).json({ error: 'Login e senha são obrigatórios' });

    const user = await prisma.usuario.findUnique({ where: { login: login.toLowerCase() } });
    if (!user || !user.ativo) return res.status(401).json({ error: 'Credenciais inválidas' });

    const ok = await bcrypt.compare(senha, user.senha);
    if (!ok) return res.status(401).json({ error: 'Credenciais inválidas' });

    res.json({
      id: user.id,
      nome: user.nome,
      login: user.login,
      perfil: user.perfil,
      permissoes: JSON.parse(user.permissoes || '[]'),
    });
  } catch (e) { next(e); }
});

module.exports = router;
