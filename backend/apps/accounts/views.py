

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, generics
from .permissions import HasUserManagementPermission
from rest_framework_simplejwt.tokens import RefreshToken
from drf_spectacular.utils import extend_schema
from rest_framework.permissions import BasePermission

from .models import User
from .serializers import LoginSerializer, UserSerializer


# Application Admin Permission
class IsApplicationAdmin(BasePermission):

    def has_permission(self, request, view):
        user = request.user

        return (
            user.is_authenticated
            and (
                user.is_superuser
                or user.role == "admin"
            )
        )


# Login API
class LoginAPIView(APIView):

    permission_classes = []
    authentication_classes = []

    @extend_schema(
        request=LoginSerializer,
        responses={200: dict, 400: dict},
    )
    def post(self, request):

        serializer = LoginSerializer(data=request.data)

        if serializer.is_valid():

            user = serializer.validated_data['user']
            refresh = RefreshToken.for_user(user)

            return Response({
                "message": "Login successful",
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "name": user.name,
                    "email": user.email,
                    "role": user.role,
                },
                "tokens": {
                    "refresh": str(refresh),
                    "access": str(refresh.access_token),
                }
            }, status=status.HTTP_200_OK)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# List and Create Users API
class UserListCreateAPIView(generics.ListCreateAPIView):

    queryset = User.objects.all().order_by('-id')
    serializer_class = UserSerializer
    permission_classes = [HasUserManagementPermission]


# Retrieve, Update and Delete User API
class UserDetailAPIView(generics.RetrieveUpdateDestroyAPIView):

    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [HasUserManagementPermission]
