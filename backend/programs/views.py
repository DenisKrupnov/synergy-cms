# programs/views.py
from rest_framework import viewsets, permissions
from .models import Faculty, Program
from .serializers import FacultySerializer, ProgramSerializer
from core.permissions import IsEditor


class FacultyViewSet(viewsets.ModelViewSet):
    queryset = Faculty.objects.all()
    serializer_class = FacultySerializer
    permission_classes = [permissions.IsAuthenticated]


class ProgramViewSet(viewsets.ModelViewSet):
    queryset = Program.objects.all()
    serializer_class = ProgramSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsEditor()]
        return [permissions.IsAuthenticated()]