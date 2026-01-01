from django.urls import path
from .views import *
urlpatterns = [
   path('products/',ProductView.as_view(),name="products"),
   path('products/<int:pk>',ProductDetailView.as_view(),name="products"),
   path('mobiles/',MobileView.as_view(),name="products"),
   path('mobiles/<int:pk>',MobileDetailView.as_view(),name="products"),
]