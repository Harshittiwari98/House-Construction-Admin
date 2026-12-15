from rest_framework import serializers
from .models import Permission, RolePermission


class PermissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Permission
        fields = [
            'id',
            'name',
            'codename',
            'description',
            'created_at',
            'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
        
    

class RolePermissionSerializer(serializers.ModelSerializer):
    role_name = serializers.CharField(
        source='role.name',
        read_only=True
    )

    permission_name = serializers.CharField(
        source='permission.name',
        read_only=True
    )

    class Meta:
        model = RolePermission
        fields = [
            'id',
            'role',
            'role_name',
            'permission',
            'permission_name',
            'created_at'
        ]
        read_only_fields = ['id', 'created_at']
        validators = []
        
    def validate(self, attrs):
        role = attrs.get(
            'role',
            self.instance.role if self.instance else None
        )

        permission = attrs.get(
            'permission',
            self.instance.permission if self.instance else None
        )

        existing = RolePermission.objects.filter(
            role=role,
            permission=permission
        )

        if self.instance:
            existing = existing.exclude(pk=self.instance.pk)

        if existing.exists():
            raise serializers.ValidationError(
                "This permission is already assigned to this role."
            )

        return attrs