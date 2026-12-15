
from django.urls import path

from .views import (
    GenerateReportView,
    ReportHistoryView,
    ReportDownloadView,
)

urlpatterns = [
    path(
        "generate/",
        GenerateReportView.as_view(),
        name="generate-report",
    ),
    path(
        "",
        ReportHistoryView.as_view(),
        name="report-history",
    ),
    path(
        "<int:pk>/download/",
        ReportDownloadView.as_view(),
        name="report-download",
    ),
]
