
import csv
import re
from io import BytesIO

from django.http import HttpResponse
from django.utils import timezone
from django.core.files.base import ContentFile

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from drf_spectacular.utils import extend_schema

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.platypus import (
    SimpleDocTemplate,
    Table,
    TableStyle,
    Paragraph,
    Spacer,
)
from reportlab.lib.styles import getSampleStyleSheet

from .models import Report
from .serializers import (
    GenerateReportSerializer,
    ReportHistorySerializer,
)

from apps.projects.models import Project
from apps.workers.models import Worker
from apps.materials.models import Material
from apps.payments.models import Payment


# Save generated report in database and media folder
def save_report_history(
    request,
    report_name,
    report_type,
    export_format,
    filename,
    file_content,
):
    Report.objects.create(
        report_name=report_name,
        report_type=report_type,
        export_format=export_format,
        generated_by=(
            request.user if request.user.is_authenticated else None
        ),
        file=ContentFile(
            file_content,
            name=filename,
        ),
    )


REPORT_COLUMNS = {
    "project": [
        ("project_name", "Project Name"),
        ("customer", "Customer"),
        ("location", "Location"),
        ("budget", "Budget"),
        ("start_date", "Start Date"),
        ("expected_completion_date", "Expected Completion"),
        ("status", "Status"),
    ],
    "financial": [
        ("transaction_id", "Transaction ID"),
        ("project", "Project"),
        ("customer", "Customer"),
        ("amount", "Amount"),
        ("payment_date", "Payment Date"),
        ("status", "Status"),
    ],
    "worker": [
        ("worker_name", "Worker Name"),
        ("designation", "Designation"),
        ("site", "Site"),
        ("monthly_salary", "Monthly Salary"),
        ("joining_date", "Joining Date"),
        ("status", "Status"),
    ],
    "material": [
        ("material_name", "Material Name"),
        ("category", "Category"),
        ("quantity", "Quantity"),
        ("unit", "Unit"),
        ("unit_price", "Unit Price"),
        ("vendor", "Vendor"),
        ("purchase_date", "Purchase Date"),
        ("status", "Status"),
    ],
    "payment": [
        ("transaction_id", "Transaction ID"),
        ("project", "Project"),
        ("customer", "Customer"),
        ("amount", "Amount"),
        ("payment_date", "Payment Date"),
        ("payment_method", "Payment Method"),
        ("status", "Status"),
    ],
}


class GenerateReportView(APIView):

    @extend_schema(
        request=GenerateReportSerializer,
        responses={200: dict},
    )
    def post(self, request):

        serializer = GenerateReportSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST,
            )

        report_data = serializer.validated_data

        report_name = report_data["report_name"]
        report_type = report_data["report_type"]
        export_format = report_data["export_format"]

        project_id = report_data.get("project")
        start_date = report_data.get("start_date")
        end_date = report_data.get("end_date")

        records = []

        # Project Report
        if report_type == "project":

            queryset = Project.objects.select_related("customer").all()

            if project_id:
                queryset = queryset.filter(id=project_id)

            if start_date:
                queryset = queryset.filter(start_date__gte=start_date)

            if end_date:
                queryset = queryset.filter(start_date__lte=end_date)

            for project in queryset:
                records.append({
                    "project_name": project.project_name,
                    "customer": str(project.customer),
                    "location": project.project_location,
                    "budget": str(project.project_budget),
                    "start_date": str(project.start_date),
                    "expected_completion_date": str(
                        project.expected_completion_date
                    ),
                    "status": project.status,
                })

        # Financial Report
        elif report_type == "financial":

            queryset = Payment.objects.select_related(
                "project", "customer"
            ).all()

            if project_id:
                queryset = queryset.filter(project_id=project_id)

            if start_date:
                queryset = queryset.filter(payment_date__gte=start_date)

            if end_date:
                queryset = queryset.filter(payment_date__lte=end_date)

            for payment in queryset:
                records.append({
                    "transaction_id": payment.transaction_id,
                    "project": payment.project.project_name,
                    "customer": str(payment.customer),
                    "amount": str(payment.amount),
                    "payment_date": str(payment.payment_date),
                    "status": payment.status,
                })

        # Worker Report
        elif report_type == "worker":

            queryset = Worker.objects.select_related("site").all()

            if start_date:
                queryset = queryset.filter(joining_date__gte=start_date)

            if end_date:
                queryset = queryset.filter(joining_date__lte=end_date)

            for worker in queryset:
                records.append({
                    "worker_name": worker.worker_name,
                    "designation": worker.designation,
                    "site": str(worker.site),
                    "monthly_salary": str(worker.monthly_salary),
                    "joining_date": str(worker.joining_date),
                    "status": worker.status,
                })

        # Material Report
        elif report_type == "material":

            queryset = Material.objects.select_related("vendor").all()

            if start_date:
                queryset = queryset.filter(purchase_date__gte=start_date)

            if end_date:
                queryset = queryset.filter(purchase_date__lte=end_date)

            for material in queryset:
                records.append({
                    "material_name": material.material_name,
                    "category": material.category,
                    "quantity": str(material.quantity),
                    "unit": material.unit,
                    "unit_price": str(material.unit_price),
                    "vendor": str(material.vendor),
                    "purchase_date": str(material.purchase_date),
                    "status": material.status,
                })

        # Payment Report
        elif report_type == "payment":

            queryset = Payment.objects.select_related(
                "project", "customer"
            ).all()

            if project_id:
                queryset = queryset.filter(project_id=project_id)

            if start_date:
                queryset = queryset.filter(payment_date__gte=start_date)

            if end_date:
                queryset = queryset.filter(payment_date__lte=end_date)

            for payment in queryset:
                records.append({
                    "transaction_id": payment.transaction_id,
                    "project": payment.project.project_name,
                    "customer": str(payment.customer),
                    "amount": str(payment.amount),
                    "payment_date": str(payment.payment_date),
                    "payment_method": payment.payment_method,
                    "status": payment.status,
                })

        # Get report columns
        columns = REPORT_COLUMNS[report_type]

        headers = [label for key, label in columns]

        rows = [
            [record.get(key, "") for key, label in columns]
            for record in records
        ]

        # Create safe filename
        safe_name = re.sub(
            r"[^a-zA-Z0-9_-]+",
            "_",
            report_name.strip(),
        ).strip("_")

        if not safe_name:
            safe_name = "report"

        filename = f"{safe_name}_{timezone.now():%Y%m%d_%H%M%S}"

        # CSV Export
        if export_format == "csv":

            response = HttpResponse(
                content_type="text/csv; charset=utf-8"
            )

            response["Content-Disposition"] = (
                f'attachment; filename="{filename}.csv"'
            )

            response.write("\ufeff")

            writer = csv.writer(response)
            writer.writerow(headers)
            writer.writerows(rows)

            save_report_history(
                request,
                report_name,
                report_type,
                export_format,
                f"{filename}.csv",
                response.content,
            )

            return response

        # Excel Export
        elif export_format == "excel":

            workbook = Workbook()
            worksheet = workbook.active
            worksheet.title = "Report"

            worksheet.append(headers)

            for row in rows:
                worksheet.append(row)

            # Header styling
            for cell in worksheet[1]:
                cell.font = Font(bold=True, color="FFFFFF")
                cell.fill = PatternFill(
                    start_color="172337",
                    end_color="172337",
                    fill_type="solid",
                )
                cell.alignment = Alignment(horizontal="center")

            # Automatic column widths
            for column_cells in worksheet.columns:

                max_length = max(
                    len(str(cell.value or ""))
                    for cell in column_cells
                )

                column_letter = get_column_letter(
                    column_cells[0].column
                )

                worksheet.column_dimensions[
                    column_letter
                ].width = min(max_length + 4, 40)

            output = BytesIO()
            workbook.save(output)
            output.seek(0)

            response = HttpResponse(
                output.getvalue(),
                content_type=(
                    "application/vnd.openxmlformats-officedocument."
                    "spreadsheetml.sheet"
                ),
            )

            response["Content-Disposition"] = (
                f'attachment; filename="{filename}.xlsx"'
            )

            save_report_history(
                request,
                report_name,
                report_type,
                export_format,
                f"{filename}.xlsx",
                response.content,
            )

            return response

        # PDF Export
        elif export_format == "pdf":

            output = BytesIO()

            document = SimpleDocTemplate(
                output,
                pagesize=landscape(A4),
                rightMargin=25,
                leftMargin=25,
                topMargin=30,
                bottomMargin=30,
            )

            styles = getSampleStyleSheet()

            elements = []

            elements.append(
                Paragraph(report_name, styles["Title"])
            )

            elements.append(Spacer(1, 12))

            elements.append(
                Paragraph(
                    f"Total Records: {len(records)}",
                    styles["Normal"],
                )
            )

            elements.append(Spacer(1, 15))

            table_data = [headers] + rows

            table = Table(
                table_data,
                repeatRows=1,
            )

            table.setStyle(
                TableStyle([
                    (
                        "BACKGROUND",
                        (0, 0),
                        (-1, 0),
                        colors.HexColor("#172337"),
                    ),
                    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                    ("FONTSIZE", (0, 0), (-1, -1), 7),
                    ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
                    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                    (
                        "ROWBACKGROUNDS",
                        (0, 1),
                        (-1, -1),
                        [
                            colors.white,
                            colors.HexColor("#F2F4F7"),
                        ],
                    ),
                    ("LEFTPADDING", (0, 0), (-1, -1), 5),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                    ("TOPPADDING", (0, 0), (-1, -1), 7),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                ])
            )

            elements.append(table)

            document.build(elements)

            output.seek(0)

            response = HttpResponse(
                output.getvalue(),
                content_type="application/pdf",
            )

            response["Content-Disposition"] = (
                f'attachment; filename="{filename}.pdf"'
            )

            save_report_history(
                request,
                report_name,
                report_type,
                export_format,
                f"{filename}.pdf",
                response.content,
            )

            return response

        return Response(
            {"message": "Unsupported export format."},
            status=status.HTTP_400_BAD_REQUEST,
        )


# Report History API
class ReportHistoryView(APIView):

    @extend_schema(
        responses={200: ReportHistorySerializer(many=True)}
    )
    def get(self, request):

        reports = Report.objects.select_related(
            "generated_by"
        ).all()

        serializer = ReportHistorySerializer(
            reports,
            many=True,
            context={"request": request},
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK,
        )
        
        
        
import os

from django.http import FileResponse
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import NotFound


class ReportDownloadView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        try:
            report = Report.objects.get(pk=pk)
        except Report.DoesNotExist:
            raise NotFound("Report not found.")

        if not report.file:
            raise NotFound("Report file not found.")

        filename = os.path.basename(report.file.name)

        return FileResponse(
            report.file.open("rb"),
            as_attachment=True,
            filename=filename,
        )

