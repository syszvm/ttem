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

## Архитектура проекта

Browser → Nginx → Backend
         