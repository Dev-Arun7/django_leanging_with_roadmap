"""
This page handles custom exceptions other than 400, 200, 500 etc
eg: an error happend like divided by 0 in view logic or anywhere.
"""

from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):

    # Let DRF handle the exception first
    response = exception_handler(exc, context)

    # If DRF handled the exception
    if response is not None:

        response.data = {
            "success": False,
            "status_code": response.status_code,
            "errors": response.data,
        }

    return response
