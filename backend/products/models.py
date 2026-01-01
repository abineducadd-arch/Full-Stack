from django.db import models

# Create your models here.
from django.db import models

# Create your models here.
class Products(models.Model):
    pro_name = models.CharField(max_length=100)
    pro_price =  models.IntegerField()
    pro_image = models.ImageField()
    pro_des = models.TextField(max_length=1000)

    def __str__(self) :
        return self.pro_name
    
class Mobile(models.Model):
    brand = models.CharField(max_length=100)
    price = models.IntegerField()
    image = models.ImageField(upload_to='Mob Pics')
    rating = models.IntegerField()

    def __str__(self):
        return self.brand