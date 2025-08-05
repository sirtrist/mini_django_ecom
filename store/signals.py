# from django.db.models.signals import pre_save
# from django.dispatch import receiver
# from django.utils.text import slugify
# from .models import Item

# @receiver(pre_save, sender=Item)
# def create_slug(sender, instance, **kwargs):
#     if not instance.slug:  # Si le slug n'est pas déjà défini
#         instance.slug = slugify(instance.title)