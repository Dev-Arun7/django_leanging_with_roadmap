from django.utils.deprecation import MiddlewareMixin


class RequestLoggingMiddleware(MiddlewareMixin):

    def process_request(self, request):
        # print(f"Request: {request.method} {request.path}")
        pass

    def process_response(self, request, response):
        # print(f"Response: {response.status_code}")

        response["X-App-Name"] = "Student Management 2"

        return response