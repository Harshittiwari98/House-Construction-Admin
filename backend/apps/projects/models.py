
from django.db import models
from apps.customers.models import Customer


class Project(models.Model):

    class Status(models.TextChoices):
        PLANNING = "planning", "Planning"
        ONGOING = "ongoing", "Ongoing"
        COMPLETED = "completed", "Completed"
        ON_HOLD = "on-hold", "On Hold"

    project_name = models.CharField(max_length=200)

    customer = models.ForeignKey(
        Customer,
        on_delete=models.PROTECT,
        related_name="projects"
    )

    project_location = models.CharField(max_length=255)

    project_budget = models.DecimalField(
        max_digits=15,
        decimal_places=2
    )

    start_date = models.DateField()

    expected_completion_date = models.DateField()

    project_description = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PLANNING
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.project_name
