# Stage 1 - Build
# Use a lightweight Node.js image as the base
FROM node:18.18.2-alpine as build

ARG APP_NAME
ARG CONFIGURATION
# Create the working directory
RUN mkdir -p /app

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json to the container
COPY package.json package-lock.json /app/

# Install dependencies for the host app (web-shell)
RUN npm install

# Reset nx workspace cache
RUN npx nx reset

# Copy the entire project to the container
COPY . /app/

# Build the app for CSR
# RUN npx nx build ${APP_NAME} --configuration=${CONFIGURATION}

# Prerender and Build the app for SSR (Browser and Server bundle)
#RUN npx nx prerender ${APP_NAME} --configuration=${CONFIGURATION}

# Build the app for SSR (Browser and Server bundle)
RUN npx nx server ${APP_NAME} --configuration=${CONFIGURATION}

# Stage 2 - Server
FROM nginx:1.22.0-alpine as server

ARG APP_NAME

# Remove the default Nginx configuration
RUN rm -rf /usr/share/nginx/html/*

# Copy the build files from the app to the Nginx server directory
COPY --from=build /app/dist/apps/${APP_NAME}/browser /usr/share/nginx/html

# Copy the Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Stage 3 - SSR Server
FROM node:18.18.2-alpine as ssr-server
COPY --from=build /app/dist /app/dist/
COPY ./package.json /app/package.json

WORKDIR /app

EXPOSE 4000
# Serve SSR Build
CMD npm run serve:ssr
