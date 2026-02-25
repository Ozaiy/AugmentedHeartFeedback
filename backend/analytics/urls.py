from django.urls import path
from . import views

urlpatterns = [
    path('feedback/', views.feedback_list_create),
    path('feedback/summary/', views.feedback_summary),
    path('feedback/<int:pk>/', views.feedback_delete),
]
