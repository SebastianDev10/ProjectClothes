from rest_framework import serializers
from .models import CustomUser, ImageHats, ImageDresses, ImageHoodies, ImageJackets, ImageShirts, ImageShoes, ImageSocks, ImageTrousers, ImageTshirts, UserProfile, ImageOpinion, POSITIVE_KEYWORDS, NEGATIVE_KEYWORDS
from django.contrib.contenttypes.models import ContentType


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ('id', 'username', 'email', 'password')
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = CustomUser.objects.create_user(**validated_data)
        return user

class BaseImageSerializer(serializers.ModelSerializer):
    positive_count = serializers.SerializerMethodField()
    negative_count = serializers.SerializerMethodField()
    user_keyword = serializers.SerializerMethodField()  

    class Meta:
        model = None
        fields = ['id', 'title', 'description', 'image', 'user',
                  'positive_count', 'negative_count', 'user_keyword']
        read_only_fields = ['user']

    def _ct_and_id(self, obj):
        return ContentType.objects.get_for_model(obj.__class__), obj.id

    def get_positive_count(self, obj):
        ct, oid = self._ct_and_id(obj)
        return ImageOpinion.objects.filter(content_type=ct, object_id=oid, sentiment='positive').count()

    def get_negative_count(self, obj):
        ct, oid = self._ct_and_id(obj)
        return ImageOpinion.objects.filter(content_type=ct, object_id=oid, sentiment='negative').count()

    def get_user_keyword(self, obj):
        request = self.context.get('request')
        if not request or not request.user or not request.user.is_authenticated:
            return None
        ct, oid = self._ct_and_id(obj)
        opinion = ImageOpinion.objects.filter(content_type=ct, object_id=oid, user=request.user).first()
        return opinion.keyword if opinion else None

    def create(self, validated_data):
        return self.Meta.model.objects.create(**validated_data)


class ImageSerializer(BaseImageSerializer):
    class Meta(BaseImageSerializer.Meta):
        model = ImageHats

class ImageDressesSerializer(BaseImageSerializer):
    class Meta(BaseImageSerializer.Meta):
        model = ImageDresses

class ImageHoodiesSerializer(BaseImageSerializer):
    class Meta(BaseImageSerializer.Meta):
        model = ImageHoodies

class ImageJacketsSerializer(BaseImageSerializer):
    class Meta(BaseImageSerializer.Meta):
        model = ImageJackets

class ImageShirtsSerializer(BaseImageSerializer):
    class Meta(BaseImageSerializer.Meta):
        model = ImageShirts

class ImageShoesSerializer(BaseImageSerializer):
    class Meta(BaseImageSerializer.Meta):
        model = ImageShoes

class ImageSocksSerializer(BaseImageSerializer):
    class Meta(BaseImageSerializer.Meta):
        model = ImageSocks

class ImageTrousersSerializer(BaseImageSerializer):
    class Meta(BaseImageSerializer.Meta):
        model = ImageTrousers

class ImageTshirtsSerializer(BaseImageSerializer):
    class Meta(BaseImageSerializer.Meta):
        model = ImageTshirts

class FashionableImageSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(use_url=True)
    positive_count = serializers.SerializerMethodField()
    negative_count = serializers.SerializerMethodField()

    class Meta:
        model = ImageTshirts  
        fields = ['id', 'title', 'description', 'image', 'user', 'positive_count', 'negative_count']

    def _ct_and_id(self, obj):
        return ContentType.objects.get_for_model(obj.__class__), obj.id

    def get_positive_count(self, obj):
        ct, oid = self._ct_and_id(obj)
        return ImageOpinion.objects.filter(content_type=ct, object_id=oid, sentiment='positive').count()

    def get_negative_count(self, obj):
        ct, oid = self._ct_and_id(obj)
        return ImageOpinion.objects.filter(content_type=ct, object_id=oid, sentiment='negative').count()


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ('first_name', 'last_name', 'bio', 'address', 'avatar', 'phone_number')
