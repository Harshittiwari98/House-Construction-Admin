from django.urls import path

from .views import (
    PermissionListCreateAPIView,
    PermissionDetailAPIView,
    RolePermissionListCreateAPIView,
    RolePermissionDetailAPIView
)

urlpatterns = [
    # Permission APIs
    path('', PermissionListCreateAPIView.as_view(), name='permission-list-create'),
    path('<int:pk>/', PermissionDetailAPIView.as_view(), name='permission-detail'),

    # Role-Permission APIs
    path('assignments/', RolePermissionListCreateAPIView.as_view(), name='role-permission-list-create'),
    path('assignments/<int:pk>/', RolePermissionDetailAPIView.as_view(), name='role-permission-detail'),
]