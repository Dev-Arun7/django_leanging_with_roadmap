
from django.db.models.signals import post_save, pre_save, pre_delete, post_delete
from django.dispatch import receiver
from django.contrib.auth import get_user_model

from .models import StaffProfile
from .models import Student

User = get_user_model()


@receiver(post_save, sender=User)
def create_staff_profile(sender, instance, created, **kwargs):

    if created:
        StaffProfile.objects.get_or_create(user=instance)


@receiver(pre_save, sender=Student)
def student_before_save(sender, instance, **kwargs):
    instance.name = instance.name.capitalize()
    print(f"Before saving: {instance.name}")


@receiver(post_save, sender=Student)
def student_created(sender, instance, created, **kwargs):
    print(f"Student: {instance.name}")
    print(f"Created: {created}")

    if created:
        print(f"New student created: {instance.name}")


@receiver(pre_delete, sender=Student)
def student_before_delete(sender, instance, **kwargs):
    print(f"Before delete: {instance.name}")


@receiver(post_delete, sender=Student)
def student_after_delete(sender, instance, **kwargs):
    print(f"After delete: {instance.name}")