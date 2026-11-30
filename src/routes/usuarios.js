const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

router.get('/', async (req, res, next) => {
  try {
    const usuarios = await prisma.usuario.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(usuarios);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const u = await prisma.usuario.findUnique({ where: { id: req.params.id } });
    if (!u) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json(u);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const { nome, email, telefone, perfil, ativo } = req.body;
    const created = await prisma.usuario.create({
      data: {
        nome,
        email: email.toLowerCase(),
        telefone: telefone || null,
        perfil: perfil || 'Gestor',
        ativo: ativo !== undefined ? ativo : true,
      },
    });
    res.status(201).json(created);
  } catch (e) { next(e); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { nome, email, telefone, perfil, ativo } = req.body;
    const updated = await prisma.usuario.update({
      where: { id: req.params.id },
      data: {
        ...(nome !== undefined && { nome }),
        ...(email !== undefined && { email: email.toLowerCase() }),
        ...(telefone !== undefined && { telefone }),
        ...(perfil !== undefined && { perfil }),
        ...(ativo !== undefined && { ativo }),
      },
    });
    res.json(updated);
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.usuario.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (e) { next(e); }
});

module.exports = router;
