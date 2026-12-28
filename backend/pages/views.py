from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Page, PageVersion
from .serializers import PageSerializer, PageVersionSerializer
from core.permissions import IsEditor, IsContentManager


class PageViewSet(viewsets.ModelViewSet):
    queryset = Page.objects.all()
    serializer_class = PageSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = 'slug'

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsEditor()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    def perform_update(self, serializer):
        page = self.get_object()
        PageVersion.objects.create(
            page=page, content=page.content, title=page.title, author=self.request.user
        )
        serializer.save()

    @action(detail=True, methods=['get'])
    def versions(self, request, slug=None):
        page = self.get_object()
        versions = page.versions.all()
        serializer = PageVersionSerializer(versions, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def rollback(self, request, slug=None):
        page = self.get_object()
        version_id = request.data.get('version_id')
        version = PageVersion.objects.get(id=version_id, page=page)
        page.content = version.content
        page.title = version.title
        page.save()
        return Response({'status': 'rolled back'})