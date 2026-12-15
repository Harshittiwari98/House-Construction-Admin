
from .models import ActivityLog


def log_activity(
    request,
    action,
    module,
    description,
    status="success",
):
    user = (
        request.user
        if request.user.is_authenticated
        else None
    )

    ip_address = request.META.get("REMOTE_ADDR")

    ActivityLog.objects.create(
        user=user,
        action=action,
        module=module,
        description=description,
        ip_address=ip_address,
        status=status,
    )
