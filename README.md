# Synergy CMS

Система управления контентом для Университета «Синергия».
Full-stack: Django REST Framework (backend) + React + Tailwind CSS (frontend) + PostgreSQL.

## Возможности

- Управление страницами (CRUD, WYSIWYG-редактор)
- Управление новостями с отложенной публикацией
- Управление образовательными программами
- Загрузка и управление медиафайлами
- Разграничение прав доступа по ролям (admin, editor, manager, viewer)
- Версионирование страниц с откатом
- Поиск по контенту

## Стек

- Backend: Python 3.11+, Django 5.0, Django REST Framework, PostgreSQL 16
- Frontend: React 18, Vite, Tailwind CSS, React Router
- Аутентификация: JWT (djangorestframework-simplejwt), RBAC
- Контейнеризация: Docker, docker-compose

## Установка (локально)

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r ../requirements.txt

# Настройка БД (PostgreSQL должна быть запущена)
createdb synergy_cms

python manage.py migrate
python manage.py createsuperuser
python manage.py runserver