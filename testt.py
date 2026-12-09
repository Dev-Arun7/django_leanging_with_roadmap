from rest_framework.authentication import (
    SessionAuthentication,
    BasicAuthentication,
)
from rest_framework.viewsets import ModelViewSet

from .models import Course
from .serializers import CourseSerializer
from .permissions import IsStaffOrReadOnly


class CourseViewSet(ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

    authentication_classes = [
        SessionAuthentication,
        BasicAuthentication,
    ]

    permission_classes = [IsStaffOrReadOnly]