from django.contrib import admin
from django.urls import path
from .views import LoginView, UserRegiserView, WriterListView

urlpatterns = [
    path('api/login/', LoginView.as_view(), name='login-view'),
    path('api/register/', UserRegiserView.as_view(), name='user-register'),
    path('api/writers/', WriterListView.as_view(), name='writers-public'),
]