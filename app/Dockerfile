# app/Dockerfile
FROM node:20-alpine

# set workdir
WORKDIR /usr/src/app

# copy package file dulu (biar cache build lebih efisien)
COPY package.json ./

# install dependencies
RUN npm install --only=production

# copy source code
COPY server.js ./

# expose port
EXPOSE 8080

# start command
CMD ["npm", "start"]
