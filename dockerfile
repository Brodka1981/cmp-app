FROM nginx:latest as webserver
# Setto la workdir di node
WORKDIR /usr/local/app

#Copio i file dell'applicazione
COPY /dist/apps /usr/share/nginx/html
COPY /conf/nginx.conf /etc/nginx/nginx.conf

EXPOSE 4200
EXPOSE 4201
EXPOSE 4202
EXPOSE 4203
EXPOSE 4204
EXPOSE 4205
EXPOSE 4206
EXPOSE 4207
EXPOSE 4208
EXPOSE 4209
