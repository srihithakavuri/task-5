document.addEventListener('DOMContentLoaded', function() {

  // Section Navigation
  window.showSection = function(id){
    document.querySelectorAll('section').forEach(sec => {
      sec.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Cart Logic
  let cart = [];
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotalElem = document.getElementById('cart-total');

  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      cart.push({name, price});
      alert(`${name} added to cart!`);
      updateCart();
    });
  });

  function updateCart(){
    if(cart.length === 0){
      cartItemsContainer.innerHTML = "<p>No items in cart.</p>";
      cartTotalElem.innerHTML = "<p>Total: $0.00</p>";
      return;
    }
    cartItemsContainer.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
      const div = document.createElement('div');
      div.innerText = `${item.name} - $${item.price.toFixed(2)}`;
      cartItemsContainer.appendChild(div);
      total += item.price;
    });
    cartTotalElem.innerHTML = `<p>Total: $${total.toFixed(2)}</p>`;
  }

  // Mock Login
  const loginForm = document.getElementById('login-form');
  if(loginForm){
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Login successful (mockup)!');
      loginForm.reset();
    });
  }

  // Mock Contact
  const contactForm = document.getElementById('contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Message sent successfully (mockup)!');
      contactForm.reset();
    });
  }

  // Mock Checkout
  const checkoutBtn = document.getElementById('checkout-btn');
  if(checkoutBtn){
    checkoutBtn.addEventListener('click', () => {
      if(cart.length === 0){
        alert('Cart is empty!');
        return;
      }
      alert('Proceeding to payment (mockup)!');
      cart = [];
      updateCart();
      showSection('home');
    });
  }

});
