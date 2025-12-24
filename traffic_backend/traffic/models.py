from django.db import models


# 1️⃣ Location Model
class Location(models.Model):
    name = models.CharField(max_length=100)
    latitude = models.FloatField()
    longitude = models.FloatField()

    def __str__(self):
        return self.name


# 2️⃣ Traffic Event (Festival / Special Day)
class TrafficEvent(models.Model):
    name = models.CharField(max_length=100)
    date = models.DateField()
    location = models.ForeignKey(Location, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.name} - {self.location.name}"


# 3️⃣ Real-time Traffic Incident (From Driver App)
class TrafficIncident(models.Model):
    INCIDENT_TYPES = [
        ('ACCIDENT', 'Accident'),
        ('CONGESTION', 'Congestion'),
        ('EMERGENCY', 'Emergency'),
    ]

    STATUS_CHOICES = [
        ('NEW', 'New'),
        ('IN_PROGRESS', 'In Progress'),
        ('RESOLVED', 'Resolved'),
    ]

    incident_type = models.CharField(max_length=20, choices=INCIDENT_TYPES)
    location = models.ForeignKey(Location, on_delete=models.CASCADE)
    image = models.ImageField(upload_to='incidents/', null=True, blank=True)
    reported_time = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='NEW')

    def __str__(self):
        return f"{self.incident_type} - {self.location.name}"


# 4️⃣ Historical Traffic Data (Learning Data)
class TrafficHistory(models.Model):
    location = models.ForeignKey(Location, on_delete=models.CASCADE)
    event_name = models.CharField(max_length=100)
    hour = models.IntegerField()  # 0–23
    vehicle_count = models.IntegerField()
    congestion_level = models.IntegerField()  # 1 (Low) – 5 (High)
    year = models.IntegerField()

    def __str__(self):
        return f"{self.location.name} - {self.event_name} ({self.year})"
