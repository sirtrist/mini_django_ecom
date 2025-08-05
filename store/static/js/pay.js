let stripe;
let elements;
const form = document.querySelector('#address-form');

const configUrl = window.location.origin + '/config/';
fetch(configUrl)
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    stripe = Stripe(data.publicKey);
  });

async function initialize() {
  const response = await fetch("/create-payment-intent", {
    method: "POST",
    credentials: 'include',
    headers: { "Content-Type": "application/json" },
    // body: JSON.stringify({ userCookie }),
  });
  const { clientSecret } = await response.json();

  const appearance = {
    theme: 'flat',
    variables: {
      fontFamily: ' "Gill Sans", sans-serif',
      fontLineHeight: '1.5',
      borderRadius: '10px',
      colorBackground: '#F6F8FA',
      accessibleColorOnColorPrimary: '#262626'
    },
    rules: {
      // ...
    }
  };

  elements = stripe.elements({clientSecret, appearance});
  return elements;
}

initialize().then(elements => {
  const paymentElementOptions = {
    layout: "tabs",
  };

  const paymentElement = elements.create("payment", paymentElementOptions);
  paymentElement.mount("#payment-element");

  // Handle form submission
  
  form.addEventListener('submit', function(event) {
    event.preventDefault();
  
    // const clientSecret = 'your-client-secret'; // Replace with your client secret
  
    stripe.confirmCardPayment(elements, {
      payment_method: {
        card: paymentElement,
      },
    }).then(function(result) {
      if (result.error) {
        // Inform the user if there was an error
        const errorElement = document.querySelector('#card-errors');
        errorElement.textContent = result.error.message;
      } else {
        // The payment has been processed!
        if (result.paymentIntent.status === 'succeeded') {
          stripeTokenHandler(result.paymentIntent);
        }
      }
    });
  });
});


function stripeTokenHandler(paymentIntent) {
    console.log(paymentIntent + "paymentIntent");
    // Insert the paymentIntent ID into the form so it gets submitted to the server
    const hiddenInput = document.createElement('input');
    hiddenInput.setAttribute('type', 'hidden');
    hiddenInput.setAttribute('name', 'paymentIntentId');
    hiddenInput.setAttribute('value', paymentIntent.id);
    form.appendChild(hiddenInput);
  
    // Submit the form
    form.submit();
  }

// Fetches the payment intent status after payment submission
async function checkStatus() {
  const clientSecret = new URLSearchParams(window.location.search).get(
    "payment_intent_client_secret"
  );

  if (!clientSecret) {
    return;
  }

  const { paymentIntent } = await stripe.retrievePaymentIntent(clientSecret);

  switch (paymentIntent.status) {
    case "succeeded":
      showMessage("Payment succeeded!");
      break;
    case "processing":
      showMessage("Your payment is processing.");
      break;
    case "requires_payment_method":
      showMessage("Your payment was not successful, please try again.");
      break;
    default:
      showMessage("Something went wrong.");
      break;
  }
}
// ------- UI helpers -------

function showMessage(messageText) {
  const messageContainer = document.querySelector("#payment-message");

  messageContainer.classList.remove("hidden");
  messageContainer.textContent = messageText;
}
