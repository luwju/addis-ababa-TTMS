from rest_framework import serializers
from .models import Location, TrafficIncident, TrafficHistory, TrafficEvent

class LocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Location
        fields = '__all__'

class TrafficHistorySerializer(serializers.ModelSerializer):
    location = LocationSerializer(read_only=True)

    class Meta:
        model = TrafficHistory
        fields = '__all__'

class TrafficIncidentSerializer(serializers.ModelSerializer):
    location = LocationSerializer(read_only=True)

    class Meta:
        model = TrafficIncident
        fields = '__all__'

class TrafficEventSerializer(serializers.ModelSerializer):
    location = LocationSerializer(read_only=True)

    class Meta:
        model = TrafficEvent
        fields = '__all__'
