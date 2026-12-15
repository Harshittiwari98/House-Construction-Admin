from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Vendor
from .serializers import VendorSerializer


class AdminOnlyDeletePermission(IsAuthenticated):

    def has_object_permission(self, request, view, obj):

        if request.method == "DELETE":
            user = request.user

            return (
                user.is_superuser
                or getattr(user, "role", "").strip().lower() == "admin"
            )

        return True


class VendorListCreateAPIView(generics.ListCreateAPIView):

    queryset = Vendor.objects.all().order_by("-id")
    serializer_class = VendorSerializer
    permission_classes = [IsAuthenticated]


class VendorDetailAPIView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Vendor.objects.all()
    serializer_class = VendorSerializer
    permission_classes = [AdminOnlyDeletePermission]