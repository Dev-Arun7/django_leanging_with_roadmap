import django_filters

from .models import Student


class StudentFilter(django_filters.FilterSet):

    age_min = django_filters.NumberFilter(
        field_name="age",
        lookup_expr="gte"
    )

    age_max = django_filters.NumberFilter(
        field_name="age",
        lookup_expr="lte"
    )

    class Meta:
        model = Student
        fields = ["age"]