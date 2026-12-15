
from rest_framework import generics
from rest_framework.permissions import BasePermission, SAFE_METHODS

from .models import Permission, RolePermission
from .serializers import (
    PermissionSerializer,
    RolePermissionSerializer
)


class IsAdminOrReadOnly(BasePermission):
    """
    Authenticated users can view data.
    Only Admin can create, update, or delete data.
    """

    def has_permission(self, request, view):

        if not request.user or not request.user.is_authenticated:
            return False

        # Allow GET, HEAD and OPTIONS requests
        if request.method in SAFE_METHODS:
            return True

        # Only Admin can perform write operations
        return (
            request.user.is_superuser
            or getattr(request.user, "role", "").strip().lower() == "admin"
        )


class PermissionListCreateAPIView(generics.ListCreateAPIView):
    queryset = Permission.objects.all().order_by('-id')
    serializer_class = PermissionSerializer
    permission_classes = [IsAdminOrReadOnly]


class PermissionDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Permission.objects.all()
    serializer_class = PermissionSerializer
    permission_classes = [IsAdminOrReadOnly]


class RolePermissionListCreateAPIView(generics.ListCreateAPIView):
    queryset = RolePermission.objects.select_related(
        'role', 'permission'
    ).all().order_by('-id')
    serializer_class = RolePermissionSerializer
    permission_classes = [IsAdminOrReadOnly]


class RolePermissionDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = RolePermission.objects.select_related(
        'role', 'permission'
    )
    serializer_class = RolePermissionSerializer
    permission_classes = [IsAdminOrReadOnly]
