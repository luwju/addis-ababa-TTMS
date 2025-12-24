from django.contrib import admin
from .models import Location, TrafficEvent, TrafficIncident, TrafficHistory

admin.site.register(Location)
admin.site.register(TrafficEvent)
admin.site.register(TrafficIncident)
admin.site.register(TrafficHistory)
