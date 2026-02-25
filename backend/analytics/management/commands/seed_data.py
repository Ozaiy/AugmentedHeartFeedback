import random
from datetime import timedelta
from django.core.management.base import BaseCommand
from django.utils import timezone
from analytics.models import Feedback


NAMES = [
    'Alice Johnson', 'Bob Smith', 'Carol White', 'David Lee', 'Eva Martinez',
    'Frank Brown', 'Grace Kim', 'Henry Wilson', 'Isla Turner', 'Jack Davis',
    'Karen Moore', 'Liam Taylor', 'Mia Anderson', 'Noah Thomas', 'Olivia Jackson',
]

EMAILS = [
    'alice@example.com', 'bob@example.com', 'carol@example.com', 'david@example.com',
    'eva@example.com', 'frank@example.com', 'grace@example.com', 'henry@example.com',
    'isla@example.com', 'jack@example.com', 'karen@example.com', 'liam@example.com',
    'mia@example.com', 'noah@example.com', 'olivia@example.com',
]

CATEGORIES = ['Bug Report', 'Feature Request', 'General', 'Support']

COMMENTS = {
    'Bug Report': [
        'The login button stops working after the third attempt.',
        'App crashes when uploading files larger than 10MB.',
        'Dark mode toggle does not persist after page refresh.',
        'Search results show duplicates on the second page.',
        'Email notifications are being sent twice for the same event.',
    ],
    'Feature Request': [
        'Would love a keyboard shortcut to quickly create new items.',
        'Please add CSV export for all data tables.',
        'A dark mode option would greatly improve usability at night.',
        'Allow bulk actions like delete and archive on the list view.',
        'Integration with Slack would be super helpful for team alerts.',
    ],
    'General': [
        'Really enjoying the new interface update, great work!',
        'The onboarding flow is very smooth and intuitive.',
        'Documentation is clear and easy to follow.',
        'Overall great product, keep it up!',
        'I shared this with my team and everyone loves it.',
    ],
    'Support': [
        'Having trouble resetting my password, please assist.',
        'My account dashboard shows incorrect data since yesterday.',
        'I cannot access the billing section of my account.',
        'Two-factor authentication is not accepting my code.',
        'Need help migrating data from the old system.',
    ],
}


class Command(BaseCommand):
    help = 'Seed the database with sample feedback entries'

    def handle(self, *args, **options):
        Feedback.objects.all().delete()

        now = timezone.now()
        records = []

        for i in range(50):
            days_ago = random.randint(0, 29)
            seconds_ago = random.randint(0, 86400)
            created = now - timedelta(days=days_ago, seconds=seconds_ago)

            idx = random.randint(0, len(NAMES) - 1)
            category = random.choice(CATEGORIES)
            comment = random.choice(COMMENTS[category])

            obj = Feedback(
                name=NAMES[idx],
                email=EMAILS[idx],
                category=category,
                comment=comment,
            )
            records.append((obj, created))

        # bulk_create then update created_at (auto_now_add can't be set directly)
        objs = Feedback.objects.bulk_create([r[0] for r in records])

        for obj, created_at in zip(objs, [r[1] for r in records]):
            Feedback.objects.filter(pk=obj.pk).update(created_at=created_at)

        self.stdout.write(
            self.style.SUCCESS(f'Successfully created {len(records)} feedback entries.')
        )
