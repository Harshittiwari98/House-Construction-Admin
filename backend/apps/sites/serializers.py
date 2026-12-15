
from django.db import transaction
from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import Site, UserSite

User = get_user_model()


class UserSiteSerializer(serializers.ModelSerializer):
    username = serializers.CharField(
        source="user.username",
        read_only=True
    )

    class Meta:
        model = UserSite
        fields = ["id", "user", "username", "site", "assigned_at"]
        read_only_fields = ["id", "assigned_at"]


class SiteSerializer(serializers.ModelSerializer):
    assigned_users = UserSiteSerializer(
        source="user_assignments",
        many=True,
        read_only=True
    )

    user_ids = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        many=True,
        write_only=True,
        required=False
    )

    class Meta:
        model = Site
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at"]

    @transaction.atomic
    def create(self, validated_data):
        users = validated_data.pop("user_ids", [])

        site = Site.objects.create(**validated_data)

        UserSite.objects.bulk_create([
            UserSite(user=user, site=site)
            for user in users
        ])

        return site
