// ===== LOADING SCREEN =====
window.addEventListener("load", () => {
  const loadingScreen = document.getElementById("loading-screen")
  setTimeout(() => {
    loadingScreen.classList.add("hidden")
  }, 1000)
})

// ===== NAVBAR =====
const navbar = document.getElementById("navbar")
const hamburgerMenu = document.getElementById("hamburger-menu")
const navbarNav = document.getElementById("navbar-nav")
const navLinks = document.querySelectorAll(".nav-link")

// Navbar scroll effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Hamburger menu toggle
hamburgerMenu.addEventListener("click", (e) => {
  e.preventDefault()
  navbarNav.classList.toggle("active")
})

// Close navbar when clicking outside
document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target)) {
    navbarNav.classList.remove("active")
  }
})

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]")

window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight
    const sectionTop = section.offsetTop - 100
    const sectionId = section.getAttribute("id")

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active")
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active")
        }
      })
    }
  })
})

// Smooth scroll for nav links
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    navbarNav.classList.remove("active")
  })
})

// ===== SEARCH FORM =====
const searchButton = document.getElementById("search-button")
const searchForm = document.getElementById("search-form")
const searchBox = document.getElementById("search-box")

searchButton.addEventListener("click", (e) => {
  e.preventDefault()
  searchForm.classList.toggle("active")
  searchBox.focus()
})

// Search functionality
searchBox.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase()
  const menuCards = document.querySelectorAll(".menu-card")

  menuCards.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase()
    const description = card.querySelector("p").textContent.toLowerCase()

    if (title.includes(searchTerm) || description.includes(searchTerm)) {
      card.style.display = "block"
      setTimeout(() => {
        card.classList.remove("hide")
      }, 10)
    } else {
      card.classList.add("hide")
    }
  })
})

// Close search when clicking outside
document.addEventListener("click", (e) => {
  if (!searchForm.contains(e.target) && !searchButton.contains(e.target)) {
    searchForm.classList.remove("active")
  }
})

// ===== SHOPPING CART =====
const shoppingCartButton = document.getElementById("shopping-cart-button")
const shoppingCart = document.getElementById("shopping-cart")
const closeCart = document.getElementById("close-cart")
const cartItems = document.getElementById("cart-items")
const cartCount = document.getElementById("cart-count")
const totalPrice = document.getElementById("total-price")

let cart = []

// Toggle shopping cart
shoppingCartButton.addEventListener("click", (e) => {
  e.preventDefault()
  shoppingCart.classList.toggle("active")
})

closeCart.addEventListener("click", () => {
  shoppingCart.classList.remove("active")
})

// Close cart when clicking outside
document.addEventListener("click", (e) => {
  if (!shoppingCart.contains(e.target) && !shoppingCartButton.contains(e.target)) {
    shoppingCart.classList.remove("active")
  }
})

// Add to cart functionality
const addToCartButtons = document.querySelectorAll(".add-to-cart")

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.getAttribute("data-name")
    const price = Number.parseInt(button.getAttribute("data-price"))
    const image = button.getAttribute("data-image")

    addToCart(name, price, image)

    // Animation feedback
    button.style.transform = "scale(0.9)"
    setTimeout(() => {
      button.style.transform = "scale(1)"
    }, 200)
  })
})

function addToCart(name, price, image) {
  const existingItem = cart.find((item) => item.name === name)

  if (existingItem) {
    existingItem.quantity++
  } else {
    cart.push({
      name,
      price,
      image,
      quantity: 1,
    })
  }

  updateCart()
  showNotification("Item ditambahkan ke keranjang!")
}

function updateCart() {
  cartItems.innerHTML = ""

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Keranjang kosong</p>'
    cartCount.textContent = "0"
    totalPrice.textContent = "Rp 0"
    return
  }

  let total = 0
  let itemCount = 0

  cart.forEach((item, index) => {
    total += item.price * item.quantity
    itemCount += item.quantity

    const cartItem = document.createElement("div")
    cartItem.className = "cart-item"
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p class="cart-item-price">Rp ${item.price.toLocaleString("id-ID")}</p>
        <div class="cart-item-quantity">
          <button class="quantity-btn minus" data-index="${index}">
            <i class="feather-icon" data-feather="minus"></i>
          </button>
          <span>${item.quantity}</span>
          <button class="quantity-btn plus" data-index="${index}">
            <i class="feather-icon" data-feather="plus"></i>
          </button>
        </div>
      </div>
      <button class="remove-item" data-index="${index}">
        <i class="feather-icon" data-feather="trash-2"></i>
      </button>
    `

    cartItems.appendChild(cartItem)
  })

  // Update totals
  cartCount.textContent = itemCount
  totalPrice.textContent = `Rp ${total.toLocaleString("id-ID")}`

  // Reinitialize feather icons
  reinitializeFeatherIcons()

  // Add event listeners for quantity buttons
  document.querySelectorAll(".quantity-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = Number.parseInt(btn.getAttribute("data-index"))
      if (btn.classList.contains("plus")) {
        cart[index].quantity++
      } else if (btn.classList.contains("minus")) {
        if (cart[index].quantity > 1) {
          cart[index].quantity--
        } else {
          cart.splice(index, 1)
        }
      }
      updateCart()
    })
  })

  // Add event listeners for remove buttons
  document.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number.parseInt(btn.getAttribute("data-index"))
      cart.splice(index, 1)
      updateCart()
      showNotification("Item dihapus dari keranjang")
    })
  })
}

// Checkout
document.querySelector(".checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    showNotification("Keranjang masih kosong!")
    return
  }

  showNotification("Terima kasih! Pesanan Anda sedang diproses.")
  cart = []
  updateCart()
  shoppingCart.classList.remove("active")
})

// ===== MENU FILTER =====
const filterButtons = document.querySelectorAll(".filter-btn")
const menuCards = document.querySelectorAll(".menu-card")

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"))
    button.classList.add("active")

    const filter = button.getAttribute("data-filter")

    menuCards.forEach((card) => {
      const category = card.getAttribute("data-category")

      if (filter === "all" || category === filter) {
        card.style.display = "block"
        setTimeout(() => {
          card.classList.remove("hide")
        }, 10)
      } else {
        card.classList.add("hide")
        setTimeout(() => {
          if (card.classList.contains("hide")) {
            card.style.display = "none"
          }
        }, 300)
      }
    })
  })
})

// ===== MENU DETAIL MODAL =====
const modal = document.getElementById("menu-modal")
const modalClose = document.getElementById("modal-close")
const modalOverlay = document.querySelector(".modal-overlay")
const quickViewButtons = document.querySelectorAll(".quick-view")

const menuData = {
  carbonara: {
    title: "Spaghetti Carbonara",
    description:
      "Pasta klasik Italia dengan saus krim lembut, bacon renyah yang dipanggang sempurna, dan taburan keju parmesan premium. Dimasak dengan teknik tradisional untuk menghasilkan tekstur yang creamy dan rasa yang otentik.",
    price: "Rp 45.000",
    image:
      "https://placehold.co/500x400?text=Delicious+spaghetti+carbonara+with+crispy+bacon+creamy+sauce+and+parmesan+cheese",
    dataPrice: 45000,
    dataImage: "https://placehold.co/100x100?text=Carbonara",
  },
  alfredo: {
    title: "Fettuccine Alfredo",
    description:
      "Fettuccine pasta lembut dibalut saus alfredo yang kental dan creamy, dibuat dari keju parmesan premium dan butter segar. Hidangan klasik yang kaya rasa dan tekstur yang sempurna.",
    price: "Rp 52.000",
    image: "https://placehold.co/500x400?text=Creamy+fettuccine+alfredo+pasta+with+rich+parmesan+sauce+and+herbs",
    dataPrice: 52000,
    dataImage: "https://placehold.co/100x100?text=Alfredo",
  },
  arrabbiata: {
    title: "Penne Arrabbiata",
    description:
      "Pasta pedas dengan saus tomat segar, cabai merah pilihan, dan bawang putih yang harum. Dimasak dengan minyak zaitun extra virgin untuk rasa yang autentik dan pedas yang pas.",
    price: "Rp 48.000",
    image: "https://placehold.co/500x400?text=Spicy+penne+arrabbiata+with+red+chili+tomato+sauce+and+fresh+basil",
    dataPrice: 48000,
    dataImage: "https://placehold.co/100x100?text=Arrabbiata",
  },
  lasagna: {
    title: "Lasagna Bolognese",
    description:
      "Lasagna berlapis dengan daging sapi cincang berkualitas premium, saus bolognese yang kaya rasa, saus bechamel yang creamy, dan keju mozzarella yang meleleh. Dipanggang hingga golden brown.",
    price: "Rp 68.000",
    image:
      "https://placehold.co/500x400?text=Layered+lasagna+bolognese+with+rich+meat+sauce+bechamel+and+melted+cheese",
    dataPrice: 68000,
    dataImage: "https://placehold.co/100x100?text=Lasagna",
  },
  pesto: {
    title: "Pesto Linguine",
    description:
      "Linguine dengan saus pesto segar yang dibuat dari basil pilihan, kacang pinus panggang, keju parmesan, dan minyak zaitun extra virgin. Rasa yang fresh dan aromatik.",
    price: "Rp 55.000",
    image: "https://placehold.co/500x400?text=Fresh+pesto+linguine+with+basil+pine+nuts+parmesan+and+olive+oil",
    dataPrice: 55000,
    dataImage: "https://placehold.co/100x100?text=Pesto",
  },
  garlic: {
    title: "Garlic Bread & Bruschetta",
    description:
      "Roti bawang putih yang renyah dengan aroma bawang putih yang harum, disajikan bersama bruschetta tomat segar, basil, dan minyak zaitun. Appetizer sempurna untuk memulai santapan Anda.",
    price: "Rp 35.000",
    image:
      "https://placehold.co/500x400?text=Crispy+garlic+bread+and+fresh+bruschetta+with+tomatoes+basil+and+olive+oil",
    dataPrice: 35000,
    dataImage: "https://placehold.co/100x100?text=Garlic+Bread",
  },
}

quickViewButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault()
    const menuId = button.getAttribute("data-menu")
    const data = menuData[menuId]

    if (data) {
      document.getElementById("modal-img").src = data.image
      document.getElementById("modal-img").alt = data.title
      document.getElementById("modal-title").textContent = data.title
      document.getElementById("modal-description").textContent = data.description
      document.getElementById("modal-price").textContent = data.price

      const modalAddToCart = document.getElementById("modal-add-to-cart")
      modalAddToCart.setAttribute("data-name", data.title)
      modalAddToCart.setAttribute("data-price", data.dataPrice)
      modalAddToCart.setAttribute("data-image", data.dataImage)

      modal.classList.add("show")
      document.body.style.overflow = "hidden"
    }
  })
})

// Close modal
modalClose.addEventListener("click", closeModal)
modalOverlay.addEventListener("click", closeModal)

function closeModal() {
  modal.classList.remove("show")
  document.body.style.overflow = "auto"
}

// Modal add to cart
document.getElementById("modal-add-to-cart").addEventListener("click", function () {
  const name = this.getAttribute("data-name")
  const price = Number.parseInt(this.getAttribute("data-price"))
  const image = this.getAttribute("data-image")

  addToCart(name, price, image)
  closeModal()
})

// Close modal with ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("show")) {
    closeModal()
  }
})

// ===== SCROLL TO TOP =====
const scrollTopButton = document.getElementById("scroll-top")

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopButton.classList.add("show")
  } else {
    scrollTopButton.classList.remove("show")
  }
})

scrollTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll(".counter")
let counterAnimated = false

function animateCounters() {
  counters.forEach((counter) => {
    const target = Number.parseInt(counter.getAttribute("data-target"))
    const duration = 2000
    const increment = target / (duration / 16)
    let current = 0

    const updateCounter = () => {
      current += increment
      if (current < target) {
        counter.textContent = Math.floor(current) + "+"
        requestAnimationFrame(updateCounter)
      } else {
        counter.textContent = target + "+"
      }
    }

    updateCounter()
  })
}

// Trigger counter animation when hero section is in view
const heroObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !counterAnimated) {
        animateCounters()
        counterAnimated = true
      }
    })
  },
  { threshold: 0.5 },
)

const heroSection = document.querySelector(".hero")
if (heroSection) {
  heroObserver.observe(heroSection)
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("aos-animate")
    }
  })
}, observerOptions)

document.querySelectorAll("[data-aos]").forEach((el) => {
  observer.observe(el)
})

// ===== CONTACT FORM =====
const contactForm = document.getElementById("contact-form")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const phone = document.getElementById("phone").value
  const message = document.getElementById("message").value

  if (name && email && phone && message) {
    showNotification("Terima kasih! Pesan Anda telah terkirim.")
    contactForm.reset()
  } else {
    showNotification("Mohon lengkapi semua field!")
  }
})

// ===== NEWSLETTER FORM =====
const newsletterForm = document.querySelector(".newsletter-form")

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault()
  const email = newsletterForm.querySelector("input").value

  if (email) {
    showNotification("Terima kasih! Anda telah berlangganan newsletter kami.")
    newsletterForm.reset()
  }
})

// ===== NOTIFICATION SYSTEM =====
function showNotification(message) {
  // Remove existing notification
  const existingNotification = document.querySelector(".notification")
  if (existingNotification) {
    existingNotification.remove()
  }

  const notification = document.createElement("div")
  notification.className = "notification"
  notification.textContent = message
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(135deg, #C6392D, #a02d23);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    z-index: 10002;
    animation: slideIn 0.3s ease;
    font-weight: 600;
  `

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => {
      notification.remove()
    }, 300)
  }, 3000)
}

// Add notification animations to CSS
const style = document.createElement("style")
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`
document.head.appendChild(style)

// ===== INITIALIZE FEATHER ICONS =====
const feather = {
  replace: () => {
    const icons = document.querySelectorAll(".feather-icon")
    icons.forEach((icon) => {
      const featherName = icon.getAttribute("data-feather")
      icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-${featherName}"><use href="#feather-${featherName}"></use></svg>`
    })
  },
}

feather.replace()

// Reinitialize feather icons after dynamic content changes
function reinitializeFeatherIcons() {
  feather.replace()
}

// Call this after any dynamic content update
setInterval(reinitializeFeatherIcons, 100)

console.log("🍝 Kuliner Restaurant - Website Loaded Successfully!")
