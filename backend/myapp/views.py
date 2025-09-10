from rest_framework import generics, viewsets, permissions, status
from .models import (
    CustomUser, ImageHats, ImageDresses, ImageJackets, ImageHoodies,
    ImageShirts, ImageShoes, ImageSocks, ImageTrousers, ImageTshirts,
    UserProfile, ImageOpinion, KEYWORD_TO_SENTIMENT
)
from .serializers import (
    UserSerializer, ImageSerializer, ImageDressesSerializer,
    ImageHoodiesSerializer, ImageJacketsSerializer, ImageShirtsSerializer,
    ImageShoesSerializer, ImageSocksSerializer, ImageTrousersSerializer,
    ImageTshirtsSerializer, UserProfileSerializer, FashionableImageSerializer
)
from django.contrib.auth import authenticate
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.parsers import MultiPartParser, FormParser
from django.http import HttpResponseNotFound, JsonResponse
from django.shortcuts import get_object_or_404
from django.contrib.contenttypes.models import ContentType
import requests

# mapowanie kategorii na modele
IMAGE_TYPE_TO_MODEL = {
    'hats': ImageHats,
    'dresses': ImageDresses,
    'jackets': ImageJackets,
    'hoodies': ImageHoodies,
    'shirts': ImageShirts,
    'shoes': ImageShoes,
    'socks': ImageSocks,
    'trousers': ImageTrousers,
    'tshirts': ImageTshirts,
}


class CreateUserView(generics.CreateAPIView):
    model = CustomUser
    serializer_class = UserSerializer

    def post(self, request, *args, **kwargs):
        username = request.data.get('username')
        if CustomUser.objects.filter(username=username).exists():
            return Response({'error': 'Użytkownik o tej nazwie już istnieje'}, status=status.HTTP_400_BAD_REQUEST)
        return super().post(request, *args, **kwargs)


class LoginView(APIView):
    def post(self, request, *args, **kwargs):
        username = request.data.get('username')
        password = request.data.get('password')
        recaptcha_response = request.data.get('g-recaptcha-response')

        secret_key = '6LcqKKcpAAAAAOf2abiFzxCObIiseBVqxxyFV40G'
        recaptcha_verification_url = 'https://www.google.com/recaptcha/api/siteverify'
        data = {'secret': secret_key, 'response': recaptcha_response}
        verify_response = requests.post(recaptcha_verification_url, data=data)
        result = verify_response.json()

        if not result.get('success'):
            return Response({'error': 'Invalid reCAPTCHA. Please try again.'}, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(username=username, password=password)
        if user:
            return Response(UserSerializer(user).data)
        return Response({'error': 'Incorrect login credentials'}, status=status.HTTP_400_BAD_REQUEST)



class ImageHatsViewSet(viewsets.ModelViewSet):
    queryset = ImageHats.objects.all().order_by('id')
    serializer_class = ImageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ImageDressesViewSet(viewsets.ModelViewSet):
    queryset = ImageDresses.objects.all().order_by('id')
    serializer_class = ImageDressesSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ImageJacketsViewSet(viewsets.ModelViewSet):
    queryset = ImageJackets.objects.all().order_by('id')
    serializer_class = ImageJacketsSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ImageHoodiesViewSet(viewsets.ModelViewSet):
    queryset = ImageHoodies.objects.all().order_by('id')
    serializer_class = ImageHoodiesSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ImageShirtsViewSet(viewsets.ModelViewSet):
    queryset = ImageShirts.objects.all().order_by('id')
    serializer_class = ImageShirtsSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ImageShoesViewSet(viewsets.ModelViewSet):
    queryset = ImageShoes.objects.all().order_by('id')
    serializer_class = ImageShoesSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ImageSocksViewSet(viewsets.ModelViewSet):
    queryset = ImageSocks.objects.all().order_by('id')
    serializer_class = ImageSocksSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ImageTrousersViewSet(viewsets.ModelViewSet):
    queryset = ImageTrousers.objects.all().order_by('id')
    serializer_class = ImageTrousersSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ImageTshirtsViewSet(viewsets.ModelViewSet):
    queryset = ImageTshirts.objects.all().order_by('id')
    serializer_class = ImageTshirtsSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)



@api_view(['POST'])
@permission_classes([IsAuthenticated])
def set_opinion(request, image_id, image_type):
    model = IMAGE_TYPE_TO_MODEL.get(image_type)
    if not model:
        return JsonResponse({'error': 'Invalid image type'}, status=400)

    keyword = (request.data.get('keyword') or '').strip()
    if keyword not in KEYWORD_TO_SENTIMENT:
        return JsonResponse({'error': 'Invalid keyword'}, status=400)

    try:
        obj = model.objects.get(id=image_id)
    except model.DoesNotExist:
        return JsonResponse({'error': 'Image not found'}, status=404)

    ct = ContentType.objects.get_for_model(model)
    sentiment = KEYWORD_TO_SENTIMENT[keyword]

    ImageOpinion.objects.update_or_create(
        user=request.user, content_type=ct, object_id=obj.id,
        defaults={'keyword': keyword, 'sentiment': sentiment}
    )

    positive_count = ImageOpinion.objects.filter(content_type=ct, object_id=obj.id, sentiment='positive').count()
    negative_count = ImageOpinion.objects.filter(content_type=ct, object_id=obj.id, sentiment='negative').count()

    return JsonResponse({
        'user_keyword': keyword,
        'positive_count': positive_count,
        'negative_count': negative_count,
    })


# już nieaktywny mechanizm likeów i dislikeów
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def like_image(request, image_id, image_type):
    return handle_image_reaction(image_id, request.user, like=True, image_type=image_type)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def dislike_image(request, image_id, image_type):
    return handle_image_reaction(image_id, request.user, like=False, image_type=image_type)


def handle_image_reaction(image_id, user, like, image_type):
    model = IMAGE_TYPE_TO_MODEL.get(image_type)
    if not model:
        return JsonResponse({'error': 'Invalid image type'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        image = model.objects.get(id=image_id)
        if like:
            image.liked_by.add(user)
            if user in image.disliked_by.all():
                image.disliked_by.remove(user)
        else:
            image.disliked_by.add(user)
            if user in image.liked_by.all():
                image.liked_by.remove(user)
        image.save()
        return JsonResponse({'likes': image.likes, 'dislikes': image.dislikes}, status=status.HTTP_200_OK)
    except model.DoesNotExist:
        return JsonResponse({'error': 'Image not found'}, status=status.HTTP_404_NOT_FOUND)



@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
@parser_classes([MultiPartParser, FormParser])
def user_profile(request):
    if request.method == 'GET':
        profile, _ = UserProfile.objects.get_or_create(user=request.user)
        serializer = UserProfileSerializer(profile)
        return Response(serializer.data)

    elif request.method == 'POST':
        profile, _ = UserProfile.objects.get_or_create(user=request.user)
        serializer = UserProfileSerializer(profile, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def delete_image(request, pk, image_type):
    model = IMAGE_TYPE_TO_MODEL.get(image_type)
    if not model:
        return Response({'error': 'Invalid image type'}, status=status.HTTP_400_BAD_REQUEST)

    image = get_object_or_404(model, pk=pk)
    image.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['PUT'])
@permission_classes([IsAdminUser])
def update_image(request, pk, image_type):
    model = IMAGE_TYPE_TO_MODEL.get(image_type)
    if not model:
        return Response({'error': 'Invalid image type'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        image = model.objects.get(pk=pk)
    except model.DoesNotExist:
        return Response({'error': 'Image not found'}, status=status.HTTP_404_NOT_FOUND)

    title = request.data.get('title')
    description = request.data.get('description')

    if title is not None:
        image.title = title
    if description is not None:
        image.description = description

    image.save()

    serializer_class = {
        'tshirts': ImageTshirtsSerializer,
        'hats': ImageSerializer,
        'dresses': ImageDressesSerializer,
        'hoodies': ImageHoodiesSerializer,
        'jackets': ImageJacketsSerializer,
        'shirts': ImageShirtsSerializer,
        'shoes': ImageShoesSerializer,
        'socks': ImageSocksSerializer,
        'trousers': ImageTrousersSerializer,
    }.get(image_type)

    serializer = serializer_class(image, context={'request': request})
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def check_if_admin(request):
    return JsonResponse({'isAdmin': request.user.is_superuser})


@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def delete_user(request, user_id):
    try:
        user = CustomUser.objects.get(pk=user_id)
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
    except CustomUser.DoesNotExist:
        return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def list_users(request):
    users = CustomUser.objects.all()
    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)



@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def fashionable_images(request):
    models = [ImageHats, ImageDresses, ImageHoodies, ImageJackets, ImageShirts,
              ImageShoes, ImageSocks, ImageTrousers, ImageTshirts]

    results = []
    for model in models:
        ct = ContentType.objects.get_for_model(model)
        for obj in model.objects.all():
            pos = ImageOpinion.objects.filter(content_type=ct, object_id=obj.id, sentiment='positive').count()
            neg = ImageOpinion.objects.filter(content_type=ct, object_id=obj.id, sentiment='negative').count()
            if (pos - neg) >= 2:
                results.append(obj)

    serializer = FashionableImageSerializer(results, many=True, context={'request': request})
    return Response(serializer.data)



@api_view(['GET'])
def page_not_found(request, path):
    return HttpResponseNotFound('Strona o podanym adresie nie istnieje')
