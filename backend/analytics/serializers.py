from rest_framework import serializers
from .models import Feedback


class FeedbackSerializer(serializers.ModelSerializer):
    comment = serializers.CharField(max_length=2000)

    class Meta:
        model = Feedback
        fields = '__all__'

    def validate_category(self, value):
        valid = [c[0] for c in Feedback.CATEGORY_CHOICES]
        if value not in valid:
            raise serializers.ValidationError(
                f"Must be one of: {', '.join(valid)}"
            )
        return value
