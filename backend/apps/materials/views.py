
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Material
from .serializers import MaterialSerializer


class AdminOnlyDeletePermission(IsAuthenticated):

    def has_object_permission(self, request, view, obj):

        if request.method == "DELETE":
            user = request.user

            return (
                user.is_superuser
                or getattr(user, "role", "").strip().lower() == "admin"
            )

        return True


class MaterialListCreateAPIView(generics.ListCreateAPIView):

    queryset = Material.objects.all().select_related("vendor").order_by("-id")
    serializer_class = MaterialSerializer
    permission_classes = [IsAuthenticated]


class MaterialDetailAPIView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Material.objects.all().select_related("vendor")
    serializer_class = MaterialSerializer
    permission_classes = [AdminOnlyDeletePermission]
