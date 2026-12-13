FROM node:20-slim

WORKDIR /task

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

CMD ["node", "evaluate.mjs"]
