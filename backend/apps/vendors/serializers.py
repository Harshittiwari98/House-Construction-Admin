from rest_framework import serializers
from .models import Vendor


class VendorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Vendor

        fields = [
            'id',
            'vendor_name',
            'contact_person',
            'email',
            'mobile_number',
            'alternate_mobile',
            'category',
            'address',
            'city',
            'state',
            'pin_code',
            'status',
            'created_at',
            'updated_at'
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at'
        ]