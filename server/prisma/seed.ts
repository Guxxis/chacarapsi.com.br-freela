import bcrypt from 'bcryptjs';
import process from 'process';

import prisma from '../src/prisma';

async function main() {
  const email = 'admin@chacarapsi.com.br';
  const password = 'admin';

  // Verifica se o usuário já existe
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (!existingUser) {
    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.user.create({
      data: {
        name: 'Administrador',
        email,
        password_hash: hashedPassword,
      },
    });
    console.log('✅ Usuário admin padrão criado com sucesso!');
    console.log(`Email: ${email}`);
    console.log(`Senha: ${password}`);
  } else {
    console.log('⚠️ O usuário admin já existe no banco de dados.');
  }
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
