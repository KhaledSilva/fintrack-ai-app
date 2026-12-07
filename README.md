# FinTrack

Aplicação web de controle financeiro pessoal para registrar receitas, despesas e investimentos, acompanhar indicadores mensais e receber sugestões de economia geradas por IA.

## Sobre o projeto

O FinTrack reúne em um painel os principais dados das movimentações financeiras de uma pessoa. A proposta é facilitar o acompanhamento do saldo e da composição das entradas e saídas, mantendo também um histórico de transações por usuário.

Os dados são persistidos em PostgreSQL. O painel e o histórico exigem uma sessão autenticada, e as consultas de transações são filtradas pelo usuário conectado. A aplicação também pode enviar os totais do período e a distribuição das despesas por categoria à API do Gemini para gerar uma análise em português.

## Principais funcionalidades

- **Autenticação de usuários:** cadastro, login e gerenciamento de sessões.
- **Dashboard financeiro:** visualização de saldo, receitas, despesas, investimentos e indicadores mensais por meio de gráficos.
- **Gerenciamento de transações:** cadastro e acompanhamento de receitas, despesas e investimentos, com categorias, métodos de pagamento e datas.
- **Histórico de transações:** consulta das movimentações financeiras realizadas pelo usuário.
- **Filtros por período:** seleção do mês para visualizar os dados financeiros correspondentes.
- **Insights com IA:** geração de análises financeiras e sugestões de economia utilizando a API do Gemini.

As transações podem ser organizadas em categorias como alimentação, moradia, transporte, saúde e entretenimento, além de métodos de pagamento como Pix, dinheiro, cartões e transferências.

## Tecnologias utilizadas

| Tecnologia ou biblioteca | Papel no projeto |
| --- | --- |
| [Next.js](https://nextjs.org/) 16 | Framework web, rotas do App Router, páginas renderizadas no servidor, Server Actions e endpoints HTTP. |
| [React](https://react.dev/) 19 | Componentes e interações da interface. |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática da aplicação. |
| [Tailwind CSS](https://tailwindcss.com/) 4 | Estilização utilitária, integrada ao Next.js por Turbopack. |
| [Prisma](https://www.prisma.io/) 5 | Modelo de dados, migrações e acesso tipado ao banco. |
| [PostgreSQL](https://www.postgresql.org/) | Armazenamento persistente de usuários, sessões e transações. |
| [Better Auth](https://www.better-auth.com/) | Cadastro, login e gerenciamento de sessões com e-mail e senha, integrado ao Prisma. |
| [`@google/genai`](https://ai.google.dev/gemini-api/docs) | Cliente usado pela rota de insights para solicitar conteúdo ao modelo Gemini `gemini-3.5-flash-lite`. |
| [React Hook Form](https://react-hook-form.com/) e [Zod](https://zod.dev/) | Gerenciamento e validação dos formulários de autenticação e transação. |
| [Recharts](https://recharts.org/) | Renderização do gráfico de rosca no dashboard. |
| [Radix UI](https://www.radix-ui.com/) | Primitivos acessíveis usados por componentes como diálogo, seleção e rótulos. |
| [Day.js](https://day.js.org/) | Formatação de datas e nomes de meses. |
| `lucide-react`, `clsx` e `tailwind-merge` | Ícones e composição/normalização de classes CSS em componentes. |

## Arquitetura e estrutura

O projeto utiliza a arquitetura App Router do Next.js, organizando páginas, componentes, ações de servidor e rotas de API dentro de `src/app`.

A estrutura também conta com diretórios separados para configurações, validações, consultas ao banco de dados e recursos compartilhados.

```text
.
├── prisma/          # Schema e migrações do banco de dados
├── public/          # Arquivos estáticos
├── src/
│   ├── app/         # Páginas, componentes, ações e rotas da aplicação
│   ├── assets/      # Imagens e ícones
│   ├── lib/         # Configurações e utilitários
│   └── styles/      # Estilos globais
├── next.config.ts   # Configurações do Next.js
├── package.json     # Dependências e scripts
└── tsconfig.json    # Configurações do TypeScript
```

O banco de dados utiliza PostgreSQL com Prisma ORM, armazenando usuários, sessões e transações financeiras. Cada transação está vinculada ao usuário responsável, garantindo a separação dos dados entre contas.

## Pré-requisitos

- Node.js **20.9.0 ou superior**.
- PostgreSQL disponível localmente ou por um serviço como [Neon](https://neon.tech).
- Chave da API do Gemini para habilitar os insights, disponível no [Google AI Studio](https://aistudio.google.com/apikey).

## Instalação e configuração

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/KhaledSilva/fintrack-ai-app.git
   cd fintrack-ai-app
   ```

2. Instale as dependências usando o lockfile:

   ```bash
   npm ci
   ```

3. Configure as variáveis de ambiente em um arquivo .env na raiz do projeto:
4. Gere o Prisma Client e aplique as migrações:

   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

5. Inicie a aplicação:

    ```bash
    npm run dev
    ```
6. Acesse `http://localhost:3000` e crie uma conta para começar a utilizar o FinTrack.


## Variáveis de ambiente

Configure as variáveis abaixo no `.env` local e no ambiente de execução. Os valores a seguir são exemplos fictícios; substitua-os pelos dados da sua infraestrutura.

| Variável | Obrigatória | Finalidade |
| --- | --- | --- |
| `DATABASE_URL` | Sim | URL de conexão PostgreSQL usada pelo Prisma. |
| `BETTER_AUTH_SECRET` | Sim | Segredo usado pelo Better Auth para configuração da autenticação e sessão. Use um valor aleatório e privado. |
| `NEXT_PUBLIC_APP_URL` | Sim | URL base da aplicação usada pelo Better Auth no servidor e no cliente. Em desenvolvimento, use `http://localhost:3000`. |
| `GEMINI_API_KEY` | Para insights | Chave privada usada pelo endpoint do Gemini. Não a exponha no navegador nem a envie ao repositório. |

Exemplo de `.env`:

```dotenv
DATABASE_URL="postgresql://fintrack_user:senha-ficticia@localhost:5432/fintrack?schema=public"
BETTER_AUTH_SECRET="substitua-por-um-segredo-aleatorio-longo"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
GEMINI_API_KEY="sua-chave-de-desenvolvimento"
```

O `.gitignore` ignora arquivos `.env*`. Não versione credenciais reais.

## Scripts disponíveis

Os comandos abaixo são os scripts declarados em `package.json`:

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor Next.js em modo de desenvolvimento. |
| `npm run build` | Executa `prisma generate` e depois `next build`. |
| `npm run start` | Inicia o servidor Next.js de produção. |
| `npm run lint` | Executa o ESLint. |


## Integração com IA

O FinTrack utiliza a API do Google Gemini para analisar as movimentações financeiras do usuário, gerando insights personalizados e sugestões práticas de economia com base nas receitas e despesas do período selecionado.

## Deploy

O projeto pode ser publicado em plataformas compatíveis com Next.js, como a [Vercel](https://vercel.com/).

Para realizar o deploy:

1. Configure as variáveis de ambiente de produção.
2. Configure uma instância PostgreSQL.
3. Aplique as migrações do banco:

   ```bash
   npx prisma migrate deploy
   ```

## Melhorias futuras

- Tornar o ano do dashboard dinâmico e alinhar o período consultado com o enviado aos insights.
- Implementar as ações de edição e exclusão que hoje aparecem visualmente no histórico.
- Adicionar testes para os cálculos de período, validação de formulários e fluxos de autenticação e transação.
- Melhorar a configuração e validação de variáveis obrigatórias, incluindo a URL de fallback do Better Auth.
- Adicionar capturas de tela e um GIF curto para demonstrar os principais fluxos.
