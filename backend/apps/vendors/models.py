from django.db import models


class Vendor(models.Model):

    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        INACTIVE = "inactive", "Inactive"

    vendor_name = models.CharField(max_length=150)

    contact_person = models.CharField(max_length=150)

    email = models.EmailField(
        blank=True,
        null=True
    )

    mobile_number = models.CharField(
        max_length=15,
        blank=True,
        null=True
    )

    alternate_mobile = models.CharField(
        max_length=15,
        blank=True,
        null=True
    )

    category = models.CharField(max_length=100)

    address = models.TextField(blank=True)

    city = models.CharField(max_length=100, blank=True)

    state = models.CharField(max_length=100, blank=True)

    pin_code = models.CharField(max_length=10, blank=True)

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.ACTIVE
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.vendor_name