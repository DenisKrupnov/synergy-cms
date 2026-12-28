# media_app/models.py
from django.db import models


class Media(models.Model):
    filename = models.CharField(max_length=300)
    file = models.FileField(upload_to='uploads/')
    mime_type = models.CharField(max_length=100, blank=True)
    size = models.IntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.filename