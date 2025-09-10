from django.urls import path, include, re_path
from rest_framework.routers import DefaultRouter
from .views import CreateUserView, LoginView, ImageHatsViewSet, ImageDressesViewSet, ImageHoodiesViewSet, ImageJacketsViewSet, ImageShirtsViewSet, ImageShoesViewSet, ImageSocksViewSet, ImageTrousersViewSet, ImageTshirtsViewSet, like_image, dislike_image, user_profile, page_not_found, check_if_admin, delete_user, set_opinion, update_image
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from rest_framework import permissions
from . import views


schema_view = get_schema_view(
   openapi.Info(
      title="Dokumentacja Swagger",
      default_version='v1',
      description="Dokumentacja API dla projektu inżynierskiego",
   ),
   public=True,
   permission_classes=(permissions.AllowAny,),
)


router = DefaultRouter()
router.register(r'home', ImageHatsViewSet)
router.register(r'CategoryHats', ImageHatsViewSet)
router.register(r'CategoryDresses', ImageDressesViewSet)
router.register(r'CategoryHoodies', ImageHoodiesViewSet)
router.register(r'CategoryJackets', ImageJacketsViewSet)
router.register(r'CategoryShirts', ImageShirtsViewSet)
router.register(r'CategoryShoes', ImageShoesViewSet)
router.register(r'CategorySocks', ImageSocksViewSet)
router.register(r'CategoryTrousers', ImageTrousersViewSet)
router.register(r'CategoryTshirts', ImageTshirtsViewSet)


urlpatterns = [
    path('register/', CreateUserView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('', include(router.urls)),

    #path('api/like/<int:image_id>/', like_image, name='like_image'),  # Dodaj tę linię
    #path('api/dislike/<int:image_id>/', dislike_image, name='dislike_image'),
    path('like/hats/<int:image_id>/', like_image, {'image_type': 'hats'}, name='like-hats'),
    path('dislike/hats/<int:image_id>/', dislike_image, {'image_type': 'hats'}, name='dislike-hats'),
    path('like/dresses/<int:image_id>/', like_image, {'image_type': 'dresses'}, name='like-dresses'),
    path('dislike/dresses/<int:image_id>/', dislike_image, {'image_type': 'dresses'}, name='dislike-dresses'),
    path('like/hoodies/<int:image_id>/', like_image, {'image_type': 'hoodies'}, name='like-hoodies'),
    path('dislike/hoodies/<int:image_id>/', dislike_image, {'image_type': 'hoodies'}, name='dislike-hoodies'),
    path('like/jackets/<int:image_id>/', like_image, {'image_type': 'jackets'}, name='like-jackets'),
    path('dislike/jackets/<int:image_id>/', dislike_image, {'image_type': 'jackets'}, name='dislike-jackets'),
    path('like/shirts/<int:image_id>/', like_image, {'image_type': 'shirts'}, name='like-shirts'),
    path('dislike/shirts/<int:image_id>/', dislike_image, {'image_type': 'shirts'}, name='dislike-shirts'),
    path('like/shoes/<int:image_id>/', like_image, {'image_type': 'shoes'}, name='like-shoes'),
    path('dislike/shoes/<int:image_id>/', dislike_image, {'image_type': 'shoes'}, name='dislike-shoes'),
    path('like/socks/<int:image_id>/', like_image, {'image_type': 'socks'}, name='like-socks'),
    path('dislike/socks/<int:image_id>/', dislike_image, {'image_type': 'socks'}, name='dislike-socks'),
    path('like/trousers/<int:image_id>/', like_image, {'image_type': 'trousers'}, name='like-trousers'),
    path('dislike/trousers/<int:image_id>/', dislike_image, {'image_type': 'trousers'}, name='dislike-trousers'),
    path('like/tshirts/<int:image_id>/', like_image, {'image_type': 'tshirts'}, name='like-tshirts'),
    path('dislike/tshirts/<int:image_id>/', dislike_image, {'image_type': 'tshirts'}, name='dislike-tshirts'),

    path('opinion/<str:image_type>/<int:image_id>/', set_opinion, name='set-opinion'),

    path('delete_image/<int:pk>/<str:image_type>/', views.delete_image, name='delete_image'),

    path('UserProfile/', user_profile, name='user_profile'),

    path('api/check-admin/', check_if_admin, name='check-admin'),
    #path('update_image/<str:category>/<int:pk>/', update_image, name="update_image"),
    path('update_image/<int:pk>/<str:image_type>/', views.update_image, name='update_image'),



    path('api/users/<int:user_id>/delete/', views.delete_user, name='delete-user'),
    path('api/users/', views.list_users, name='list-users'),

    path('fashionable/', views.fashionable_images, name='fashionable-images'),

    re_path(r'^swagger(?P<format>\.json|\.yaml)$', schema_view.without_ui(cache_timeout=0), name='schema-json'),
    re_path(r'^swagger/$', schema_view.with_ui('swagger', cache_timeout=0), name='schema-swagger-ui'),
    re_path(r'^redoc/$', schema_view.with_ui('redoc', cache_timeout=0), name='schema-redoc'),
    #re_path(r'^(?P<path>.*)$', page_not_found),
]

