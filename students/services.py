# The code used to demonstrate atomic trasaction
# The decorator here used for that

from django.db import transaction
from .models import Student, StudentProfile

@transaction.atomic
def create_student_with_profile(name, age, email, address):
    student = Student.objects.create(
        name=name,
        age=age,
        email=email
    )

    profile = StudentProfile.objects.create(
        student = student,
        address = address
    )

    return student, profile