from rest_framework import serializers
from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):

    project_name = serializers.CharField(
        source="project.project_name",
        read_only=True
    )

    customer_name = serializers.CharField(
        source="customer.customer_name",
        read_only=True
    )

    def validate(self, attrs):
        project = attrs.get(
            "project",
            getattr(self.instance, "project", None)
        )

        customer = attrs.get(
            "customer",
            getattr(self.instance, "customer", None)
        )

        if project and customer and project.customer_id != customer.id:
            raise serializers.ValidationError({
                "customer": "The selected customer does not belong to the selected project."
            })

        return attrs

    class Meta:
        model = Payment
        fields = "__all__"
        read_only_fields = ("id", "created_at", "updated_at")