// This is a public sample test API key.
// Don't submit any personally identifiable information in requests made with this key.
// Sign in to see your own test API key embedded in code samples.

let stripe;

const configUrl = window.location.origin + '/config/';
console.log(configUrl)
fetch(configUrl)
  .then(function(response) {
    console.log(response)
    return response.json();
  })
  .then(function(data) {
    console.log(data.publicKey)
    stripe = Stripe(data.publicKey);
  });

// const stripe = Stripe("pk_test_oKhSR5nslBRnBZpjO6KuzZeX");


// Get the cookie value

let elements;

initialize();
checkStatus();

document
  .querySelector("#address-form")
  .addEventListener("submit", handleSubmit);

// Fetches a payment intent and captures the client secret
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
    '.Block': {
      backgroundColor: 'var(--colorBackground)',
      boxShadow: 'none',
      padding: '12px'
    },
    '.Input': {
      padding: '12px'
    },
    '.Input:disabled, .Input--invalid:disabled': {
      color: 'lightgray'
    },
    '.Tab': {
      padding: '10px 12px 8px 12px',
      border: 'none'
    },
    '.Tab:hover': {
      border: 'none',
      boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.03), 0px 3px 7px rgba(18, 42, 66, 0.04)'
    },
    '.Tab--selected, .Tab--selected:focus, .Tab--selected:hover': {
      border: 'none',
      backgroundColor: '#fff',
      boxShadow: '0 0 0 1.5px var(--colorPrimaryText), 0px 1px 1px rgba(0, 0, 0, 0.03), 0px 3px 7px rgba(18, 42, 66, 0.04)'
    },
    '.Label': {
      fontWeight: '500'
    }
  }
};

  elements = stripe.elements({clientSecret, appearance});

  const paymentElementOptions = {
    layout: "tabs",
  };

  const paymentElement = elements.create("payment", paymentElementOptions);
  paymentElement.mount("#payment-element");
  
//   /////////////////////

  const expressCheckoutElement = elements.create(
      'expressCheckout',
    )
  expressCheckoutElement.mount('#checkout-container')
// //////////////////////
}

// async function handleSubmit(e) {
//   e.preventDefault();

//   stripe.createToken(?????).then(function(result) {
//     if (result.error) {
//       // Inform the user if there was an error
//       // var errorElement = document.getElementById('card-errors');
//       // errorElement.textContent = result.error.message;
//       console.log(result.error.message)
//     } else {
//       // Create a hidden input with the token and append it to the form
//       const input = document.createElement('input');
//       input.type = 'hidden';
//       input.name = 'stripeToken';
//       input.value = result.token.id;
//       form.appendChild(input);

//       // Submit the form
//       form.submit();
//     }
//   });
// };

async function handleSubmit(e) {
  e.preventDefault();

  const { error } = await stripe.confirmPayment({
    elements,
    confirmParams: {
      // Make sure to change this to your payment completion page
      return_url: window.location.origin + '/success_page/',
    },
  });

  
    // const form = document.querySelector('#address-form');
    // const input = document.createElement('input');
    // input.type = 'hidden';
    // input.name = 'stripeToken';
    // input.value = elements.token.id;
    // form.appendChild(input);
  

  // This point will only be reached if there is an immediate error when
  // confirming the payment. Otherwise, your customer will be redirected to
  // your `return_url`. For some payment methods like iDEAL, your customer will
  // be redirected to an intermediate site first to authorize the payment, then
  // redirected to the `return_url`.
  if (error.type === "card_error" || error.type === "validation_error") {
    showMessage(error.message);
  } else {
    showMessage("An unexpected error occurred.");
  }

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

  setTimeout(function () {
    messageContainer.classList.add("hidden");
    messageContainer.textContent = "";
  }, 4000);
}
