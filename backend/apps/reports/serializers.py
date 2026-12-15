from rest_framework import serializers


class GenerateReportSerializer(serializers.Serializer):

    report_name = serializers.CharField(max_length=200)

    report_type = serializers.ChoiceField(
        choices=[
            "project",
            "financial",
            "worker",
            "material",
            "payment",
        ]
    )

    project = serializers.IntegerField(
        required=False,
        allow_null=True
    )

    start_date = serializers.DateField(
        required=False,
        allow_null=True
    )

    end_date = serializers.DateField(
        required=False,
        allow_null=True
    )

    export_format = serializers.ChoiceField(
        choices=["pdf", "excel", "csv"]
    )

    def validate(self, attrs):
        start_date = attrs.get("start_date")
        end_date = attrs.get("end_date")

        if start_date and end_date and start_date > end_date:
            raise serializers.ValidationError(
                "Start date cannot be later than end date."
            )

        return attrs
    
    
from .models import Report


class ReportHistorySerializer(serializers.ModelSerializer):

    generated_by = serializers.CharField(
        source="generated_by.username",
        read_only=True,
        allow_null=True
    )

    class Meta:
        model = Report

        fields = [
            "id",
            "report_name",
            "report_type",
            "export_format",
            "generated_by",
            "file",
            "generated_at",
        ]

        read_only_fields = fields
