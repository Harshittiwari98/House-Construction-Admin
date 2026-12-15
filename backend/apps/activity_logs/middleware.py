
from apps.activity_logs.models import ActivityLog
from rest_framework_simplejwt.authentication import JWTAuthentication


class ActivityLogMiddleware:

    MODULES = {
        "accounts": "User Management",
        "users": "User Management",
        "roles": "Role Management",
        "permissions": "Permission Management",
        "customers": "Customer Management",
        "projects": "Project Management",
        "sites": "Site Management",
        "vendors": "Vendor Management",
        "workers": "Worker Management",
        "materials": "Material Management",
        "payments": "Payment Management",
        "reports": "Reports & Analytics",
    }

    ACTIONS = {
        "POST": "Created",
        "PUT": "Updated",
        "PATCH": "Updated",
        "DELETE": "Deleted",
    }

    EXCLUDED_PATHS = [
        "/api/activity-logs/",
        "/api/accounts/login/",
        "/api/accounts/token/",
        "/api/accounts/register/",
        "/api/schema/",
        "/api/docs/",
    ]

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):

        response = self.get_response(request)

        method = request.method.upper()
        path = request.path

        # Only track Create, Update and Delete requests.
        if method not in self.ACTIONS:
            return response

        # Only track API requests.
        if not path.startswith("/api/"):
            return response

        # Ignore login, token and Activity Logs endpoints.
        if any(path.startswith(p) for p in self.EXCLUDED_PATHS):
            return response

        # Identify module from API URL.
        path_parts = path.strip("/").split("/")

        if len(path_parts) < 2:
            return response

        module_slug = path_parts[1]

        module_name = self.MODULES.get(
            module_slug,
            module_slug.replace("-", " ").title()
        )

        # Identify the authenticated user.
        user = None

        try:
            existing_user = getattr(request, "user", None)

            if existing_user and existing_user.is_authenticated:
                user = existing_user
            else:
                # DRF JWT authentication is performed at the view level.
                # Validate the JWT here to identify the API user.
                authentication = JWTAuthentication()
                result = authentication.authenticate(request)

                if result:
                    user = result[0]

        except Exception:
            user = None

        # Identify client IP.
        forwarded_for = request.META.get("HTTP_X_FORWARDED_FOR")

        if forwarded_for:
            ip_address = forwarded_for.split(",")[0].strip()
        else:
            ip_address = request.META.get("REMOTE_ADDR")

        # Record success or failure.
        activity_status = (
            "success"
            if 200 <= response.status_code < 300
            else "failed"
        )

        action = self.ACTIONS[method]

        description = (
            f"{action} operation in {module_name}: "
            f"{method} {path}"
        )

        try:
            ActivityLog.objects.create(
                user=user,
                action=action,
                module=module_name,
                description=description,
                ip_address=ip_address,
                status=activity_status,
            )
        except Exception:
            # Activity logging must not break the original API.
            pass

        return response
