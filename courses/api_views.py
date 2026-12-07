from .models import Course
from .serializers import CourseSerializer
from rest_framework.viewsets import ModelViewSet

class CourseViewSet(ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer