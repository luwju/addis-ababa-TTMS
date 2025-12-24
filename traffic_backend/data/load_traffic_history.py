import os
import sys
import django
import csv

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "traffic_backend.settings")
django.setup()

from traffic.models import Location, TrafficHistory

csv_file = os.path.join(os.path.dirname(__file__), 'traffic_history.csv')

with open(csv_file, newline='') as csvfile:
    reader = csv.DictReader(csvfile)
    for row in reader:
        loc_name = row['location'].strip()
        loc, _ = Location.objects.get_or_create(
            name=loc_name, defaults={'latitude': 0.0, 'longitude': 0.0}
        )

        TrafficHistory.objects.create(
            location=loc,
            event_name=row['event_name'],
            hour=int(row['hour']),
            vehicle_count=int(row['vehicle_count']),
            congestion_level=int(row['congestion_level']),
            year=int(row['year'])
        )
        print(f"Created: {loc.name} - {row['event_name']} ({row['year']})")
