from django.contrib import admin
from .models import Product, LoginHistory, CustomUser

admin.site.register(Product)
admin.site.register(LoginHistory)
admin.site.register(CustomUser)

