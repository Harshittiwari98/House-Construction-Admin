
from django.db import models
from django.conf import settings
from apps.projects.models import Project


class Site(models.Model):

    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        INACTIVE = "inactive", "Inactive"

    site_name = models.CharField(max_length=200)

    project = models.ForeignKey(
        Project,
        on_delete=models.PROTECT,
        related_name="sites"
    )

    site_address = models.TextField()
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    pin_code = models.CharField(max_length=10)

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.ACTIVE
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.site_name


class UserSite(models.Model):

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="site_assignments"
    )

    site = models.ForeignKey(
        Site,
        on_delete=models.CASCADE,
        related_name="user_assignments"
    )

    assigned_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "site"],
                name="unique_user_site_assignment"
            )
        ]

    def __str__(self):
        return f"{self.user} - {self.site}"
