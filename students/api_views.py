# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from django.shortcuts import get_object_or_404

from .models import Student
from .serializers import StudentSerializer

from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated
from .permissions import IsStaffOrReadOnly
from .pagination import StudentPagination
from .filters import StudentFilter
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter


from rest_framework.generics import(
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView,
)


#-------------- DRF Generic views ------------------
# class StudentListCreateAPIView(ListCreateAPIView):
#     queryset = Student.objects.all()
#     serializer_class = StudentSerializer


# class StudentDetailAPIView(RetrieveUpdateDestroyAPIView):
#     queryset = Student.objects.all()
#     serializer_class = StudentSerializer



# Model view set
class StudentViewSet(ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

    permission_classes = [IsAuthenticated, IsStaffOrReadOnly]

    pagination_class =StudentPagination

    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_class = StudentFilter
    search_fields = ["name", "email"]

#---------------------------------------------------------------------













# class StudentListAPIView(APIView):
#     def get(self, request):
#         students = Student.objects.all()
#         serializer = StudentSerializer(students, many=True)

#         return Response(serializer.data)

#     def post(self, request):
#         serializer = StudentSerializer(data=request.data)

#         if serializer.is_valid():
#             serializer.save()

#             return Response(
#                 serializer.data,
#                 status=status.HTTP_201_CREATED
#             )

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )


# class StudentDetailAPIView(APIView):
#     def get(self, request, pk):
#         student = get_object_or_404(Student, pk=pk)
#         serializer = StudentSerializer(student)

#         return Response(serializer.data)

#     # Put for editing the whole data of particular student
#     def put(self, request, pk):
#         student = get_object_or_404(Student, pk=pk)

#         serializer = StudentSerializer(
#             student,
#             data=request.data
#         )

#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data)  # Default status code is 200 OK will send

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )

#     # Partially edit data
#     def patch(self, request, pk):
#         student = get_object_or_404(Student, pk=pk)

#         serializer = StudentSerializer(
#             student,
#             data=request.data,
#             partial=True
#         )

#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data) # Default status code is 200 OK will send

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )

#     # Delete
#     def delete(self, request, pk):
#         student = get_object_or_404(Student, pk=pk)
#         student.delete()

#         return Response(status=status.HTTP_204_NO_CONTENT)