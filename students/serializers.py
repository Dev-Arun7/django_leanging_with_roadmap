from rest_framework import serializers
from .models import Student


class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = "__all__"

    def validate_name(self, value):
        if len(value) < 3:
            raise serializers.ValidationError(
                "Name must contain at least 3 characters."
            )

        return value

    def validate_age(self, value):
        if value < 5 or value > 100:
            raise serializers.ValidationError(
                "Age must be between 5 and 100."
            )

        return value