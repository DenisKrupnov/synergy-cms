from rest_framework import serializers
from .models import Page, PageVersion


class PageVersionSerializer(serializers.ModelSerializer):
    author_email = serializers.EmailField(source='author.email', read_only=True)

    class Meta:
        model = PageVersion
        fields = ['id', 'title', 'content', 'created_at', 'author_email']


class PageSerializer(serializers.ModelSerializer):
    author_email = serializers.EmailField(source='author.email', read_only=True)
    versions = PageVersionSerializer(many=True, read_only=True)

    class Meta:
        model = Page
        fields = [
            'id', 'slug', 'title', 'content', 'template', 'status',
            'author_email', 'created_at', 'updated_at', 'versions',
        ]
        read_only_fields = ['author', 'created_at', 'updated_at']