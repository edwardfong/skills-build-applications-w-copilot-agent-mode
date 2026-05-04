from django.core.management.base import BaseCommand
from octofit_tracker.models import Team, User, Activity, Workout, Leaderboard
from django.utils import timezone

class Command(BaseCommand):
    help = 'Populate the octofit_db database with test data'

    def handle(self, *args, **options):
        # Clear existing data
        Activity.objects.all().delete()
        Leaderboard.objects.all().delete()
        Workout.objects.all().delete()
        User.objects.all().delete()
        Team.objects.all().delete()

        # Create teams
        marvel = Team.objects.create(name='Marvel', description='Team Marvel Superheroes')
        dc = Team.objects.create(name='DC', description='Team DC Superheroes')

        # Create users
        users = [
            User(email='tony@stark.com', username='Iron Man', team=marvel, is_superhero=True),
            User(email='steve@rogers.com', username='Captain America', team=marvel, is_superhero=True),
            User(email='bruce@wayne.com', username='Batman', team=dc, is_superhero=True),
            User(email='clark@kent.com', username='Superman', team=dc, is_superhero=True),
        ]
        User.objects.bulk_create(users)

        # Create activities
        ironman = User.objects.get(username='Iron Man')
        batman = User.objects.get(username='Batman')
        Activity.objects.create(user=ironman, activity_type='Running', duration_minutes=30, date=timezone.now().date())
        Activity.objects.create(user=batman, activity_type='Cycling', duration_minutes=45, date=timezone.now().date())

        # Create workouts
        Workout.objects.create(name='Super Strength', description='Strength workout for superheroes', suggested_for_team=marvel)
        Workout.objects.create(name='Stealth Training', description='Stealth workout for superheroes', suggested_for_team=dc)

        # Create leaderboard
        Leaderboard.objects.create(team=marvel, points=100)
        Leaderboard.objects.create(team=dc, points=80)

        self.stdout.write(self.style.SUCCESS('octofit_db database populated with test data.'))
