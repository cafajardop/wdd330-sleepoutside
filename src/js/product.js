import { getLocalStorage, setLocalStorage, loadHeaderFooter, getParam, alertMessage } from './utils.mjs';
import ProductData from './ProductData.mjs';

loadHeaderFooter();

const dataSource = new ProductData();

function productTemplate(product) {
  return `<section class="product-detail">
    <h3>${product.Brand.Name}</h3>
    <h2 class="divider">${product.NameWithoutBrand}</h2>
    <img
      class="divider"
      src="${product.Images.PrimaryLarge}"
      alt="${product.Name}"
    />
    <p class="product-card__price">$${product.FinalPrice}</p>
    <p class="product__color">${product.Colors[0].ColorName}</p>
    <p class="product__description">${product.DescriptionHtmlSimple}</p>
    <div class="product-detail__add">
      <button id="addToCart" data-id="${product.Id}">Add to Cart</button>
    </div>
  </section>`;
}

function addProductToCart(product) {
  const cartItems = getLocalStorage('so-cart') || [];
  cartItems.push(product);
  setLocalStorage('so-cart', cartItems);
}

async function addToCartHandler(e) {
  const product = await dataSource.findProductById(e.target.dataset.id);
  addProductToCart(product);
  alertMessage(`${product.Name} added to cart!`, false);
}

async function renderProductDetail() {
  const productId = getParam('product');
  const product = await dataSource.findProductById(productId);
  document.querySelector('main').innerHTML = productTemplate(product);
  document.getElementById('addToCart').addEventListener('click', addToCartHandler);
}

renderProductDetail();
