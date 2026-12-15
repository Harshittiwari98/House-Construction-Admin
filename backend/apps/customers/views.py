
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Customer
from .serializers import CustomerSerializer


class AdminOnlyDeletePermission(IsAuthenticated):

    def has_object_permission(self, request, view, obj):

        if request.method == "DELETE":
            user = request.user

            return (
                user.is_superuser
                or getattr(user, "role", "").strip().lower() == "admin"
            )

        return True


class CustomerListCreateAPIView(generics.ListCreateAPIView):

    queryset = Customer.objects.all().order_by("-id")
    serializer_class = CustomerSerializer
    permission_classes = [IsAuthenticated]


class CustomerDetailAPIView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer
    permission_classes = [AdminOnlyDeletePermission]
