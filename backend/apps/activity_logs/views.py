
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from drf_spectacular.utils import extend_schema

from .models import ActivityLog
from .serializers import ActivityLogSerializer


class ActivityLogListView(APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        responses={200: ActivityLogSerializer(many=True)}
    )
    def get(self, request):
        activities = ActivityLog.objects.select_related(
            "user"
        ).all()

        serializer = ActivityLogSerializer(
            activities,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )
