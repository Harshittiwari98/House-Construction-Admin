

from django.urls import path

from .views import (
    LoginAPIView,
    UserListCreateAPIView,
    UserDetailAPIView,
)

urlpatterns = [
    # Authentication
    path('login/', LoginAPIView.as_view(), name='login'),

    # User Management
    path('users/', UserListCreateAPIView.as_view(), name='user-list-create'),

    path(
        'users/<int:pk>/',
        UserDetailAPIView.as_view(),
        name='user-detail'
    ),
]
