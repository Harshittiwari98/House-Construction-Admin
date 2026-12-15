
from rest_framework import serializers
from django.contrib.auth import authenticate, get_user_model

from apps.roles.models import Role

User = get_user_model()


# Login Serializer
class LoginSerializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(
        write_only=True,
        style={'input_type': 'password'}
    )

    def validate(self, attrs):
        username = attrs.get('username')
        password = attrs.get('password')

        user = authenticate(
            username=username,
            password=password
        )

        if not user:
            raise serializers.ValidationError(
                "Invalid username or password."
            )

        if not user.is_active:
            raise serializers.ValidationError(
                "This account is inactive."
            )

        attrs['user'] = user
        return attrs


# User Management Serializer
class UserSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        required=False,
        style={'input_type': 'password'}
    )

    role_fk = serializers.PrimaryKeyRelatedField(
        queryset=Role.objects.all(),
        required=False,
        allow_null=True
    )

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'name',
            'email',
            'phone_number',
            'permanent_address',
            'city',
            'state',
            'pin_code',
            'password',
            'role',
            'role_fk',
            'is_active',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at',
        ]

    def validate(self, attrs):

        if self.instance is None and not attrs.get('password'):
            raise serializers.ValidationError({
                'password': 'Password is required when creating a user.'
            })

        if attrs.get('role_fk'):
            attrs['role'] = attrs['role_fk'].name.strip().lower()

        elif 'role' in attrs:
            try:
                attrs['role_fk'] = Role.objects.get(
                    name__iexact=attrs['role']
                )
            except Role.DoesNotExist:
                raise serializers.ValidationError({
                    'role': 'The selected role does not exist in the Role table.'
                })

        return attrs

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        return user

    def update(self, instance, validated_data):
        password = validated_data.pop('password', None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        if password:
            instance.set_password(password)

        instance.save()
        return instance
