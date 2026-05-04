from django.test import TestCase
from .models import User, Team, Activity, Workout, Leaderboard

class ModelTests(TestCase):
    def test_team_creation(self):
        team = Team.objects.create(name='Test Team')
        self.assertEqual(str(team), 'Test Team')

    def test_user_creation(self):
        team = Team.objects.create(name='Test Team')
        user = User.objects.create(email='test@example.com', username='TestUser', team=team)
        self.assertEqual(str(user), 'TestUser')

    def test_activity_creation(self):
        team = Team.objects.create(name='Test Team')
        user = User.objects.create(email='test@example.com', username='TestUser', team=team)
        activity = Activity.objects.create(user=user, activity_type='Run', duration_minutes=30, date='2024-01-01')
        self.assertEqual(str(activity), 'TestUser - Run')

    def test_workout_creation(self):
        team = Team.objects.create(name='Test Team')
        workout = Workout.objects.create(name='Test Workout', suggested_for_team=team)
        self.assertEqual(str(workout), 'Test Workout')

    def test_leaderboard_creation(self):
        team = Team.objects.create(name='Test Team')
        leaderboard = Leaderboard.objects.create(team=team, points=10)
        self.assertEqual(str(leaderboard), 'Test Team - 10 pts')
