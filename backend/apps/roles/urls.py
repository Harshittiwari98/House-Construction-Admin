from django.urls import path
from .views import RoleListCreateAPIView, RoleDetailAPIView

urlpatterns = [
    path('', RoleListCreateAPIView.as_view(), name='role-list-create'),
    path('<int:pk>/', RoleDetailAPIView.as_view(), name='role-detail'),
]