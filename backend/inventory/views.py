from rest_framework import viewsets
from .models import Product, LoginHistory, CustomUser
from .serializers import ProductSerializer, LoginHistorySerializer, UserSerializer
from django.utils import timezone
from datetime import timedelta
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import JsonResponse
from django.utils.dateparse import parse_date
from django.contrib.auth import authenticate, login
from rest_framework import status

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

@api_view(['GET'])
def product_alerts(request):
    today = timezone.now().date()
    alert_date = today + timedelta(days=30)
    expired_products = Product.objects.filter(expiry_date__lt=today)
    near_expiry_products = Product.objects.filter(expiry_date__range=[today, alert_date])
    alerts = expired_products | near_expiry_products
    serializer = ProductSerializer(alerts, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def user_login(request):
    cin = request.data.get('cin')
    password = request.data.get('password')
    user = authenticate(request, username=cin, password=password)
    if user is not None:
        login(request, user)
        # Save login history
        LoginHistory.objects.create(cin=cin, login_time=timezone.now())
        return JsonResponse({'status': 'success'})
    else:
        return JsonResponse({'status': 'error', 'message': 'Invalid credentials'})

@api_view(['POST'])
def register(request):
    serializer = UserSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return JsonResponse({'status': 'success'}, status=status.HTTP_201_CREATED)
    return JsonResponse(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def login_history(request):
    date_str = request.GET.get('date')
    if date_str:
        try:
            date = parse_date(date_str)
            if date is not None:
                login_histories = LoginHistory.objects.filter(login_time__date=date)
                serializer = LoginHistorySerializer(login_histories, many=True)
                return Response(serializer.data)
            else:
                return JsonResponse({'status': 'error', 'message': 'Invalid date format'}, status=status.HTTP_400_BAD_REQUEST)
        except ValueError:
            return JsonResponse({'status': 'error', 'message': 'Invalid date'}, status=status.HTTP_400_BAD_REQUEST)
    else:
        return JsonResponse({'status': 'error', 'message': 'Date parameter is required'}, status=status.HTTP_400_BAD_REQUEST)

