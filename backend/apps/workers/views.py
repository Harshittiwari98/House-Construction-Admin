
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Worker
from .serializers import WorkerSerializer


class AdminOnlyDeletePermission(IsAuthenticated):

    def has_object_permission(self, request, view, obj):

        if request.method == "DELETE":
            user = request.user

            return (
                user.is_superuser
                or getattr(user, "role", "").strip().lower() == "admin"
            )

        return True


class WorkerListCreateAPIView(generics.ListCreateAPIView):

    queryset = Worker.objects.all().select_related("site").order_by("-id")
    serializer_class = WorkerSerializer
    permission_classes = [IsAuthenticated]


class WorkerDetailAPIView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Worker.objects.all().select_related("site")
    serializer_class = WorkerSerializer
    permission_classes = [AdminOnlyDeletePermission]
