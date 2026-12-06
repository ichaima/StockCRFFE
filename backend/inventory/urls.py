from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'products', views.ProductViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('alerts/', views.product_alerts, name='product-alerts'),
    path('login/', views.user_login, name='user_login'),
    path('register/', views.register, name='register'),
    path('login-history/', views.login_history, name='login_history'),
]
