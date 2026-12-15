from rest_framework import serializers
from .models import Project


class ProjectSerializer(serializers.ModelSerializer):

    class Meta:
        model = Project
        fields = "__all__"
        read_only_fields = ("id", "created_at", "updated_at")

    def validate(self, data):
        start_date = data.get(
            "start_date",
            getattr(self.instance, "start_date", None)
        )

        expected_date = data.get(
            "expected_completion_date",
            getattr(self.instance, "expected_completion_date", None)
        )

        if start_date and expected_date and expected_date < start_date:
            raise serializers.ValidationError(
                "Expected completion date cannot be earlier than start date."
            )

        return data