# programs/models.py
from django.db import models


class Faculty(models.Model):
    name = models.CharField(max_length=200)
    dean = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return self.name


class Program(models.Model):
    faculty = models.ForeignKey(Faculty, on_delete=models.CASCADE, related_name='programs')
    name = models.CharField(max_length=300)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    def __str__(self):
        return self.name