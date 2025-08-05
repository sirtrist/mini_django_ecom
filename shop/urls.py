"""
URL configuration for shop project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include, re_path
from django.conf.urls.static import static
from django.conf import settings

from store import views as vs

urlpatterns = [
    re_path(r'^success_page/?$', vs.success_page, name='success_page'), # fonction avec ou sans le / à la fin
    path('fail_page', vs.fail_page, name='fail_page'),
    re_path(r'^config/?$', vs.config, name='config'),
    re_path(r'^create-payment-intent/?$', vs.create_payment, name='create_payment'),
    re_path(r'^.well-known/apple-developer-merchantid-domain-association/?$', vs.apple_file, name='apple_file'),

    re_path(
        r'^country-autocomplete/$',
        vs.CountryAutocomplete.as_view(),
        name='country-autocomplete',
    ),


    path('', vs.HomeView.as_view(), name='home'),
    path('checkout/', vs.pay.as_view(), name='checkout'),
    path('payment/<payment_option>/', vs.PaymentView.as_view(), name='payment'),
    path('order-summary/', vs.OrderSummaryView.as_view(), name='order-summary'),
    path('product/<slug>/', vs.ItemDetailView.as_view(), name='product'),
    path('add-to-cart/<slug>/', vs.add_to_cart, name='add-to-cart'),
    path('add-coupon/', vs.AddCouponView.as_view(), name='add-coupon'),
    path('remove-from-cart/<slug>/', vs.remove_from_cart, name='remove-from-cart'),
    path('remove-item-from-cart/<slug>/', vs.remove_single_item_from_cart, name='remove-single-item-from-cart'),
    path('request-refund/', vs.RequestRefundView.as_view(), name='request-refund'),
    path('accounts/', include('allauth.socialaccount.urls')),
    path('accounts/', include('allauth.urls')),
    path('admin/', admin.site.urls),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)