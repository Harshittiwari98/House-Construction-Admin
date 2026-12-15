from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Site, UserSite
from .serializers import SiteSerializer, UserSiteSerializer


class SiteListCreateAPIView(generics.ListCreateAPIView):
    queryset = Site.objects.all().order_by("-id")
    serializer_class = SiteSerializer
    permission_classes = [IsAuthenticated]


class SiteDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Site.objects.all()
    serializer_class = SiteSerializer
    permission_classes = [IsAuthenticated]
    
    
class UserSiteListCreateAPIView(generics.ListCreateAPIView):
    queryset = UserSite.objects.select_related("user", "site").all()
    serializer_class = UserSiteSerializer
    permission_classes = [IsAuthenticated]


class UserSiteDetailAPIView(generics.RetrieveDestroyAPIView):
    queryset = UserSite.objects.select_related("user", "site").all()
    serializer_class = UserSiteSerializer
    permission_classes = [IsAuthenticated]
