from django.test import TestCase
from rest_framework.test import APIClient
from core.models import User
from pages.models import Page


class PageAPITest(TestCase):
    def setUp(self):
        self.editor = User.objects.create_user(
            username='editor',
            email='editor@example.com',
            password='pass123',
            role='editor',
        )
        self.manager = User.objects.create_user(
            username='manager',
            email='manager@example.com',
            password='pass123',
            role='manager',
        )
        self.client = APIClient()

    def test_create_page_as_editor(self):
        self.client.force_authenticate(user=self.editor)
        response = self.client.post('/api/pages/', {
            'slug': 'test-page',
            'title': 'Test',
            'content': 'Content',
        })
        self.assertEqual(response.status_code, 201)
        self.assertEqual(Page.objects.count(), 1)

    def test_create_page_as_manager_forbidden(self):
        self.client.force_authenticate(user=self.manager)
        response = self.client.post('/api/pages/', {
            'slug': 'test-page',
            'title': 'Test',
            'content': 'Content',
        })
        self.assertEqual(response.status_code, 403)

    def test_rollback(self):
        page = Page.objects.create(
            slug='p1',
            title='V1',
            content='C1',
            author=self.editor,
        )
        self.client.force_authenticate(user=self.editor)
        self.client.put('/api/pages/p1/', {
            'slug': 'p1',
            'title': 'V2',
            'content': 'C2',
            'status': 'draft',
        })
        versions = page.versions.all()
        self.assertEqual(versions.count(), 1)
        self.client.post(
            '/api/pages/p1/rollback/',
            {'version_id': versions.first().id},
        )
        page.refresh_from_db()
        self.assertEqual(page.title, 'V1')
