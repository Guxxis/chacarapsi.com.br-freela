FROM node:22-alpine

WORKDIR /app

# Copia e instala apenas as dependências de produção
COPY package*.json ./
RUN npm ci --omit=dev

# Copia o resto do código da API
COPY . .

# Expõe a porta que a aplicação roda
EXPOSE 3000

# Comando para rodar a aplicação
CMD ["node", "index.js"]
