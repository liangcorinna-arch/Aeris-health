# Project Walkthrough: Plain HTML, CSS, and JavaScript Version

This document explains the simplified version of the e-commerce product detail page.

This project is now designed so you can open `index.html` directly in the browser.

No Vite.

No React setup.

No `npm.cmd run dev`.

The goal is to help you understand the full product-detail-page logic using the web skills you already know: HTML, CSS, and some JavaScript.

## 1. Why We Changed The Project

The first version used React + Vite.

That is a common professional setup, but it adds extra things you do not need right now:

- npm dependencies
- Vite dev server
- JSX
- component imports
- build tooling

For your current goal, the most important thing is understanding the product page logic.

So this version uses:

```txt
index.html
style.css
script.js
```

This is the same kind of structure you are already familiar with.

## 2. How To Open The Project

Open this file:

```txt
index.html
```

You can double-click it or open it from your browser.

The browser loads:

```html
<link rel="stylesheet" href="style.css" />
<script src="script.js" defer></script>
```

That means:

- `index.html` gives the page structure
- `style.css` gives the visual design
- `script.js` gives the interactive behavior

## 3. The Main Files

```txt
index.html
```

The HTML structure of the product page.

```txt
style.css
```

The visual styling.

```txt
script.js
```

The product data, mock API, variant selection, quantity control, add-to-cart logic, and UI updates.

```txt
assets/product.svg
```

The product image shown on the page.

## 4. What The Page Needs To Do

The assignment asks for:

- product image
- product name
- product price
- stock status
- product description
- at least 2 variant dimensions
- variant selection
- price and stock updates
- quantity control
- disabled quantity increase at stock limit
- disabled add-to-cart when out of stock
- add-to-cart success message
- cart count update
- add-to-cart failure message
- loading state
- product API error state

This plain JavaScript version still includes all of that.

## 5. HTML: Page Structure

The HTML file creates the visible areas of the page.

The top section has the page title and cart count:

```html
<header class="top-bar">
  <strong>Product Detail</strong>
  <div class="cart-pill" id="cart-count">Cart: 0</div>
</header>
```

The important part is:

```html
id="cart-count"
```

JavaScript uses this ID to update the cart count later.

## 6. Loading And Error Sections

The page has a loading section:

```html
<section class="status-panel" id="loading-state">
  Loading product...
</section>
```

It also has an error section:

```html
<section class="status-panel error-state hidden" id="error-state">
  Sorry, we could not load this product. Please try again later.
</section>
```

The error section starts with the class:

```txt
hidden
```

That means it is invisible at first.

JavaScript decides which section to show.

## 7. Product Page Section

The main product page starts hidden:

```html
<section class="product-layout hidden" id="product-page">
```

At first, the page shows loading.

After the mock API returns product data, JavaScript hides loading and shows the product page.

## 8. Product Fields

These elements start empty:

```html
<p class="eyebrow" id="product-id"></p>
<h1 id="product-name"></h1>
<p class="description" id="product-description"></p>
<span class="price" id="product-price"></span>
<span class="stock" id="stock-status"></span>
```

JavaScript fills them in after loading product data.

For example:

```js
elements.productName.textContent = state.product.name
```

## 9. Variant Areas

The color buttons go here:

```html
<div class="variant-options" id="color-options"></div>
```

The size buttons go here:

```html
<div class="variant-options" id="size-options"></div>
```

The HTML does not hard-code the buttons.

JavaScript creates them from the product data.

That is better because the UI follows the data.

## 10. Quantity Controls

The quantity controls are:

```html
<button type="button" id="decrease-quantity">-</button>
<span id="quantity-value">1</span>
<button type="button" id="increase-quantity">+</button>
```

JavaScript controls:

- the current quantity
- whether minus is disabled
- whether plus is disabled

## 11. Add To Cart Button

The Add to Cart button is:

```html
<button class="add-to-cart" type="button" id="add-to-cart">
  Add to Cart
</button>
```

JavaScript disables it when the selected SKU is out of stock.

## 12. Feedback Message

The feedback message is:

```html
<p class="feedback hidden" id="feedback-message" role="status"></p>
```

It starts hidden.

After add-to-cart, JavaScript turns it into either:

```txt
success message
```

or:

```txt
error message
```

## 13. CSS: The Hidden Class

This class is very important:

```css
.hidden {
  display: none !important;
}
```

JavaScript adds and removes this class to show or hide parts of the page.

For example:

```js
elements.loadingState.classList.add('hidden')
elements.productPage.classList.remove('hidden')
```

That means:

```txt
hide loading
show product page
```

## 14. JavaScript: Product Data

At the top of `script.js`, there is a product object:

```js
const product = {
  productId: 'P001',
  name: 'Nova Mini Console',
  description: '...',
  images: ['assets/product.svg'],
  variants: [...]
}
```

This is our fake backend data.

The assignment says the product detail API response should include:

- productId
- name
- description
- images
- variants

This object includes all of those.

## 15. JavaScript: Variants And SKUs

The product has four variants:

```txt
Black + 128GB = SKU-BLK-128, price 1299, stock 10
Black + 256GB = SKU-BLK-256, price 1499, stock 0
White + 128GB = SKU-WHT-128, price 1329, stock 5
White + 256GB = SKU-WHT-256, price 1549, stock 8
```

This gives us two variant dimensions:

```txt
Color
Size
```

It also gives us one out-of-stock option:

```txt
Black + 256GB
```

## 16. JavaScript: State

The app keeps track of changing values in this object:

```js
const state = {
  product: null,
  selectedColor: '',
  selectedSize: '',
  quantity: 1,
  isAdding: false,
}
```

This is the plain JavaScript version of "state".

It remembers:

- loaded product data
- selected color
- selected size
- selected quantity
- whether add-to-cart is currently running

## 17. JavaScript: Finding HTML Elements

This object stores references to HTML elements:

```js
const elements = {
  loadingState: document.querySelector('#loading-state'),
  productPage: document.querySelector('#product-page'),
  cartCount: document.querySelector('#cart-count'),
  ...
}
```

Instead of repeatedly writing:

```js
document.querySelector('#product-name')
```

we store it once and reuse it.

## 18. Mock API: wait

This helper creates a delay:

```js
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}
```

Why do we need it?

Because real APIs take time.

The assignment requires a loading state.

So our mock API waits a little before returning data.

## 19. Mock API: getProductDetail

This function simulates:

```txt
GET /api/product/:productId
```

Code:

```js
async function getProductDetail(productId) {
  await wait(650)

  if (productId !== product.productId) {
    throw new Error('Product not found')
  }

  return product
}
```

Step by step:

1. Wait 650ms.
2. Check the product ID.
3. Return product data if correct.
4. Throw an error if not correct.

## 20. Mock API: addToCart

This function simulates:

```txt
POST /api/cart
```

It receives:

```js
{
  productId,
  skuId,
  quantity
}
```

It checks:

- Does the SKU exist?
- Is the SKU out of stock?
- Is the requested quantity greater than stock?

If something is wrong, it returns:

```js
{
  success: false,
  message: '...'
}
```

If everything is fine, it returns:

```js
{
  success: true,
  cartCount
}
```

## 21. Finding The Selected SKU

This is the key function:

```js
function getSelectedSku() {
  return state.product.variants.find((variant) => {
    return variant.color === state.selectedColor && variant.size === state.selectedSize
  })
}
```

It finds the variant matching the selected color and selected size.

Example:

```txt
selectedColor = Black
selectedSize = 256GB
```

The matching SKU is:

```txt
SKU-BLK-256
```

That SKU has:

```txt
price 1499
stock 0
```

So the page shows:

```txt
$1,499
Out of stock
```

## 22. Creating Variant Buttons

This function creates color or size buttons:

```js
function renderVariantButtons(container, options, selectedValue, onSelect) {
  container.innerHTML = ''

  options.forEach((option) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = option
    ...
    container.appendChild(button)
  })
}
```

It receives:

- where to put the buttons
- which options to show
- which option is currently selected
- what to do when a button is clicked

This function is reused for both:

```txt
Color
Size
```

## 23. Updating Price, Stock, Quantity, And Buttons

This function updates the changing part of the UI:

```js
function renderPurchaseState() {
  const selectedSku = getSelectedSku()
  const isOutOfStock = selectedSku.stock === 0
  ...
}
```

It updates:

- price
- stock status
- quantity text
- max quantity text
- disabled state of minus button
- disabled state of plus button
- disabled state of Add to Cart button
- selected variant button styling

This is the function that keeps the page in sync with the selected SKU.

## 24. Quantity Rules

Minus button:

```js
elements.decreaseQuantity.disabled = state.quantity <= 1 || isOutOfStock
```

This means minus is disabled if:

- quantity is already 1
- or selected SKU is out of stock

Plus button:

```js
elements.increaseQuantity.disabled =
  isOutOfStock || state.quantity >= selectedSku.stock
```

This means plus is disabled if:

- selected SKU is out of stock
- or quantity has reached available stock

## 25. Add To Cart Rules

Add to Cart is disabled here:

```js
elements.addToCart.disabled = isOutOfStock || state.isAdding
```

This means the button is disabled if:

- selected SKU is out of stock
- or an add-to-cart request is already running

## 26. Add To Cart Flow

When the user clicks Add to Cart:

```js
elements.addToCart.addEventListener('click', handleAddToCart)
```

This runs:

```js
async function handleAddToCart() {
  ...
}
```

Step by step:

1. Get selected SKU.
2. Set `isAdding` to true.
3. Clear old feedback.
4. Call the mock add-to-cart API.
5. If API fails, show error message.
6. If API succeeds, update cart count.
7. Show success message.
8. Set `isAdding` back to false.

## 27. Starting The App

At the bottom of the file:

```js
startApp()
```

This starts everything.

The function:

```js
async function startApp() {
  setupEvents()

  try {
    const productDetail = await getProductDetail('P001')
    ...
  } catch {
    showErrorPage()
  }
}
```

It:

1. Sets up button click events.
2. Loads product data.
3. Saves product data into state.
4. Sets the default selected color and size.
5. Renders product details.
6. Renders purchase state.
7. Shows the product page.
8. Shows the error page if loading fails.

## 28. How To Test The Page

Open `index.html`.

Then test these cases.

### Product display

You should see:

- image
- name
- description
- price
- stock
- color buttons
- size buttons
- quantity controls
- Add to Cart button

### Variant price and stock update

Click:

```txt
Black
256GB
```

You should see:

```txt
$1,499
Out of stock
```

Click:

```txt
White
256GB
```

You should see:

```txt
$1,549
8 in stock
```

### Out of stock

Choose:

```txt
Black
256GB
```

Add to Cart should be disabled.

### Quantity maximum

Choose:

```txt
White
128GB
```

This SKU has stock 5.

Click plus until quantity reaches 5.

The plus button should become disabled.

### Add to cart success

Choose an in-stock SKU.

Click Add to Cart.

You should see a success message and cart count should increase.

## 29. What To Copy First

If you want to rebuild this step by step, copy in this order:

1. Basic `index.html`
2. Link `style.css`
3. Link `script.js`
4. Add product layout HTML
5. Add CSS styles
6. Add product data in JavaScript
7. Add mock API functions
8. Add state object
9. Add render functions
10. Add event listeners
11. Add add-to-cart logic

This order will make the project feel much less mysterious.

