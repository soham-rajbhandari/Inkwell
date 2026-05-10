from django.shortcuts import render
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.generics import ListCreateAPIView, ListAPIView
from rest_framework.permissions import AllowAny
from user.models import User
from user.serializers import UserSerializer, WriterPublicSerializer


class LoginView(TokenObtainPairView):
    pass


class WriterListView(ListAPIView):
    """Public list of registered writers for the blog homepage sidebar."""

    queryset = User.objects.all().order_by("-date_joined")
    serializer_class = WriterPublicSerializer
    permission_classes = [AllowAny]


class UserRegiserView(ListCreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
