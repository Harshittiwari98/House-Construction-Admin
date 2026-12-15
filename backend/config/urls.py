
from django.contrib import admin
from django.urls import path, include

from django.conf import settings
from django.conf.urls.static import static


from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularSwaggerView,
)

urlpatterns = [
    path('admin/', admin.site.urls),

    # Accounts APIs
    path('api/accounts/', include('apps.accounts.urls')),
    path('api/roles/', include('apps.roles.urls')),
    path('api/permissions/', include('apps.permissions.urls')),
    path('api/customers/', include('apps.customers.urls')),
    path('api/projects/', include('apps.projects.urls')),
    path('api/sites/', include('apps.sites.urls')),
    path('api/vendors/', include('apps.vendors.urls')),
    path('api/workers/', include('apps.workers.urls')),
    path('api/materials/', include('apps.materials.urls')),
    path('api/payments/', include('apps.payments.urls')),
    path('api/reports/', include('apps.reports.urls')),
    path(
    'api/activity-logs/',
    include('apps.activity_logs.urls')
),

    # API Documentation
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path(
        'api/docs/',
        SpectacularSwaggerView.as_view(url_name='schema'),
        name='swagger-ui',
    ),
]
if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )