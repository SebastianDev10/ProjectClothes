from rest_framework.test import APITestCase
from django.urls import reverse

class RegisterTests(APITestCase):
    def test_register_user(self):
        url = reverse('register')
        data = {
            "username": "test_user",
            "email": "test@example.com",
            "password": "TestPass123"
        }
        response = self.client.post(url, data, format='json')

        
        print("STATUS CODE:", response.status_code)
        print("RESPONSE DATA:", response.data)

        self.assertEqual(response.status_code, 201)
