from rest_framework import serializers
from .models import Course

class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model =Course
        fields = "__all__"

    def validate_name(self, value):
        value = value.strip().capitalize()
        return value