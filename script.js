// Mobile menu toggle
document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuButton = document.getElementById("mobile-menu-button")
  const mobileMenu = document.getElementById("mobile-menu")

  mobileMenuButton.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden")
  })

  // Close mobile menu when clicking on links
  const mobileLinks = mobileMenu.querySelectorAll("a")
  mobileLinks.forEach((link) => {
    link.addEventListener("click", function () {
      mobileMenu.classList.add("hidden")
    })
  })

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]')
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Sample news data
  const newsData = [
    {
      id: 1,
      title: "Navoiy viloyatida yangi bog' ochildi",
      category: "Jamiyat",
      categoryColor: "bg-green-100 text-green-800",
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80",
      excerpt:
        "Navoiy shahrida 5 gektar maydonda yangi bog' ochildi. Bog'da 1000 dan ortiq daraxt va gullar ekildi...",
      date: "2025 yil 12 dekabr",
    },
    {
      id: 2,
      title:
        "Navoiy kon-metallurgiya kombinati yangi texnologiyalar joriy qildi",
      category: "Sanoat",
      categoryColor: "bg-blue-100 text-blue-800",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      excerpt:
        "Navoiy kon-metallurgiya kombinati zamonaviy texnologiyalar joriy qilib, mahsulot sifatini oshirdi...",
      date: "2025 yil 11 dekabr",
    },
    {
      id: 3,
      title: "Navoiy viloyatida xalqaro konferensiya bo'lib o'tdi",
      category: "Ta'lim",
      categoryColor: "bg-purple-100 text-purple-800",
      image:
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2080&q=80",
      excerpt:
        "Navoiy davlat universitetida xalqaro miqyosda konferensiya bo'lib o'tdi. 20 dan ortiq mamlakatdan olimlar ishtirok etdi...",
      date: "2025 yil 10 dekabr",
    },
    {
      id: 4,
      title: "Navoiy viloyatida qishki sport musobaqalari boshlandi",
      category: "Sport",
      categoryColor: "bg-red-100 text-red-800",
      image:
        "images/chempionat.png",
      excerpt:
        "Navoiy viloyatida qishki sport musobaqalari boshlandi. 15 turdagi sportda musobaqalar o'tkaziladi...",
      date: "2025 yil 9 dekabr",
    },
    {
      id: 5,
      title: "Navoiy viloyatida yangi avtobus yo'nalishlari ochildi",
      category: "Transport",
      categoryColor: "bg-yellow-100 text-yellow-800",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
      excerpt:
        "Navoiy viloyatida aholi transportiga qulaylik yaratish maqsadida yangi avtobus yo'nalishlari ochildi...",
      date: "2025 yil 8 dekabr",
    },
    {
      id: 6,
      title: "Navoiy viloyatida madaniyat kunlari boshlandi",
      category: "Madaniyat",
      categoryColor: "bg-pink-100 text-pink-800",
      image:
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80",
      excerpt:
        "Navoiy viloyatida madaniyat kunlari boshlandi. Viloyatning barcha tumanlaridan san'atkorlar ishtirok etadi...",
      date: "2025 yil 7 dekabr",
    },
    {
      id: 7,
      title: "Navoiy viloyatida tibbiyot markazi qurildi",
      category: "Sog'liqni saqlash",
      categoryColor: "bg-indigo-100 text-indigo-800",
      image:
        "images/medline.png",
      excerpt:
        "Navoiy viloyatida zamonaviy tibbiyot markazi qurildi. Markazda 200 dan ortiq bemor bir vaqtda davolanishi mumkin...",
      date: "2025 yil 6 dekabr",
    },
    {
      id: 8,
      title: "Navoiy viloyatida qishloq xo'jaligi ko'rsatkichlari oshdi",
      category: "Qishloq xo'jaligi",
      categoryColor: "bg-emerald-100 text-emerald-800",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2032&q=80",
      excerpt:
        "Navoiy viloyatida qishloq xo'jaligi sohasida yuqori natijalar qayd etildi. Hosildorlik 20% ga oshdi...",
      date: "2025 yil 5 dekabr",
    },
  ]

  // Load initial news
  let currentNewsIndex = 0
  const newsContainer = document.querySelector("#news .grid")
  const loadMoreButton = document.getElementById("load-more")

  function loadNews(count = 4) {
    const endIndex = Math.min(currentNewsIndex + count, newsData.length)

    for (let i = currentNewsIndex; i < endIndex; i++) {
      const news = newsData[i]
      const newsCard = createNewsCard(news)
      newsContainer.appendChild(newsCard)
    }

    currentNewsIndex = endIndex

    // Hide load more button if all news are loaded
    if (currentNewsIndex >= newsData.length) {
      loadMoreButton.style.display = "none"
    }
  }

  function createNewsCard(news) {
    const card = document.createElement("div")
    card.className = "news-card bg-white rounded-lg shadow-lg overflow-hidden"
    card.innerHTML = `
            <img src="${news.image}" alt="${news.title}" class="w-full h-48 object-cover">
            <div class="p-6">
                <span class="${news.categoryColor} text-xs font-semibold px-2.5 py-0.5 rounded">${news.category}</span>
                <h3 class="text-lg font-semibold mt-2 mb-3 text-gray-800">${news.title}</h3>
                <p class="text-gray-600 mb-4 text-sm">${news.excerpt}</p>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-500">${news.date}</span>
                    <a href="news-detail.html?id=${news.id}" class="text-blue-600 hover:text-blue-800 font-medium text-sm">O'qish →</a>
                </div>
            </div>
        `
    return card
  }

  // Load more news button
  loadMoreButton.addEventListener("click", function () {
    loadNews(4)
  })

  // Load initial news
  loadNews()

  // Form submission
  const contactForm = document.querySelector("#contact form")
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    const formData = new FormData(this)
    const name = this.querySelector('input[type="text"]').value
    const email = this.querySelector('input[type="email"]').value
    const message = this.querySelector("textarea").value

    if (name && email && message) {
      alert(
        "Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz."
      )
      this.reset()
    } else {
      alert("Iltimos, barcha maydonlarni to'ldiring!")
    }
  })

  // Newsletter subscription
  const newsletterForm = document.querySelector("footer .flex")
  const newsletterInput = newsletterForm.querySelector('input[type="email"]')
  const newsletterButton = newsletterForm.querySelector("button")

  newsletterButton.addEventListener("click", function () {
    const email = newsletterInput.value
    if (email) {
      alert("Obuna bo'lish muvaffaqiyatli amalga oshirildi!")
      newsletterInput.value = ""
    } else {
      alert("Iltimos, email manzilingizni kiriting!")
    }
  })

  // Search functionality
  function addSearchFunctionality() {
    const searchInput = document.createElement("input")
    searchInput.type = "text"
    searchInput.placeholder = "Yangiliklarni qidirish..."
    searchInput.className =
      "px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"

    const nav = document.querySelector("nav .flex")
    nav.insertBefore(searchInput, nav.lastElementChild)

    searchInput.addEventListener("input", function () {
      const searchTerm = this.value.toLowerCase()
      const newsCards = document.querySelectorAll(".news-card")

      newsCards.forEach((card) => {
        const title = card.querySelector("h3").textContent.toLowerCase()
        const excerpt = card.querySelector("p").textContent.toLowerCase()

        if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
          card.style.display = "block"
        } else {
          card.style.display = "none"
        }
      })
    })
  }

  // Add search functionality
  addSearchFunctionality()

  // Animate numbers in about section
  function animateNumbers() {
    const numbers = document.querySelectorAll("#about .text-3xl")
    numbers.forEach((number) => {
      const target = parseInt(number.textContent)
      let current = 0
      const increment = target / 50

      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          current = target
          clearInterval(timer)
        }
        number.textContent =
          Math.floor(current) + (number.textContent.includes("+") ? "+" : "")
      }, 50)
    })
  }

  // Trigger animation when about section is visible
  const aboutSection = document.querySelector("#about")
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateNumbers()
        observer.unobserve(entry.target)
      }
    })
  })

  observer.observe(aboutSection)

  // Add loading animation
  function addLoadingAnimation() {
    const loader = document.createElement("div")
    loader.className = "fixed top-0 left-0 w-full h-1 bg-blue-600 z-50"
    loader.style.transform = "scaleX(0)"
    loader.style.transformOrigin = "left"
    loader.style.transition = "transform 0.3s ease"
    document.body.appendChild(loader)

    setTimeout(() => {
      loader.style.transform = "scaleX(1)"
    }, 100)

    setTimeout(() => {
      loader.style.transform = "scaleX(0)"
      setTimeout(() => {
        document.body.removeChild(loader)
      }, 300)
    }, 1000)
  }

  // Show loading animation on page load
  addLoadingAnimation()
})
