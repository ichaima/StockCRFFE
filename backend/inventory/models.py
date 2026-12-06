from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin

class CustomUserManager(BaseUserManager):
    def create_user(self, cin, password=None, **extra_fields):
        if not cin:
            raise ValueError("The CIN field must be set")
        user = self.model(cin=cin, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, cin, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(cin, password, **extra_fields)

class CustomUser(AbstractBaseUser, PermissionsMixin):
    cin = models.CharField(max_length=8, unique=True)
    password = models.CharField(max_length=128)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    objects = CustomUserManager()

    USERNAME_FIELD = 'cin'
    REQUIRED_FIELDS = []

    def __str__(self):
        return self.cin

class Product(models.Model):
    reference = models.CharField(max_length=100)
    name = models.CharField(max_length=100)
    quantity = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    expiry_date = models.DateField()

    def __str__(self):
        return self.name

class LoginHistory(models.Model):
    cin = models.CharField(max_length=8)
    login_time = models.DateTimeField(auto_now_add=True)
