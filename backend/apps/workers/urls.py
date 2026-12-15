from django.urls import path

from .views import (
    WorkerListCreateAPIView,
    WorkerDetailAPIView,
)


urlpatterns = [
    path(
        '',
        WorkerListCreateAPIView.as_view(),
        name='worker-list-create'
    ),

    path(
        '<int:pk>/',
        WorkerDetailAPIView.as_view(),
        name='worker-detail'
    ),
]