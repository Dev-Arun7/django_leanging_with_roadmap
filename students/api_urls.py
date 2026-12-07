
from rest_framework.routers import DefaultRouter

from .api_views import StudentViewSet

router = DefaultRouter()
router.register("students", StudentViewSet)

urlpatterns = router.urls












# from django.urls import path
# # from .api_views import StudentListAPIView, StudentDetailAPIView
# from .api_views import(
#     StudentListCreateAPIView,
#     StudentDetailAPIView
# )




# urlpatterns = [
#     # path("students/", StudentListAPIView.as_view(), name="api_student_list"),
#     # path("students/<int:pk>/", StudentDetailAPIView.as_view()),
#     path("students/", StudentListCreateAPIView.as_view()),
#     path("students/<int:pk>/", StudentDetailAPIView.as_view()),
# ]


