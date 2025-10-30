// Seletores
const cartIcon = document.getElementById('cart-icon');
const cart = document.getElementById('cart');
const closeCartBtn = document.querySelector('.close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const finalizarBtn = document.getElementById('finalizar-btn');
const checkoutForm = document.getElementById('checkout-form');

let cartItems = [];

// Abrir o carrinho
cartIcon.addEventListener('click', () => cart.classList.add('show'));

// Fechar o carrinho
closeCartBtn.addEventListener('click', () => cart.classList.remove('show'));

// Adicionar produtos ao carrinho
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', e => {
        const product = e.target.closest('.product');
        const name = product.dataset.name;
        const price = parseFloat(product.dataset.price);
        const img = product.querySelector('img').src;

        // Verifica se o produto já está no carrinho
        const existing = cartItems.find(item => item.name === name);
        if (existing) {
            existing.quantity++;
        } else {
            cartItems.push({ name, price, img, quantity: 1 });
        }

        updateCart();
    });
});

// Atualizar o carrinho
function updateCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cartItems.forEach((item, index) => {
        total += item.price * item.quantity;

        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-details">
                <p><strong>${item.name}</strong></p>
                <p>R$ ${item.price.toFixed(2)}</p>
                <div class="cart-item-controls">
                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    <input type="text" value="${item.quantity}" readonly>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                    <button onclick="removeItem(${index})" style="background:#e74c3c;">x</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = cartItems.length;
}

// Alterar quantidade
function changeQuantity(index, change) {
    cartItems[index].quantity += change;
    if (cartItems[index].quantity <= 0) {
        cartItems.splice(index, 1);
    }
    updateCart();
}

// Remover item
function removeItem(index) {
    cartItems.splice(index, 1);
    updateCart();
}

// Finalizar compra
finalizarBtn.addEventListener('click', () => {
    if (cartItems.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    checkoutForm.style.display = 'block';
});

// Enviar formulário
checkoutForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Compra finalizada com sucesso! Obrigado pela preferência. ');
    cartItems = [];
    updateCart();
    checkoutForm.reset();
    checkoutForm.style.display = 'none';
    cart.classList.remove('show');
});
