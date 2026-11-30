const express = require('express');
const router = express.Router();
const prisma = require('../prisma');
const bcrypt = require('bcryptjs');

router.get('/', async (req, res, next) => {
  try {
    const usuarios = await prisma.usuario.findMany({ orderBy: { createdAt: 'desc' } });
    // não retornar senha
    const safe = usuarios.map(u => ({ ...u, senha: undefined }));
    res.json(safe);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const u = await prisma.usuario.findUnique({ where: { id: req.params.id } });
    if (!u) return res.status(404).json({ error: 'Usuário não encontrado' });
    const safe = { ...u, senha: undefined };
    res.json(safe);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const { nome, login, email, senha, telefone, perfil, ativo, permissoes } = req.body;
    if (!senha || senha.length < 4) return res.status(400).json({ error: 'Senha deve ter ao menos 4 caracteres' });
    if (!login) return res.status(400).json({ error: 'Login é obrigatório' });
    const hash = await bcrypt.hash(senha, 10);
    const created = await prisma.usuario.create({
      data: {
        nome,
        login: login.toLowerCase(),
        email: email.toLowerCase(),
        senha: hash,
        telefone: telefone || null,
        perfil: perfil || 'Gestor',
        permissoes: permissoes ? JSON.stringify(permissoes) : '[]',
        ativo: ativo !== undefined ? ativo : true,
      },
    });
    const safe = { ...created, senha: undefined };
    res.status(201).json(safe);
  } catch (e) { next(e); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { nome, login, email, senha, telefone, perfil, ativo, permissoes } = req.body;
    const data = {
      ...(nome !== undefined && { nome }),
      ...(login !== undefined && { login: login.toLowerCase() }),
      ...(email !== undefined && { email: email.toLowerCase() }),
      ...(telefone !== undefined && { telefone }),
      ...(perfil !== undefined && { perfil }),
      ...(ativo !== undefined && { ativo }),
      ...(permissoes !== undefined && { permissoes: JSON.stringify(permissoes) }),
    };
    if (senha) {
      if (senha.length < 4) return res.status(400).json({ error: 'Senha deve ter ao menos 4 caracteres' });
      data.senha = await bcrypt.hash(senha, 10);
    }
    const updated = await prisma.usuario.update({
      where: { id: req.params.id },
      data,
    });
    const safe = { ...updated, senha: undefined };
    res.json(safe);
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.usuario.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (e) { next(e); }
});

module.exports = router;
