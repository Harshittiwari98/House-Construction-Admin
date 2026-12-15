
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Payment
from .serializers import PaymentSerializer


class AdminOnlyDeletePermission(IsAuthenticated):

    def has_object_permission(self, request, view, obj):

        if request.method == "DELETE":
            user = request.user

            return (
                user.is_superuser
                or getattr(user, "role", "").strip().lower() == "admin"
            )

        return True


class PaymentListCreateAPIView(generics.ListCreateAPIView):

    queryset = Payment.objects.select_related(
        "project",
        "customer"
    ).all().order_by("-payment_date")

    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]


class PaymentDetailAPIView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Payment.objects.select_related(
        "project",
        "customer"
    ).all()

    serializer_class = PaymentSerializer
    permission_classes = [AdminOnlyDeletePermission]
