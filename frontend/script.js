const product = {
  productId: 'P001',
  name: 'Nova Mini Console',
  description:
    'A compact entertainment console with fast storage, quiet cooling, and a travel-ready package. Choose the color and storage size that fits your setup.',
  images: ['assets/product.svg'],
  variants: [
    {
      skuId: 'SKU-BLK-128',
      color: 'Black',
      size: '128GB',
      price: 1299,
      stock: 10,
    },
    {
      skuId: 'SKU-BLK-256',
      color: 'Black',
      size: '256GB',
      price: 1499,
      stock: 0,
    },
    {
      skuId: 'SKU-WHT-128',
      color: 'White',
      size: '128GB',
      price: 1329,
      stock: 5,
    },
    {
      skuId: 'SKU-WHT-256',
      color: 'White',
      size: '256GB',
      price: 1549,
      stock: 8,
    },
  ],
}

let cartCount = 0

const state = {
  product: null,
  selectedColor: '',
  selectedSize: '',
  quantity: 1,
  isAdding: false,
}

const elements = {
  loadingState: document.querySelector('#loading-state'),
  errorState: document.querySelector('#error-state'),
  productPage: document.querySelector('#product-page'),
  cartCount: document.querySelector('#cart-count'),
  productImage: document.querySelector('#product-image'),
  productId: document.querySelector('#product-id'),
  productName: document.querySelector('#product-name'),
  productDescription: document.querySelector('#product-description'),
  productPrice: document.querySelector('#product-price'),
  stockStatus: document.querySelector('#stock-status'),
  colorOptions: document.querySelector('#color-options'),
  sizeOptions: document.querySelector('#size-options'),
  decreaseQuantity: document.querySelector('#decrease-quantity'),
  increaseQuantity: document.querySelector('#increase-quantity'),
  quantityValue: document.querySelector('#quantity-value'),
  quantityMax: document.querySelector('#quantity-max'),
  addToCart: document.querySelector('#add-to-cart'),
  feedbackMessage: document.querySelector('#feedback-message'),
}

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

async function getProductDetail(productId) {
  await wait(650)

  if (productId !== product.productId) {
    throw new Error('Product not found')
  }

  return product
}

async function addToCart({ productId, skuId, quantity }) {
  await wait(500)

  const selectedSku = product.variants.find((variant) => {
    return variant.skuId === skuId && product.productId === productId
  })

  if (!selectedSku) {
    return {
      success: false,
      message: 'Selected product option is no longer available.',
    }
  }

  if (selectedSku.stock === 0) {
    return {
      success: false,
      message: 'This option is currently out of stock.',
    }
  }

  if (quantity > selectedSku.stock) {
    return {
      success: false,
      message: 'Insufficient stock for the selected option.',
    }
  }

  cartCount += quantity

  return {
    success: true,
    cartCount,
  }
}

function getUniqueValues(key) {
  const values = state.product.variants.map((variant) => variant[key])

  return [...new Set(values)]
}

function getSelectedSku() {
  return state.product.variants.find((variant) => {
    return variant.color === state.selectedColor && variant.size === state.selectedSize
  })
}

function formatPrice(price) {
  return `$${price.toLocaleString()}`
}

function showFeedback(type, message) {
  elements.feedbackMessage.textContent = message
  elements.feedbackMessage.className = `feedback ${type}`
  elements.feedbackMessage.classList.remove('hidden')
}

function clearFeedback() {
  elements.feedbackMessage.textContent = ''
  elements.feedbackMessage.className = 'feedback hidden'
}

function renderVariantButtons(container, options, selectedValue, onSelect) {
  container.innerHTML = ''

  options.forEach((option) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = option
    button.className =
      option === selectedValue ? 'variant-option selected' : 'variant-option'

    button.addEventListener('click', () => {
      onSelect(option)
    })

    container.appendChild(button)
  })
}

function renderProductDetails() {
  elements.productImage.src = state.product.images[0]
  elements.productImage.alt = state.product.name
  elements.productId.textContent = state.product.productId
  elements.productName.textContent = state.product.name
  elements.productDescription.textContent = state.product.description
}

function renderPurchaseState() {
  const selectedSku = getSelectedSku()
  const isOutOfStock = selectedSku.stock === 0

  elements.productPrice.textContent = formatPrice(selectedSku.price)
  elements.stockStatus.textContent = isOutOfStock
    ? 'Out of stock'
    : `${selectedSku.stock} in stock`
  elements.stockStatus.className = isOutOfStock ? 'stock out' : 'stock'

  elements.quantityValue.textContent = isOutOfStock ? '0' : state.quantity
  elements.quantityMax.textContent = `Max: ${selectedSku.stock}`

  elements.decreaseQuantity.disabled = state.quantity <= 1 || isOutOfStock
  elements.increaseQuantity.disabled =
    isOutOfStock || state.quantity >= selectedSku.stock
  elements.addToCart.disabled = isOutOfStock || state.isAdding
  elements.addToCart.textContent = state.isAdding ? 'Adding...' : 'Add to Cart'

  renderVariantButtons(
    elements.colorOptions,
    getUniqueValues('color'),
    state.selectedColor,
    (color) => {
      state.selectedColor = color
      state.quantity = 1
      clearFeedback()
      renderPurchaseState()
    },
  )

  renderVariantButtons(
    elements.sizeOptions,
    getUniqueValues('size'),
    state.selectedSize,
    (size) => {
      state.selectedSize = size
      state.quantity = 1
      clearFeedback()
      renderPurchaseState()
    },
  )
}

function showProductPage() {
  elements.loadingState.classList.add('hidden')
  elements.errorState.classList.add('hidden')
  elements.productPage.classList.remove('hidden')
}

function showErrorPage() {
  elements.loadingState.classList.add('hidden')
  elements.productPage.classList.add('hidden')
  elements.errorState.classList.remove('hidden')
}

async function handleAddToCart() {
  const selectedSku = getSelectedSku()

  state.isAdding = true
  clearFeedback()
  renderPurchaseState()

  try {
    const response = await addToCart({
      productId: state.product.productId,
      skuId: selectedSku.skuId,
      quantity: state.quantity,
    })

    if (!response.success) {
      showFeedback('error', response.message)
      return
    }

    elements.cartCount.textContent = `Cart: ${response.cartCount}`
    showFeedback(
      'success',
      `${state.quantity} item${state.quantity > 1 ? 's' : ''} added to cart.`,
    )
  } catch {
    showFeedback(
      'error',
      'Something went wrong while adding to cart. Please try again.',
    )
  } finally {
    state.isAdding = false
    renderPurchaseState()
  }
}

function setupEvents() {
  elements.decreaseQuantity.addEventListener('click', () => {
    state.quantity = Math.max(state.quantity - 1, 1)
    clearFeedback()
    renderPurchaseState()
  })

  elements.increaseQuantity.addEventListener('click', () => {
    const selectedSku = getSelectedSku()

    state.quantity = Math.min(state.quantity + 1, selectedSku.stock)
    clearFeedback()
    renderPurchaseState()
  })

  elements.addToCart.addEventListener('click', handleAddToCart)
}

async function startApp() {
  setupEvents()

  try {
    const productDetail = await getProductDetail('P001')

    state.product = productDetail
    state.selectedColor = productDetail.variants[0].color
    state.selectedSize = productDetail.variants[0].size
    state.quantity = 1

    renderProductDetails()
    renderPurchaseState()
    showProductPage()
  } catch {
    showErrorPage()
  }
}

startApp()
