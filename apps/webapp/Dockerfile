FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY config.js.template /etc/nginx/templates/config.js.template
COPY --chmod=755 validate-config.sh /docker-entrypoint.d/15-validate-config.sh
ENV NGINX_ENVSUBST_OUTPUT_DIR=/usr/share/nginx/html
