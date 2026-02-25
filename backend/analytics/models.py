from django.db import models


class Feedback(models.Model):
    CATEGORY_CHOICES = [
        ('Bug Report', 'Bug Report'),
        ('Feature Request', 'Feature Request'),
        ('General', 'General'),
        ('Support', 'Support'),
    ]
    name = models.CharField(max_length=100)
    email = models.EmailField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
