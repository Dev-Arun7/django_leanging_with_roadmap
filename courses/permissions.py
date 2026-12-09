from rest_framework.permissions import BasePermission, SAFE_METHODS

class IsStaffOrReadOnly(BasePermission):

    def has_object_permission(self, request, view):

        # Anyone can read the object
        if request.method in SAFE_METHODS:
            return True

        return request.user.is_staff