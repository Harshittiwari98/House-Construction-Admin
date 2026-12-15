from rest_framework import serializers
from .models import ActivityLog


class ActivityLogSerializer(serializers.ModelSerializer):

    user = serializers.CharField(
        source="user.username",
        read_only=True,
        allow_null=True,
    )

    class Meta:
        model = ActivityLog
        fields = [
            "id",
            "user",
            "action",
            "module",
            "description",
            "ip_address",
            "status",
            "created_at",
        ]
        read_only_fields = fields