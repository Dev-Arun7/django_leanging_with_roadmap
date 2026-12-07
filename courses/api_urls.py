from rest_framework.routers import DefaultRouter
from .api_views import CourseViewSet


router = DefaultRouter()
router.register("course", CourseViewSet)

urlpatterns = router.urls