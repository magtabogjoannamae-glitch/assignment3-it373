from django.db import models

class Announcement(models.Model):
    title = models.CharField(max_length=200)
    preview = models.CharField(max_length=300)
    details = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    
