from django.contrib import admin
from .models import Site, UserSite


@admin.register(Site)
class SiteAdmin(admin.ModelAdmin):
    list_display = ("id", "site_name", "project", "city", "status")
    search_fields = ("site_name", "city")
    list_filter = ("status", "state")


@admin.register(UserSite)
class UserSiteAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "site", "assigned_at")
    search_fields = ("user__username", "site__site_name")