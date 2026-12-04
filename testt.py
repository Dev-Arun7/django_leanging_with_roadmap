from django.core.management.base import BaseCommand
from students.models import Student


class Command(BaseCommand):

    help = "Display the total number of students"

    def handle(self, *args, **kwargs):
        count = Student.objects.count()

        self.stdout.write(
            self.style.SUCCESS(f"Total students: {count}")
        )