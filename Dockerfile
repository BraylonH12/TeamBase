FROM node:24-bookworm-slim

WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --chown=node:node server ./server
COPY --chown=node:node frontend ./frontend
COPY --chown=node:node db ./db

USER node
EXPOSE 3000
CMD ["node", "server/server.js"]
