
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        'id',
        'username',
        'name',
        'email',
        'role',
        'is_active',
        'created_at',
    )

    list_filter = (
        'role',
        'is_active',
        'is_staff',
    )

    search_fields = (
        'username',
        'name',
        'email',
    )

    fieldsets = UserAdmin.fieldsets + (
        ('Additional Information', {
            'fields': (
                'name',
                'phone_number',
                'role',
            )
        }),
    )

    readonly_fields = (
        'created_at',
        'updated_at',
    )
