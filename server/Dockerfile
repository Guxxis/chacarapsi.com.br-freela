FROM node:22-alpine

WORKDIR /app

# Instala dependências
COPY package*.json ./
RUN npm install

# Copia o código
COPY . .

# Gera o client do Prisma e compila o TypeScript
RUN npx prisma generate
RUN npx tsc

# Expõe a porta
EXPOSE 3000

# Comando para rodar a aplicação compilada
CMD ["node", "dist/index.js"]
