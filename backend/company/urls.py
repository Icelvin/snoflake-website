from django.urls import path
from .views import CompanyInfoView, EnquiryCreateView
urlpatterns = [
    path("", CompanyInfoView.as_view(), name="company-info"),
    path("enquiries/", EnquiryCreateView.as_view(), name="create-enquiry"),
]
