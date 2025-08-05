from django import forms
from django_countries.fields import CountryField
from django_countries.widgets import CountrySelectWidget
from .models import Address
from dal import autocomplete
from .models import Country


# from django_countries.data  import COUNTRIES
# from django_countries.fields import countries

# PAYMENT_CHOICES = (
#     ('S', 'Stripe'),
#     ('P', 'PayPal')
# )

# def get_country_list():
#     return [(country.alpha_2, country.name) for country in pycountry.countries]

# COUNTRY_CHOICES = [
#     ('us', 'United States'),
#     ('ca', 'Canada'),
#     # Add more countries as needed...
# ]


class AddressForm(forms.ModelForm):
    country = forms.ModelChoiceField(
        queryset=Country.objects.all(),
        widget=autocomplete.ModelSelect2(url='country-autocomplete')
    )
    # country = forms.ChoiceField(choices=CountryField().flatchoices, widget=CountrySelectWidget(attrs={'class': 'custom-select d-block w-100'}))
    # country = CountryField().formfield() 
    # country= forms.ChoiceField(COUNTRIES.items())
    # country = forms.ChoiceField(choices=countries)
    class Meta:
        model = Address
        fields = ['first_name', 'last_name', 'street_address', 'apartment_address', 'city', 'zip', 'country','address_type', 'default']
        # widgets = {
        #     'country': autocomplete.ModelSelect2(url='country-autocomplete')
        # }

    # def __init__(self, *args, **kwargs):
    #     super(AddressForm, self).__init__(*args, **kwargs)
    #     # Spécifiez le widget CountrySelectWidget pour le champ country
    #     self.fields['country'].widget = CountrySelectWidget(attrs={'class': 'custom-select d-block w-100'})

    # shipping_address = forms.CharField(required=False)
    # shipping_address2 = forms.CharField(required=False)
    # shipping_country = forms.ChoiceField(
    #     choices=get_country_list(),
    #     required=False,
    #     widget=forms.Select(attrs={
    #         'class': 'custom-select d-block w-100',
    #     })
    # )
    # shipping_zip = forms.CharField(required=False)

    # billing_address = forms.CharField(required=False)
    # billing_address2 = forms.CharField(required=False)
    # billing_country = forms.ChoiceField(
    #     choices=get_country_list(),
    #     required=False,
    #     widget=forms.Select(attrs={
    #         'class': 'custom-select d-block w-100',
    #     })
    # )
    # billing_zip = forms.CharField(required=False)          

    # same_billing_address = forms.BooleanField(required=False)
    # set_default_shipping = forms.BooleanField(required=False)
    # use_default_shipping = forms.BooleanField(required=False)
    # set_default_billing = forms.BooleanField(required=False)
    # use_default_billing = forms.BooleanField(required=False)

    # payment_option = forms.ChoiceField(
    # widget=forms.RadioSelect, choices=PAYMENT_CHOICES)


class CouponForm(forms.Form):
    code = forms.CharField(widget=forms.TextInput(attrs={
        'class': 'form-control',
        'placeholder': 'Promo code',
        'aria-label': 'Recipient\'s username',
        'aria-describedby': 'basic-addon2'
    }))


class RefundForm(forms.Form):
    ref_code = forms.CharField()
    message = forms.CharField(widget=forms.Textarea(attrs={
        'rows': 4
    }))
    email = forms.EmailField()


class PaymentForm(forms.Form):
    stripeToken = forms.CharField(required=False)
    # save = forms.BooleanField(required=False)
    # use_default = forms.BooleanField(required=False)
