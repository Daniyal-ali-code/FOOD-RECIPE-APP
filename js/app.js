  const getElement = (selector) => document.querySelector(selector)

const links = getElement('.nav-links')
const navBtnDOM = getElement('.nav-btn')

if (navBtnDOM && links) {
  navBtnDOM.addEventListener('click', () => {
    links.classList.toggle('show-links')
  })
}

if (!document.querySelector('.theme-toggle') && links) {
  const themeButton = document.createElement('button')
  themeButton.type = 'button'
  themeButton.className = 'theme-toggle'
  themeButton.textContent = '☾ Dark'
  links.appendChild(themeButton)
}

const date = getElement('#date')
if (date) {
  date.textContent = new Date().getFullYear()
}

const themeToggle = getElement('.theme-toggle')
const body = document.body

const applyTheme = (theme) => {
  if (!body) return
  const isDark = theme === 'dark'
  body.classList.toggle('dark-mode', isDark)

  if (themeToggle) {
    themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark'
  }

  localStorage.setItem('theme-preference', theme)
}

const savedTheme = localStorage.getItem('theme-preference')
applyTheme(savedTheme || 'light')

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = body.classList.contains('dark-mode') ? 'light' : 'dark'
    applyTheme(nextTheme)
  })
}

const recipeSearch = getElement('.recipe-search')
const emptyState = getElement('.empty-state')
const recipeCards = Array.from(document.querySelectorAll('.recipes-list .recipe'))

if (recipeSearch) {
  recipeSearch.addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase()
    let visibleCount = 0

    recipeCards.forEach((card) => {
      const title = card.querySelector('h5')?.textContent.toLowerCase() || ''
      const shouldShow = title.includes(query)
      card.style.display = shouldShow ? '' : 'none'

      if (shouldShow) visibleCount += 1
    })

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0
    }
  })
}

const addRecipeBtn = getElement('.add-recipe-btn')
const recipeFormContainer = getElement('#recipe-form-container')
const recipeForm = getElement('#recipe-form')
const recipeContainer = getElement('#recipe-container')
const customRecipesKey = 'custom-recipes'

const loadCustomRecipes = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(customRecipesKey) || '[]')
    if (!Array.isArray(saved)) return []
    return saved.filter((recipe) =>
      recipe &&
      typeof recipe.title === 'string' &&
      typeof recipe.description === 'string' &&
      typeof recipe.imageUrl === 'string'
    )
  } catch {
    return []
  }
}

const saveCustomRecipes = (recipes) => {
  localStorage.setItem(customRecipesKey, JSON.stringify(recipes))
}

const renderCustomRecipes = () => {
  if (!recipeContainer) return

  const recipes = loadCustomRecipes()
  recipeContainer.replaceChildren()

  if (recipes.length === 0) {
    const emptyMessage = document.createElement('p')
    emptyMessage.className = 'empty-state'
    emptyMessage.textContent = 'No custom recipes yet.'
    recipeContainer.appendChild(emptyMessage)
    return
  }

  recipes.forEach((recipe) => {
    const card = document.createElement('article')
    card.className = 'recipe recipe-card'

    const image = document.createElement('img')
    const heading = document.createElement('h5')
    const description = document.createElement('p')

    try {
      const imageUrl = new URL(recipe.imageUrl, window.location.href)
      if (imageUrl.protocol === 'http:' || imageUrl.protocol === 'https:') {
        image.src = imageUrl.href
      } else {
        image.hidden = true
      }
    } catch {
      image.hidden = true
    }

    image.alt = recipe.title
    image.className = 'img recipe-img'
    heading.textContent = recipe.title
    description.textContent = recipe.description

    card.append(image, heading, description)
    recipeContainer.appendChild(card)
  })
}

if (addRecipeBtn && recipeFormContainer) {
  addRecipeBtn.addEventListener('click', () => {
    recipeFormContainer.style.display = recipeFormContainer.style.display === 'none' ? 'block' : 'none'
  })
}

if (recipeForm) {
  recipeForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const title = document.getElementById('recipe-title').value.trim()
    const imageUrl = document.getElementById('recipe-image').value.trim()
    const description = document.getElementById('recipe-description').value.trim()

    if (!title || !imageUrl || !description) {
      alert('Please fill in all recipe fields before saving.')
      return
    }

    const recipes = loadCustomRecipes()
    recipes.push({ title, imageUrl, description })
    saveCustomRecipes(recipes)
    renderCustomRecipes()
    recipeForm.reset()

    if (recipeFormContainer) {
      recipeFormContainer.style.display = 'none'
    }
  })
}

if (recipeContainer) {
  renderCustomRecipes()
}

const contactForm = getElement('.contact-form')
const contactMessage = getElement('.form-message')

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const name = document.getElementById('name').value.trim()
    const email = document.getElementById('email').value.trim()
    const message = document.getElementById('message').value.trim()

    if (!name || !message) {
      if (contactMessage) {
        contactMessage.textContent = 'Please enter your name and a message.'
        contactMessage.className = 'form-message alert-danger'
      }
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email)) {
      if (contactMessage) {
        contactMessage.textContent = 'Please enter a valid email address.'
        contactMessage.className = 'form-message alert-danger'
      }
      return
    }

    const messages = JSON.parse(localStorage.getItem('contact-messages') || '[]')
    messages.push({ name, email, message, createdAt: new Date().toISOString() })
    localStorage.setItem('contact-messages', JSON.stringify(messages))

    if (contactMessage) {
      contactMessage.textContent = 'Your message has been saved. Thanks for reaching out!'
      contactMessage.className = 'form-message alert-success'
    }

    contactForm.reset()
  })
}
