Простой проект, демонстрирующий работу Nginx как reverse proxy для Node.js backend приложения.

## Как запустить проект

1. Клонируйте репозиторий:
```bash
git clone <url-репозитория>
cd effective-mobile

2.Запустите контейнеры через Docker Compose:
```bash
docker-compose up -d

3.Проверьте, что контейнеры запущены:
```bash
docker-compose ps

Если нужно изменить настройки, отредактируйте файл .env
BACKEND_PORT=8080                          # Порт backend сервера
MESSAGE=Hello from Effective Mobile!        # Текст ответа
NGINX_PORT=80                               # Внутренний порт nginx
NGINX_HOST_PORT=80                          # Внешний порт на хосте


## Архитектура проекта

Browser → Nginx → Backend
         
