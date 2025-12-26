from rest_framework import viewsets
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Max

from .models import Location, TrafficIncident, TrafficHistory, TrafficEvent
from .serializers import LocationSerializer, TrafficHistorySerializer, TrafficIncidentSerializer, TrafficEventSerializer

from django.db.models import Max, F
from django.http import HttpResponse

def home(request):
    return HttpResponse("Welcome to Traffic Transport Management System!")

class MostCrowdedStudentHoursAPIView(APIView):
    """
    Returns the hours with the highest congestion for a given location
    but only for student weekdays (Monday-Friday).
    """

    def get(self, request, location_name):
        # Filter by location and student weekdays
        history = TrafficHistory.objects.filter(
            location__name=location_name,
            event_name="Normal Day"  # assuming "Normal Day" = student weekday
        )

        if not history.exists():
            return Response({"message": f"No student weekday data found for {location_name}"})

        max_congestion = history.aggregate(Max('congestion_level'))['congestion_level__max']
        crowded_hours = history.filter(congestion_level=max_congestion).values_list('hour', flat=True).distinct()

        return Response({
            "location": location_name,
            "max_congestion": max_congestion,
            "most_crowded_student_hours": list(crowded_hours)
        })

class MostCrowdedAllLocationsAPIView(APIView):
    """
    Returns the hour(s) with the highest congestion level for each location.
    """

    def get(self, request):
        result = {}

        # Loop through all locations in TrafficHistory
        locations = TrafficHistory.objects.values_list('location__name', flat=True).distinct()
        for loc in locations:
            # Get the max congestion for this location
            max_congestion = TrafficHistory.objects.filter(location__name=loc).aggregate(Max('congestion_level'))['congestion_level__max']
            # Get all hours that have this max congestion
            hours = TrafficHistory.objects.filter(location__name=loc, congestion_level=max_congestion).values_list('hour', flat=True)
            result[loc] = list(hours)

        return Response(result)
# ✅ Standard ViewSets
class LocationViewSet(viewsets.ModelViewSet):
    queryset = Location.objects.all()
    serializer_class = LocationSerializer

class TrafficHistoryViewSet(viewsets.ModelViewSet):
    queryset = TrafficHistory.objects.all()
    serializer_class = TrafficHistorySerializer

class TrafficIncidentViewSet(viewsets.ModelViewSet):
    queryset = TrafficIncident.objects.all()
    serializer_class = TrafficIncidentSerializer

class TrafficEventViewSet(viewsets.ModelViewSet):
    queryset = TrafficEvent.objects.all()
    serializer_class = TrafficEventSerializer

# ✅ Most Crowded Hours API
class MostCrowdedHoursAPIView(APIView):
    """
    Returns the hours with the highest congestion for a given location.
    """
    def get(self, request, location_name):
        history = TrafficHistory.objects.filter(location__name=location_name)
        if not history.exists():
            return Response({"message": f"No data found for {location_name}"})

        max_congestion = history.aggregate(Max('congestion_level'))['congestion_level__max']
        crowded_hours = history.filter(congestion_level=max_congestion).values_list('hour', flat=True).distinct()

        return Response({
            "location": location_name,
            "max_congestion": max_congestion,
            "most_crowded_hours": list(crowded_hours)
        })
