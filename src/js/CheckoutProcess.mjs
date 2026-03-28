import ExternalServices from './ExternalServices.mjs';
import { getLocalStorage, setLocalStorage, alertMessage } from './utils.mjs';

const services = new ExternalServices();

export default class CheckoutProcess {
  constructor(key, outputSelector) {
    this.key = key;
    this.outputSelector = outputSelector;
    this.cart = [];
  }

  init() {
    this.cart = getLocalStorage(this.key) || [];
    this.calculateTotal();
  }

  calculateTotal() {
    const total = this.cart.reduce((sum, item) => sum + item.FinalPrice, 0);
    document.querySelector(this.outputSelector).textContent =
      `Order Total: $${total.toFixed(2)}`;
  }

  async checkout(form) {
    const formData = Object.fromEntries(new FormData(form));
    const data = {
      orderDate: new Date(),
      fname: formData.fname,
      lname: formData.lname,
      street: formData.street,
      city: formData.city,
      state: formData.state,
      zip: formData.zip,
      cardNumber: formData.cardNumber,
      expiration: formData.expiration,
      code: formData.code,
      items: this.cart,
      orderTotal: this.cart
        .reduce((sum, item) => sum + item.FinalPrice, 0)
        .toFixed(2),
    };

    try {
      await services.checkout(data);
      setLocalStorage('so-cart', []);
      window.location.assign('/checkout/success.html');
    } catch (err) {
      alertMessage(err.message?.message || 'An error occurred. Please try again.');
    }
  }
}
