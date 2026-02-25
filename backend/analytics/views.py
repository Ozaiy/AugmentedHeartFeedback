from django.db.models import Count
from django.db.models.functions import TruncDate
from django.utils import timezone
from datetime import timedelta
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Feedback
from .serializers import FeedbackSerializer


@api_view(['GET', 'POST'])
def feedback_list_create(request):
    if request.method == 'GET':
        feedback = Feedback.objects.all()
        serializer = FeedbackSerializer(feedback, many=True)
        return Response(serializer.data)

    serializer = FeedbackSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def feedback_delete(request, pk):
    try:
        feedback = Feedback.objects.get(pk=pk)
    except Feedback.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    feedback.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['GET'])
def feedback_summary(request):
    qs = Feedback.objects.all()
    total = qs.count()

    by_category = list(
        qs.values('category')
        .annotate(count=Count('id'))
        .order_by('-count')
    )

    now = timezone.now()
    thirty_days_ago = now - timedelta(days=29)
    over_time = list(
        qs.filter(created_at__gte=thirty_days_ago)
        .annotate(date=TruncDate('created_at'))
        .values('date')
        .annotate(count=Count('id'))
        .order_by('date')
    )
    over_time = [{'date': str(row['date']), 'count': row['count']} for row in over_time]

    seven_days_ago = now - timedelta(days=7)
    this_week = qs.filter(created_at__gte=seven_days_ago).count()

    top_category = by_category[0]['category'] if by_category else None

    return Response({
        'total': total,
        'by_category': by_category,
        'over_time': over_time,
        'this_week': this_week,
        'top_category': top_category,
    })
