require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash('123123', 10);
  await prisma.usuario.upsert({
    where: { login: 'dev' },
    update: { senha: hash },
    create: {
      nome: 'Desenvolvedor',
      login: 'dev',
      email: 'dev@sgi.com',
      senha: hash,
      perfil: 'Administrador',
      ativo: true,
    },
  });
  console.log('Usuário DEV criado/atualizado (login: dev, senha: 123123).');
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
