

from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    class Role(models.TextChoices):
        ADMIN = "admin", "Admin"
        MANAGER = "manager", "Manager"
        EMPLOYEE = "employee", "Employee"

    name = models.CharField(
        max_length=150,
        blank=True
    )

    email = models.EmailField(
        unique=True,
        help_text="User's unique email address"
    )

    phone_number = models.CharField(
        max_length=15,
        blank=True,
        null=True
    )
    
    
    permanent_address = models.TextField(blank=True)

    city = models.CharField(
        max_length=100,
        blank=True
    )

    state = models.CharField(
        max_length=100,
        blank=True
    )

    pin_code = models.CharField(
        max_length=10,
        blank=True
    )


    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.EMPLOYEE
    )
    
    role_fk = models.ForeignKey(
    'roles.Role',
    on_delete=models.PROTECT,
    related_name='users',
    null=True,
    blank=True
)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.email
