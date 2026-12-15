
from django.db import models
from apps.sites.models import Site


class Worker(models.Model):

    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        INACTIVE = "inactive", "Inactive"

    worker_name = models.CharField(max_length=150)

    mobile_number = models.CharField(max_length=15)

    email = models.EmailField(
        blank=True,
        null=True
    )

    designation = models.CharField(max_length=100)

    site = models.ForeignKey(
        Site,
        on_delete=models.PROTECT,
        related_name="workers"
    )

    monthly_salary = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    joining_date = models.DateField()

    address = models.TextField(blank=True)

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.ACTIVE
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.worker_name
