from django.contrib import admin

from .models import Category, Comment, Post

admin.site.site_header = "BiloBlog admin paneli"
admin.site.site_title = "BiloBlog admin"
admin.site.index_title = "Sayt boshqaruvi"


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name",)
    search_fields = ("name",)


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ("title", "author", "category", "created_at")
    list_filter = ("category", "created_at")
    search_fields = ("title", "content")


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ("post", "author", "created_at")
    search_fields = ("text",)
