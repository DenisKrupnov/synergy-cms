# news/views.py
from rest_framework import viewsets, permissions
from .models import News
from .serializers import NewsSerializer
from core.permissions import IsEditor


class NewsViewSet(viewsets.ModelViewSet):
    queryset = News.objects.all()
    serializer_class = NewsSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsEditor()]
        return [permissions.IsAuthenticated()]