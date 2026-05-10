from django.db import models
from django.contrib.auth.models import AbstractUser, BaseUserManager


class UserManager(BaseUserManager):

    def create_user(self, email, password=None, **extra_fields):

        if not email:
            raise ValueError("Email is required")

        email = self.normalize_email(email)

        user = self.model(email=email, **extra_fields)

        user.set_password(password)

        user.save(using=self._db)

        return user


    def create_superuser(self, email, password=None, **extra_fields):

        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)

        return self.create_user(email, password, **extra_fields)



class User(AbstractUser):

    username = None

    email = models.EmailField(unique=True, max_length=250)

    prfile_picture = models.ImageField(
        upload_to='user_image',
        null=True,
        blank=True
    )

    address = models.CharField(max_length=250, default='hi')

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []

    objects = UserManager()