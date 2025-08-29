// News detail page functionality
document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle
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

  // Get news ID from URL parameters
  const urlParams = new URLSearchParams(window.location.search)
  const newsId = urlParams.get("id")

  // Sample news data with full content
  const newsData = {
    1: {
      id: 1,
      title: "Navoiy viloyatida yangi sanoat korxonasi ochildi",
      category: "Sanoat",
      categoryColor: "bg-blue-600",
      image:
        "images/korxona.png",
      date: "2025 yil 15 dekabr",
      views: 15420,
      likes: 342,
      content: `
                <p>Navoiy viloyatida 500 dan ortiq ish o'rinlari yaratadigan yangi sanoat korxonasi ochildi. Bu korxona viloyat iqtisodiyotiga katta hissa qo'shadi va mahalliy aholi uchun ish imkoniyatlarini yaratadi.</p>
                
                <h2>Korxona haqida</h2>
                <p>Yangi ochilgan sanoat korxonasi zamonaviy texnologiyalar bilan jihozlangan bo'lib, yillik 100 million dollarlik mahsulot ishlab chiqarish quvvatiga ega. Korxona asosan qurilish materiallari va qishloq xo'jaligi texnikalarini ishlab chiqaradi.</p>
                
                <h3>Ish o'rinlari</h3>
                <p>Korxonada quyidagi mutaxassisliklar bo'yicha ish o'rinlari yaratildi:</p>
                <ul>
                    <li>Muhandis-texnologlar - 50 ta</li>
                    <li>Operatorlar - 200 ta</li>
                    <li>Texnik xizmat ko'rsatuvchilar - 100 ta</li>
                    <li>Ma'muriy xodimlar - 50 ta</li>
                    <li>Xavfsizlik xizmati - 30 ta</li>
                </ul>
                
                <blockquote>
                    "Bu korxona nafaqat ish o'rinlari yaratadi, balki viloyat iqtisodiyotining rivojiga ham katta hissa qo'shadi" - Navoiy viloyati hokimi
                </blockquote>
                
                <h2>Investitsiyalar</h2>
                <p>Korxonaga jami 25 million dollar investitsiya kiritildi. Bu mablag' asosan chet el investorlari tomonidan taqdim etildi. Korxona 2 yil davomida qurildi va hozirda to'liq ishlab chiqarish quvvatiga ega.</p>
                
                <h3>Kelajak rejalari</h3>
                <p>Korxona rahbariyati kelgusi 5 yil ichida ishlab chiqarish quvvatini 2 barobar oshirish va qo'shimcha 300 ta ish o'rinlari yaratish rejalarini e'lon qildi.</p>
            `,
      tags: ["Sanoat", "Ish o'rinlari", "Investitsiyalar", "Navoiy viloyati"],
      relatedNews: [2, 3, 4],
    },
    2: {
      id: 2,
      title: "Navoiy universitetida yangi fakultet ochildi",
      category: "Ta'lim",
      categoryColor: "bg-green-600",
      image:
        "images/universitet.png",
      date: "2025 yil 14 dekabr",
      views: 12340,
      likes: 289,
      content: `
                <p>Navoiy davlat universitetida zamonaviy texnologiyalar fakulteti ochildi. Bu fakultet talabalarga zamonaviy bilim va ko'nikmalarni o'rgatish uchun maxsus jihozlangan.</p>
                
                <h2>Fakultet tuzilmasi</h2>
                <p>Yangi fakultet quyidagi yo'nalishlar bo'yicha talabalarni qabul qiladi:</p>
                <ul>
                    <li>Dasturiy ta'minot muhandisligi</li>
                    <li>Axborot xavfsizligi</li>
                    <li>Sun'iy intellekt va ma'lumotlar tahlili</li>
                    <li>Kiberxavfsizlik</li>
                    <li>Mobil ilovalar dasturlash</li>
                </ul>
                
                <h3>Zamonaviy jihozlar</h3>
                <p>Fakultetda 200 dan ortiq kompyuter, 5 ta zamonaviy laboratoriya va 3D printerlar o'rnatildi. Barcha auditoriyalar smart-board va proyektorlar bilan jihozlangan.</p>
                
                <blockquote>
                    "Zamonaviy texnologiyalar fakulteti talabalarga amaliy ko'nikmalar berishga qaratilgan" - Universitet rektori
                </blockquote>
                
                <h2>Xalqaro hamkorlik</h2>
                <p>Fakultet Germaniya, Janubiy Koreya va Yaponiyaning yetakchi universitetlari bilan hamkorlik qiladi. Talabalar xalqaro almashinuvi dasturi orqali chet elda o'qish imkoniyatiga ega.</p>
                
                <h3>Karyera imkoniyatlari</h3>
                <p>Fakultet bitiruvchilari IT sohasida yuqori maoshli ishlarda ishlash imkoniyatiga ega. Universitet bitiruvchilarni ishga joylashtirish bo'yicha maxsus markazga ega.</p>
            `,
      tags: ["Ta'lim", "Universitet", "Texnologiya", "Talabalar"],
      relatedNews: [1, 3, 5],
    },
    3: {
      id: 3,
      title: "Navoiy jamoasi chempionatda g'alaba qozondi",
      category: "Sport",
      categoryColor: "bg-red-600",
      image:
        "images/chempionat.png",
      date: "2025 yil 13 dekabr",
      views: 18920,
      likes: 567,
      content: `
                <p>Navoiy viloyati futbol jamoasi respublika chempionatida g'alaba qozondi. Final o'yinida jamoa 3:1 hisobida g'alaba qozonib, chempionlik unvonini qo'lga kiritdi.</p>
                
                <h2>Final o'yini</h2>
                <p>Final o'yini Toshkentdagi "Paxtakor" stadionida 50,000 tomoshabin oldida o'tkazildi. Navoiy jamoasi birinchi bo'limda 2 ta gol urdi va ikkinchi bo'limda yana 1 ta gol qo'shdi.</p>
                
                <h3>Gollar mualliflari</h3>
                <ul>
                    <li>15-daqiqada - Aziz Karimov (penalti)</li>
                    <li>32-daqiqada - Jamshid Rahimov (to'p uzish)</li>
                    <li>78-daqiqada - Shavkat Mirziyoyev (to'p uzish)</li>
                </ul>
                
                <blockquote>
                    "Bu g'alaba butun viloyat uchun katta baxt va faxr" - Jamoa murabbiyi
                </blockquote>
                
                <h2>Chempionlik tarixi</h2>
                <p>Bu Navoiy jamoasining tarixidagi uchinchi chempionlik unvoni. Avvalgi chempionliklar 2018 va 2021 yillarda qayd etilgan edi. Jamoa 5 yil ichida 3 marta chempion bo'ldi.</p>
                
                <h3>Kelajak rejalari</h3>
                <p>Chempionlik g'alabasidan so'ng jamoa Osiyo chempionlar ligasida ishtirok etish huquqini qo'lga kiritdi. Bu O'zbekiston futboli tarixida katta yutuq hisoblanadi.</p>
                
                <h2>Jamoaning tarkibi</h2>
                <p>G'alaba qozongan jamoa tarkibida 25 nafar futbolchi bor edi. Ulardan 15 nafari mahalliy o'yinchilar, 10 nafari esa boshqa viloyatlardan kelgan futbolchilar edi.</p>
            `,
      tags: ["Sport", "Futbol", "Chempionat", "G'alaba"],
      relatedNews: [1, 2, 4],
    },
    4: {
      id: 4,
      title: "Navoiy viloyatida yangi bog' ochildi",
      category: "Jamiyat",
      categoryColor: "bg-green-600",
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80",
      date: "2025 yil 12 dekabr",
      views: 8760,
      likes: 234,
      content: `
                <p>Navoiy shahrida 5 gektar maydonda yangi bog' ochildi. Bog'da 1000 dan ortiq daraxt va gullar ekildi. Bu bog' aholi uchun dam olish va sport qilish joyi bo'lib xizmat qiladi.</p>
                
                <h2>Bog' xususiyatlari</h2>
                <p>Yangi bog' quyidagi xususiyatlarga ega:</p>
                <ul>
                    <li>5 gektar maydon</li>
                    <li>1000+ daraxt va butalar</li>
                    <li>Yurish yo'llari</li>
                    <li>Dam olish pavilonlari</li>
                    <li>Bolalar maydonchasi</li>
                    <li>Sport maydonlari</li>
                    <li>Favvora va ko'llar</li>
                </ul>
                
                <h3>Daraxtlar turlari</h3>
                <p>Bog'da O'zbekistonda o'sadigan turli xil daraxtlar ekildi: chinor, terak, tol, qayrag'och va boshqalar. Gul butalari orasida atirgul, lola, qizg'aldoq va boshqa gullar bor.</p>
                
                <blockquote>
                    "Bu bog' shahar aholisining sog'lig'i va farovonligi uchun yaratilgan" - Shahar hokimi
                </blockquote>
                
                <h2>Dam olish imkoniyatlari</h2>
                <p>Bog'da aholi uchun turli xil dam olish imkoniyatlari yaratildi. Katta va kichik oilalar uchun alohida maydonlar ajratildi. Sport qilish uchun tennis, basketbol va voleybol maydonlari qurildi.</p>
                
                <h3>Xavfsizlik</h2>
                <p>Bog'da 24 soatlik xavfsizlik xizmati tashkil etildi. Barcha maydonlar video nazorat kameralari bilan jihozlangan. Yurish yo'llari yaxshi yoritilgan.</p>
                
                <h2>Kelajak rejalari</h2>
                <p>Bog' rahbariyati kelgusi yillarda bog' maydonini 2 barobar kengaytirish va qo'shimcha dam olish joylari qurish rejalarini e'lon qildi.</p>
            `,
      tags: ["Jamiyat", "Bog'", "Dam olish", "Shahar"],
      relatedNews: [1, 2, 3],
    },
    5: {
      id: 5,
      title: "Navoiy viloyatida yangi avtobus yo'nalishlari ochildi",
      category: "Transport",
      categoryColor: "bg-yellow-600",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
      date: "2025 yil 8 dekabr",
      views: 6540,
      likes: 156,
      content: `
                <p>Navoiy viloyatida aholi transportiga qulaylik yaratish maqsadida yangi avtobus yo'nalishlari ochildi. Bu yo'nalishlar shahar va tumanlar o'rtasidagi transport aloqasini yaxshilaydi.</p>
                
                <h2>Yangi yo'nalishlar</h2>
                <p>Ochilgan yangi avtobus yo'nalishlari:</p>
                <ul>
                    <li>Navoiy - Qiziltepa (har 30 daqiqada)</li>
                    <li>Navoiy - Uchquduq (har soatda)</li>
                    <li>Navoiy - Tomdi (har 45 daqiqada)</li>
                    <li>Navoiy - Konimex (har 20 daqiqada)</li>
                    <li>Shahar ichi 5 ta yangi marshrut</li>
                </ul>
                
                <h3>Zamonaviy avtobuslar</h3>
                <p>Yangi yo'nalishlarda 50 ta zamonaviy avtobus ishlatiladi. Bu avtobuslar konditsioner, Wi-Fi va USB zaryadlovchi bilan jihozlangan. Barcha avtobuslar nogironlar uchun maxsus joylarga ega.</p>
                
                <blockquote>
                    "Transport qulayligi viloyat rivojining muhim omili" - Transport boshqarmasi rahbari
                </blockquote>
                
                <h2>Narxlar</h2>
                <p>Yangi yo'nalishlarda narxlar o'rtacha darajada belgilandi. Shahar ichi yo'nalishlar 2000 so'm, tumanlararo yo'nalishlar 5000-8000 so'm oralig'ida. Nogironlar va pensiyerlar uchun chegirmalar mavjud.</p>
                
                <h3>Jadval</h3>
                <p>Avtobuslar ertalab 6:00 dan kechki 23:00 gacha ishlaydi. Tushlik vaqtida (12:00-14:00) avtobuslar har 15 daqiqada bir marta qatnaydi.</p>
                
                <h2>Xavfsizlik</h2>
                <p>Barcha avtobuslarda video nazorat kameralari o'rnatildi. Avtobuslar GPS tizimi orqali kuzatiladi. Har bir avtobusda xavfsizlik xizmati xodimi bor.</p>
            `,
      tags: ["Transport", "Avtobus", "Yo'nalishlar", "Qulaylik"],
      relatedNews: [1, 2, 4],
    },
  }

  // Load news content
  function loadNewsContent() {
    if (newsId && newsData[newsId]) {
      const news = newsData[newsId]

      // Update page title
      document.title = `${news.title} - Navoiy AKFA`

      // Update breadcrumb
      document.getElementById("current-category").textContent = news.category

      // Update news content
      document.getElementById("news-image").src = news.image
      document.getElementById("news-image").alt = news.title
      document.getElementById("news-category").textContent = news.category
      document.getElementById(
        "news-category"
      ).className = `${news.categoryColor} text-white text-xs font-semibold px-3 py-1 rounded-full`
      document.getElementById("news-date").textContent = news.date
      document.getElementById("news-title").textContent = news.title
      document.getElementById("news-content").innerHTML = news.content
      document.getElementById("news-views").textContent =
        news.views.toLocaleString()
      document.getElementById("like-count").textContent = news.likes

      // Load tags
      const tagsContainer = document.getElementById("news-tags")
      tagsContainer.innerHTML = ""
      news.tags.forEach((tag) => {
        const tagElement = document.createElement("span")
        tagElement.className =
          "bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded-full"
        tagElement.textContent = tag
        tagsContainer.appendChild(tagElement)
      })

      // Load related news
      loadRelatedNews(news.relatedNews)

      // Load comments
      loadComments()
    } else {
      // Show error if news not found
      document.getElementById("news-content").innerHTML = `
                <div class="text-center py-12">
                    <i class="fas fa-exclamation-triangle text-4xl text-red-500 mb-4"></i>
                    <h2 class="text-2xl font-bold text-gray-900 mb-2">Yangilik topilmadi</h2>
                    <p class="text-gray-600 mb-4">Siz qidirayotgan yangilik mavjud emas yoki o'chirilgan.</p>
                    <a href="index.html" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
                        Bosh sahifaga qaytish
                    </a>
                </div>
            `
    }
  }

  // Load related news
  function loadRelatedNews(relatedIds) {
    const relatedContainer = document.getElementById("related-news")
    relatedContainer.innerHTML = ""

    relatedIds.forEach((id) => {
      if (newsData[id]) {
        const news = newsData[id]
        const newsCard = document.createElement("div")
        newsCard.className =
          "bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
        newsCard.innerHTML = `
                    <img src="${news.image}" alt="${
          news.title
        }" class="w-full h-48 object-cover">
                    <div class="p-6">
                        <span class="${
                          news.categoryColor
                        } text-white text-xs font-semibold px-2.5 py-0.5 rounded">${
          news.category
        }</span>
                        <h3 class="text-lg font-semibold mt-2 mb-3 text-gray-800">${
                          news.title
                        }</h3>
                        <p class="text-gray-600 mb-4 text-sm">${news.content.substring(
                          0,
                          100
                        )}...</p>
                        <div class="flex items-center justify-between">
                            <span class="text-sm text-gray-500">${
                              news.date
                            }</span>
                            <a href="news-detail.html?id=${
                              news.id
                            }" class="text-blue-600 hover:text-blue-800 font-medium text-sm">O'qish →</a>
                        </div>
                    </div>
                `
        relatedContainer.appendChild(newsCard)
      }
    })
  }

  // Load comments
  function loadComments() {
    const commentsContainer = document.getElementById("comments-list")
    const sampleComments = [
      {
        name: "Aziz Karimov",
        date: "2025 yil 15 dekabr",
        text: "Juda yaxshi yangilik! Bu viloyat rivoji uchun katta yutuq.",
      },
      {
        name: "Malika Rahimova",
        date: "2025 yil 15 dekabr",
        text: "Men ham bu yangilikni o'qiganman. Haqiqatan ham juda foydali ma'lumot.",
      },
      {
        name: "Shavkat Mirziyoyev",
        date: "2025 yil 14 dekabr",
        text: "Rahmat, bunday ma'lumotlar uchun. Davom eting!",
      },
    ]

    commentsContainer.innerHTML = ""
    sampleComments.forEach((comment) => {
      const commentElement = document.createElement("div")
      commentElement.className = "border-b border-gray-200 pb-6"
      commentElement.innerHTML = `
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0">
                        <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                            ${comment.name.charAt(0)}
                        </div>
                    </div>
                    <div class="flex-1">
                        <div class="flex items-center space-x-2 mb-2">
                            <h4 class="font-semibold text-gray-900">${
                              comment.name
                            }</h4>
                            <span class="text-sm text-gray-500">${
                              comment.date
                            }</span>
                        </div>
                        <p class="text-gray-700">${comment.text}</p>
                    </div>
                </div>
            `
      commentsContainer.appendChild(commentElement)
    })
  }

  // Comment form submission
  const commentForm = document.getElementById("comment-form")
  commentForm.addEventListener("submit", function (e) {
    e.preventDefault()

    const name = document.getElementById("comment-name").value
    const text = document.getElementById("comment-text").value

    if (name && text) {
      // Add new comment
      const commentsContainer = document.getElementById("comments-list")
      const newComment = document.createElement("div")
      newComment.className = "border-b border-gray-200 pb-6"
      newComment.innerHTML = `
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0">
                        <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                            ${name.charAt(0)}
                        </div>
                    </div>
                    <div class="flex-1">
                        <div class="flex items-center space-x-2 mb-2">
                            <h4 class="font-semibold text-gray-900">${name}</h4>
                            <span class="text-sm text-gray-500">Hozir</span>
                        </div>
                        <p class="text-gray-700">${text}</p>
                    </div>
                </div>
            `
      commentsContainer.insertBefore(newComment, commentsContainer.firstChild)

      // Reset form
      this.reset()
      alert("Izohingiz muvaffaqiyatli qo'shildi!")
    } else {
      alert("Iltimos, barcha maydonlarni to'ldiring!")
    }
  })

  // Load news content when page loads
  loadNewsContent()
})

// Global functions for buttons
function likeNews() {
  const likeIcon = document.getElementById("like-icon")
  const likeCount = document.getElementById("like-count")
  const currentLikes = parseInt(likeCount.textContent)

  if (likeIcon.classList.contains("text-red-500")) {
    likeIcon.classList.remove("text-red-500")
    likeCount.textContent = currentLikes - 1
  } else {
    likeIcon.classList.add("text-red-500")
    likeCount.textContent = currentLikes + 1
  }
}

function bookmarkNews() {
  const bookmarkIcon = document.getElementById("bookmark-icon")
  if (bookmarkIcon.classList.contains("text-blue-500")) {
    bookmarkIcon.classList.remove("text-blue-500")
    alert("Yangilik saqlanganlar ro'yxatidan olib tashlandi")
  } else {
    bookmarkIcon.classList.add("text-blue-500")
    alert("Yangilik saqlanganlar ro'yxatiga qo'shildi")
  }
}

function shareNews() {
  if (navigator.share) {
    navigator.share({
      title: document.getElementById("news-title").textContent,
      text: "Navoiy AKFA yangiliklaridan",
      url: window.location.href,
    })
  } else {
    // Fallback for browsers that don't support Web Share API
    const url = window.location.href
    navigator.clipboard.writeText(url).then(() => {
      alert("Havola nusxalandi!")
    })
  }
}

function printNews() {
  window.print()
}

function downloadNews() {
  const title = document.getElementById("news-title").textContent
  const content = document.getElementById("news-content").textContent
  const text = `${title}\n\n${content}`

  const blob = new Blob([text], { type: "text/plain" })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `${title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  window.URL.revokeObjectURL(url)
}
