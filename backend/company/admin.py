from django.contrib import admin
from .models import Enquiry

@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "department", "created_at")
    list_filter = ("department", "created_at")
    search_fields = ("name", "email", "message")
    readonly_fields = ("created_at",)
