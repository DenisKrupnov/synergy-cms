from django.test import TestCase
from rest_framework.test import APIClient
from core.models import User


class PermissionsTest(TestCase):
    def setUp(self):
        self.viewer = User.objects.create_user(
            username='viewer',
            email='viewer@example.com',
            password='pass',
            role='viewer',
        )
        self.admin = User.objects.create_user(
            username='admin',
            email='admin@example.com',
            password='pass',
            role='admin',
        )
        self.client = APIClient()

    def test_viewer_cannot_create_page(self):
        self.client.force_authenticate(user=self.viewer)
        response = self.client.post('/api/pages/', {
            'slug': 'x',
            'title': 'X',
            'content': 'X',
        })
        self.assertEqual(response.status_code, 403)

    def test_admin_can_create_page(self):
        self.client.force_authenticate(user=self.admin)
        response = self.client.post('/api/pages/', {
            'slug': 'x',
            'title': 'X',
            'content': 'X',
        })
        self.assertEqual(response.status_code, 201)

    def test_unauthenticated_access_forbidden(self):
        response = self.client.get('/api/pages/')
        self.assertEqual(response.status_code, 401)