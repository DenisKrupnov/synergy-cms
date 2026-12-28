# media_app/views.py
from rest_framework import viewsets, permissions
from .models import Media
from .serializers import MediaSerializer
from core.permissions import IsContentManager


class MediaViewSet(viewsets.ModelViewSet):
    queryset = Media.objects.all()
    serializer_class = MediaSerializer

    def get_permissions(self):
        if self.action in ['create', 'destroy']:
            return [IsContentManager()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        file = self.request.FILES.get('file')
        serializer.save(
            filename=file.name if file else '',
            mime_type=file.content_type if file else '',
            size=file.size if file else 0,
        )