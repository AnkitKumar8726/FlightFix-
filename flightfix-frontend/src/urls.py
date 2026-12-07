# flightfix_backend/urls.py
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from core.views import AircraftViewSet, SparePartViewSet, WorkOrderViewSet

# DRF Router setup
router = DefaultRouter()
router.register(r'aircraft', AircraftViewSet)
router.register(r'inventory/parts', SparePartViewSet)
router.register(r'workorders', WorkOrderViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]