from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from traffic.views import home  # <-- import your home view

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('traffic.urls')),
    path('', home),  # <-- add this for the root URL
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
