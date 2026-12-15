
from django.db import models
from apps.vendors.models import Vendor


class Material(models.Model):

    class Category(models.TextChoices):
        CEMENT = "cement", "Cement"
        STEEL = "steel", "Steel"
        SAND = "sand", "Sand"
        BRICKS = "bricks", "Bricks"
        ELECTRICAL = "electrical", "Electrical"
        PLUMBING = "plumbing", "Plumbing"
        OTHER = "other", "Other"

    class Unit(models.TextChoices):
        KG = "kg", "Kilogram"
        TON = "ton", "Ton"
        BAG = "bag", "Bag"
        PIECE = "piece", "Piece"
        CUBIC_FEET = "cubic-feet", "Cubic Feet"
        LITER = "liter", "Liter"

    class Status(models.TextChoices):
        AVAILABLE = "available", "Available"
        LOW_STOCK = "low-stock", "Low Stock"
        OUT_OF_STOCK = "out-of-stock", "Out of Stock"

    material_name = models.CharField(max_length=150)

    category = models.CharField(
        max_length=20,
        choices=Category.choices
    )

    quantity = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    unit = models.CharField(
        max_length=20,
        choices=Unit.choices
    )

    unit_price = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    vendor = models.ForeignKey(
        Vendor,
        on_delete=models.PROTECT,
        related_name="materials"
    )

    purchase_date = models.DateField()

    description = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.AVAILABLE
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.material_name
