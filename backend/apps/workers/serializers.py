from rest_framework import serializers
from .models import Worker


class WorkerSerializer(serializers.ModelSerializer):

    site_name = serializers.CharField(
        source="site.site_name",
        read_only=True
    )

    class Meta:
        model = Worker

        fields = [
            'id',
            'worker_name',
            'mobile_number',
            'email',
            'designation',
            'site',
            'site_name',
            'monthly_salary',
            'joining_date',
            'address',
            'status',
            'created_at',
            'updated_at'
        ]

        read_only_fields = [
            'id',
            'site_name',
            'created_at',
            'updated_at'
        ]