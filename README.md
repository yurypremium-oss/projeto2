# App Personal Trainer

Um aplicativo web para personal trainers gerenciarem seus alunos, criar treinos e se comunicar.

## Funcionalidades

- **Login**: Professores e alunos fazem login com email e senha.
- **Cadastro de Alunos**: Professores cadastram alunos com nome, email e senha.
- **Criação de Treinos**: Professores criam treinos para alunos, incluindo exercícios com vídeos do YouTube.
- **Visualização de Treinos**: Alunos visualizam seus treinos.
- **Mensagens**: Alunos enviam dúvidas para professores e vice-versa.

## Tecnologias

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- NextAuth.js para autenticação
- Prisma com SQLite para banco de dados
- bcryptjs para hash de senhas

## Instalação e Execução

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Configure o banco de dados:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

3. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Primeiro Uso

1. Acesse `/register` para registrar um professor.
2. Faça login em `/login`.
3. No dashboard, cadastre alunos e crie treinos.
4. Alunos podem fazer login e ver treinos/mensagens.

## Estrutura do Banco

- **User**: Professores e alunos.
- **Student**: Alunos com referência ao professor.
- **Workout**: Treinos para alunos.
- **Exercise**: Exercícios em treinos, com URL do YouTube.
- **Message**: Mensagens entre usuários.

## Desenvolvimento

- Use `npm run build` para build de produção.
- Use `npm run lint` para linting.
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
