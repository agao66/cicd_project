FROM node:latest

WORKDIR /api

COPY . .

RUN npm install && npm install express

EXPOSE 3000

ENTRYPOINT ["node","app.js"]