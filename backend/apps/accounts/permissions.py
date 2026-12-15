
from rest_framework.permissions import BasePermission
from apps.permissions.models import RolePermission


class HasUserManagementPermission(BasePermission):

    message = "You do not have permission to perform this action."

    # Map API methods to permission codenames
    method_permissions = {
        "GET": "view_users",
        "HEAD": "view_users",
        "OPTIONS": "view_users",
        "POST": "add_user",
        "PUT": "edit_user",
        "PATCH": "edit_user",
        "DELETE": "delete_user",
    }

    def has_permission(self, request, view):

        user = request.user

        # Check authentication
        if not user or not user.is_authenticated:
            return False

        # Admin and superuser have full access
        if user.is_superuser or user.role.strip().lower() == "admin":
            return True

        # Find the required permission for this API method
        required_codename = self.method_permissions.get(request.method)

        if not required_codename:
            return False

        # Check whether the user's role has this permission
        if not user.role_fk_id:
            return False

        return RolePermission.objects.filter(
            role_id=user.role_fk_id,
            permission__codename=required_codename
        ).exists()
