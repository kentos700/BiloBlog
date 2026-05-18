from rest_framework import serializers

from .models import Category, Comment, Post


class CategorySerializer(serializers.ModelSerializer):
    posts_count = serializers.IntegerField(source="posts.count", read_only=True)

    class Meta:
        model = Category
        fields = ["id", "name", "posts_count"]


class CommentSerializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField(read_only=True)
    author_id = serializers.IntegerField(source="author.id", read_only=True)

    class Meta:
        model = Comment
        fields = ["id", "post", "author", "author_id", "text", "created_at"]
        read_only_fields = ["author", "author_id", "created_at"]


class PostSerializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField(read_only=True)
    author_id = serializers.IntegerField(source="author.id", read_only=True)
    category_name = serializers.CharField(source="category.name", read_only=True)
    comments_count = serializers.IntegerField(source="comments.count", read_only=True)

    class Meta:
        model = Post
        fields = [
            "id",
            "title",
            "content",
            "image",
            "author",
            "author_id",
            "category",
            "category_name",
            "comments_count",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["author", "author_id", "created_at", "updated_at"]
