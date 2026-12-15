
from django.urls import path
from .views import (
    SiteListCreateAPIView,
    SiteDetailAPIView,
    UserSiteListCreateAPIView,
    UserSiteDetailAPIView,
)

urlpatterns = [
    path("", SiteListCreateAPIView.as_view(), name="site-list-create"),
    path("<int:pk>/", SiteDetailAPIView.as_view(), name="site-detail"),

    path(
        "assignments/",
        UserSiteListCreateAPIView.as_view(),
        name="user-site-list-create"
    ),
    path(
        "assignments/<int:pk>/",
        UserSiteDetailAPIView.as_view(),
        name="user-site-detail"
    ),
]
