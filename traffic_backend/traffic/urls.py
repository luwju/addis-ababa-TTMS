from django.urls import path, include
from rest_framework import routers
from .views import (
    LocationViewSet,
    TrafficHistoryViewSet,
    TrafficIncidentViewSet,
    TrafficEventViewSet,
    MostCrowdedHoursAPIView,
    MostCrowdedAllLocationsAPIView,
    MostCrowdedStudentHoursAPIView,
)

router = routers.DefaultRouter()
router.register(r'locations', LocationViewSet)
router.register(r'history', TrafficHistoryViewSet)
router.register(r'incidents', TrafficIncidentViewSet)
router.register(r'events', TrafficEventViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('crowded/<str:location_name>/', MostCrowdedHoursAPIView.as_view(), name='most-crowded-hours'),
    path('crowded-student/<str:location_name>/', MostCrowdedStudentHoursAPIView.as_view(), name='most-crowded-student-hours'),
    path('crowded-all/', MostCrowdedAllLocationsAPIView.as_view(), name='most-crowded-all'),
]
