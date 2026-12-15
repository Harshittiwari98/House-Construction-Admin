
from django.db import models
from django.conf import settings


class Report(models.Model):

    REPORT_TYPES = [
        ("project", "Project Report"),
        ("financial", "Financial Report"),
        ("worker", "Worker Report"),
        ("material", "Material Report"),
        ("payment", "Payment Report"),
    ]

    EXPORT_FORMATS = [
        ("pdf", "PDF"),
        ("excel", "Excel"),
        ("csv", "CSV"),
    ]

    report_name = models.CharField(max_length=200)

    report_type = models.CharField(
        max_length=20,
        choices=REPORT_TYPES
    )

    export_format = models.CharField(
        max_length=10,
        choices=EXPORT_FORMATS
    )

    generated_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="generated_reports"
    )

    file = models.FileField(
        upload_to="reports/"
    )

    generated_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        ordering = ["-generated_at"]

    def __str__(self):
        return self.report_name
