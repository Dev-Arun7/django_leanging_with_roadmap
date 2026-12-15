class StudentAPIListView(LoginRequiredMixin, TemplateView):
    template_name = "students/student_api_list.html"

path(
    "students-api-page/",
    views.StudentAPIListView.as_view(),
    name="student_api_list"
),