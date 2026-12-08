from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from apps.accounts.models import User, UserRole


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = (
        "username",
        "email",
        "first_name",
        "last_name",
        "role",
        "is_active",
        "is_staff",
    )
    list_filter = ("role", "is_active", "is_staff", "is_superuser")
    search_fields = ("username", "email", "first_name", "last_name", "phone")
    ordering = ("username",)
    fieldsets = UserAdmin.fieldsets + (
        ("Restaurant", {"fields": ("role", "phone", "created_at")}),
    )
    readonly_fields = ("created_at",)
    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Restaurant", {"fields": ("email", "first_name", "last_name", "role", "phone")}),
    )


    def has_delete_permission(self, request, obj=None):
        if obj is not None and obj.role == UserRole.ADMIN and not request.user.is_superuser:
            return False
        return super().has_delete_permission(request, obj)

    def has_change_permission(self, request, obj=None):
        if obj is not None and obj.role == UserRole.ADMIN and not request.user.is_superuser:
            return False
        return super().has_change_permission(request, obj)

    def get_readonly_fields(self, request, obj=None):
        fields = super().get_readonly_fields(request, obj)
        if not request.user.is_superuser:
            return (*fields, "is_superuser", "groups", "user_permissions")
        return fields
