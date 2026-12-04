from django.core.management.base import BaseCommand
from students.models import Student

class Command(BaseCommand):
    help = "Display all students names"

    def handle(self, *args, **kwargs):
        students = Student.objects.all()

        self.stdout.write("Student names: ")
        self.stdout.write("Student names:")

        for student in students:
            self.stdout.write(
                self.style.SUCCESS(f"- {student.name}")
            )