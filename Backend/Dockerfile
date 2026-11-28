
FROM node

WORKDIR /app

COPY . .
ENV PORT=3000

RUN npm install

ENTRYPOINT ["node" , "server.js"] 
