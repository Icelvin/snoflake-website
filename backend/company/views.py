from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Enquiry
from .serializers import EnquirySerializer

COMPANY_DATA = {
    "name": "SNOWFLAKE",
    "tagline": "Built on talent. Driven by creativity. Moving forward together.",
    "description": "Snowflake is a multi-division company bringing technology, football and music together under one organisation.",
    "departments": [
        {"name": "Snowflake Tech", "category": "Technology", "description": "A technology division focused on digital products, software and practical innovation."},
        {"name": "Snowflake Football", "category": "Football", "description": "The football division dedicated to building opportunities, developing talent and growing the game."},
        {"name": "Snowflake Music", "category": "Music & Entertainment", "description": "The music division operating Snowflake Records and supporting its signed talent."}
    ],
    "leadership": [
        {"name": "Kelvin Kiprono", "role": "Chief Executive Officer"},
        {"name": "Duane Omondi", "role": "Chief Production Officer"},
        {"name": "Valentine Mutugi", "role": "Personal Assistant"},
        {"name": "Chrispus Kamando", "role": "Logistics"},
        {"name": "Larry Enene", "role": "Chief Financial Officer"},
        {"name": "Luka Salu", "role": "Chief Legal Officer"}
    ],
    "label": "Snowflake Records",
    "group": {
        "name": "Water Benders",
        "description": "Water Benders is a music group signed to Snowflake Records.",
        "artists": ["2K", "Duan.3", "9inety9ine", "Kamando"]
    }
}

class CompanyInfoView(APIView):
    def get(self, request):
        return Response(COMPANY_DATA)

class EnquiryCreateView(generics.CreateAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer
