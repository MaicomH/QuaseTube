import Alpine from 'alpinejs'

Alpine.data('alert', function () {
  return {
    isVisible: false,
    dismiss() {
      this.isVisible = false
    },
    init() {
      setTimeout(() => {
        this.isVisible = true
      }, 80)
      setTimeout(() => {
        this.dismiss()
      }, 5000)
    },
  }
})

Alpine.data('themeToggle', function () {
  return {
    theme: 'light',
    init() {
      this.theme = this.$el.dataset.initialTheme || 'light'
    },
    toggle() {
      const next = this.theme === 'dark' ? 'light' : 'dark'
      this.theme = next
      document.documentElement.setAttribute('data-theme', next)
      document.cookie = `app_theme=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`
    },
  }
})

Alpine.start()

// Toca o vídeo do card ao clicar (arquivo do PC ou YouTube)
document.addEventListener('click', (evento) => {
  const container = evento.target.closest('.video-container')
  if (!container || container.dataset.tocando) return

  const arquivo = container.dataset.videoFile
  const videoId = container.dataset.videoId
  let player

  if (arquivo) {
    player = document.createElement('video')
    player.src = arquivo
    player.controls = true
    player.autoplay = true
    player.className = 'w-100 h-100'
  } else if (videoId) {
    player = document.createElement('iframe')
    player.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`
    player.title = 'YouTube video player'
    player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
    player.allowFullscreen = true
    player.className = 'w-100 h-100 border-0'
  } else {
    return
  }

  container.dataset.tocando = '1'
  container.innerHTML = ''
  container.appendChild(player)
})