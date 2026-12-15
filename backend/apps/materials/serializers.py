from rest_framework import serializers
from .models import Material


class MaterialSerializer(serializers.ModelSerializer):

    vendor_name = serializers.CharField(
        source="vendor.vendor_name",
        read_only=True
    )

    class Meta:
        model = Material

        fields = [
            'id',
            'material_name',
            'category',
            'quantity',
            'unit',
            'unit_price',
            'vendor',
            'vendor_name',
            'purchase_date',
            'description',
            'status',
            'created_at',
            'updated_at'
        ]

        read_only_fields = [
            'id',
            'vendor_name',
            'created_at',
            'updated_at'
        ]