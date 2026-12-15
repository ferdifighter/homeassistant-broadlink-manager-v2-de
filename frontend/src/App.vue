<template>
  <div id="app" class="app-container">
    <header class="app-header">
      <div class="header-content">
        <div class="header-left">
          <i class="mdi mdi-remote"></i>
          <h1>Broadlink Manager v2</h1>
          <span class="beta-badge">BETA</span>
        </div>
        <div class="header-right">
          <button @click="cycleTheme" class="icon-button" :title="themeTooltip">
            <i :class="themeIcon"></i>
          </button>
          <div class="settings-menu-container">
            <button @click="showSettingsMenu = !showSettingsMenu" class="icon-button" title="Settings">
              <i class="mdi mdi-cog"></i>
            </button>
            <div v-if="showSettingsMenu" class="settings-menu">
              <div class="menu-section-title">Sprache / Language</div>
              <div class="language-switcher" role="group" aria-label="Language">
                <button class="menu-item language-option" :class="{ active: localeSource === 'home_assistant' }" @click="useHomeAssistantLocale">Home Assistant</button>
                <button class="menu-item language-option" :class="{ active: locale === 'de-DE' }" @click="changeLanguage('de-DE')">Deutsch</button>
                <button class="menu-item language-option" :class="{ active: locale === 'en-US' }" @click="changeLanguage('en-US')">English</button>
              </div>
              <div class="menu-section-title">Integration Settings</div>
              <div 
                class="menu-item toggle-item" 
                :class="{ disabled: !smartirInstalled }"
                @click="smartirInstalled ? toggleSmartIR() : null"
                :title="!smartirInstalled ? 'SmartIR is not installed' : ''"
              >
                <div class="toggle-content">
                  <i class="mdi mdi-air-conditioner"></i>
                  <span>SmartIR Integration</span>
                  <span v-if="!smartirInstalled" class="not-installed-label">(Not Installed)</span>
                </div>
                <div class="toggle-switch" :class="{ active: smartirEnabled && smartirInstalled, disabled: !smartirInstalled }">
                  <div class="toggle-slider"></div>
                </div>
              </div>
              <a v-if="smartirEnabled" href="https://github.com/litinoveweedle/SmartIR" target="_blank" class="menu-item menu-link menu-subitem">
                <i class="mdi mdi-github"></i>
                <span>SmartIR on GitHub</span>
              </a>
              <button v-if="smartirEnabled" @click="updateSmartIRIndex" class="menu-item menu-subitem" :disabled="updatingIndex">
                <i class="mdi" :class="updatingIndex ? 'mdi-loading mdi-spin' : 'mdi-refresh'"></i>
                <span>{{ updatingIndex ? 'Updating...' : 'Update Device Index' }}</span>
              </button>
              
              <div class="menu-divider"></div>
              <div class="menu-section-title">Diagnostics</div>
              <button @click="copyDiagnostics" class="menu-item" :disabled="loadingDiagnostics">
                <i class="mdi mdi-content-copy"></i>
                <span>Copy Diagnostics</span>
              </button>
              <button @click="downloadDiagnostics" class="menu-item" :disabled="loadingDiagnostics">
                <i class="mdi mdi-download"></i>
                <span>Download Diagnostics</span>
              </button>
              
              <div class="menu-divider"></div>
              <div class="menu-section-title">Help & Support</div>
              <a href="https://github.com/tonyperkins/homeassistant-broadlink-manager-v2#readme" target="_blank" class="menu-item menu-link">
                <i class="mdi mdi-book-open-variant"></i>
                <span>Documentation</span>
              </a>
              <a href="https://github.com/tonyperkins/homeassistant-broadlink-manager-v2/issues" target="_blank" class="menu-item menu-link">
                <i class="mdi mdi-bug"></i>
                <span>Report Issue</span>
              </a>
              
              <div class="menu-divider"></div>
              <div class="menu-section-title">Community</div>
              <a href="https://community.home-assistant.io/t/broadlink-manager-modern-web-interface-for-broadlink-devices/938473" target="_blank" class="menu-item menu-link">
                <i class="mdi mdi-forum"></i>
                <span>HA Forum Discussion</span>
              </a>
              <a href="https://www.reddit.com/r/homeassistant/comments/1o1q3kf/release_broadlink_manager_addon_a_modern_web_ui/" target="_blank" class="menu-item menu-link">
                <i class="mdi mdi-reddit"></i>
                <span>Reddit Discussion</span>
              </a>
              
              <div class="menu-divider"></div>
              <div class="menu-section-title">Project</div>
              <a href="https://github.com/tonyperkins/homeassistant-broadlink-manager-v2" target="_blank" class="menu-item menu-link">
                <i class="mdi mdi-github"></i>
                <span>GitHub Repository</span>
              </a>
              <a href="https://ko-fi.com/tonyperkins" target="_blank" class="menu-item menu-link menu-item-sponsor">
                <i class="mdi mdi-coffee"></i>
                <span>Support on Ko-fi</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>

    <aside class="app-sidebar" aria-label="App-Navigation">
      <div class="sidebar-label">Broadlink Manager</div>
      <button class="sidebar-item" :class="{ active: currentView === 'dashboard' }" @click="changeView('dashboard')">
        <i class="mdi mdi-view-dashboard-outline"></i>
        <span>Dashboard</span>
      </button>
      <button class="sidebar-item" :class="{ active: currentView === 'devices' }" @click="changeView('devices')">
        <i class="mdi mdi-remote"></i>
        <span>Geräte</span>
      </button>
      <button class="sidebar-item" :class="{ active: currentView === 'commands' }" @click="changeView('commands')">
        <i class="mdi mdi-code-tags"></i>
        <span>Befehle</span>
      </button>
      <button class="sidebar-item" :class="{ active: currentView === 'smartir' }" @click="changeView('smartir')">
        <i class="mdi mdi-air-conditioner"></i>
        <span>SmartIR</span>
      </button>
      <div class="sidebar-spacer"></div>
      <button class="sidebar-item" :class="{ active: currentView === 'settings' }" @click="changeView('settings')">
        <i class="mdi mdi-cog-outline"></i>
        <span>Einstellungen</span>
      </button>
    </aside>

    <main class="app-main">
      <Dashboard v-if="currentView !== 'settings'" :view="currentView" />
      <section v-else class="settings-page">
        <div class="page-heading">
          <div>
            <p class="eyebrow">Broadlink Manager</p>
            <h2>Einstellungen</h2>
            <p>Sprache, Darstellung, Integration und Diagnose verwalten.</p>
          </div>
        </div>
        <div class="settings-grid">
          <article class="settings-card">
            <i class="mdi mdi-translate"></i>
            <div><h3>Sprache</h3><p>Home Assistant, Deutsch oder English</p></div>
            <button class="settings-action" @click="showSettingsMenu = true">Öffnen</button>
          </article>
          <article class="settings-card">
            <i class="mdi mdi-palette-outline"></i>
            <div><h3>Darstellung</h3><p>Aktuelles Theme: {{ theme }}</p></div>
            <button class="settings-action" @click="cycleTheme">Theme wechseln</button>
          </article>
          <article class="settings-card">
            <i class="mdi mdi-stethoscope"></i>
            <div><h3>Diagnose</h3><p>Systeminformationen für Support erfassen.</p></div>
            <button class="settings-action" @click="showSettingsMenu = true">Werkzeuge</button>
          </article>
        </div>
      </section>
    </main>

    <footer class="app-footer">
      <p>Broadlink Manager v{{ appVersion }} | Built with Vue {{ vueVersion }}</p>
    </footer>

    <!-- Toast Notifications -->
    <Toast ref="toastRef" />
  </div>
</template>

<script setup>
import { ref, computed, provide, onMounted, onUnmounted, getCurrentInstance, version as vueVersion } from 'vue'
import Dashboard from './views/Dashboard.vue'
import Toast from './components/Toast.vue'
import { smartirService } from './services/smartir'
import api from './services/api'
import packageJson from '../package.json'
import { copyToClipboard as copyToClipboardUtil, downloadFile } from './utils/clipboard'
import { locale, localeSource, setLocale, useHomeAssistantLocale, initializeLocaleFromHomeAssistant } from './i18n'

const toastRef = ref(null)

// Version info
const appVersion = packageJson.version

const theme = ref('light') // 'light', 'medium', 'dark'
const smartirStatus = ref(null)
const showSettingsMenu = ref(false)
const currentView = ref('dashboard')
const loadingDiagnostics = ref(false)
const updatingIndex = ref(false)
const smartirEnabled = ref(localStorage.getItem('smartir_enabled') !== 'false') // Default to true

const changeLanguage = (nextLocale) => {
  setLocale(nextLocale)
}

const changeView = (view) => {
  currentView.value = view
  showSettingsMenu.value = false
  window.scrollTo({ top: 0, behavior: 'instant' })
}

// Check if SmartIR is actually installed
const smartirInstalled = computed(() => {
  return smartirStatus.value?.installed || false
})

const themeIcon = computed(() => {
  const icons = {
    light: 'mdi mdi-weather-sunny',
    medium: 'mdi mdi-weather-partly-cloudy',
    dark: 'mdi mdi-weather-night'
  }
  return icons[theme.value]
})

const themeTooltip = computed(() => {
  const tooltips = {
    light: 'Switch to Medium Theme',
    medium: 'Switch to Dark Theme',
    dark: 'Switch to Light Theme'
  }
  return tooltips[theme.value]
})

const cycleTheme = () => {
  const themes = ['light', 'medium', 'dark']
  const currentIndex = themes.indexOf(theme.value)
  const nextIndex = (currentIndex + 1) % themes.length
  theme.value = themes[nextIndex]
  
  // Remove all theme classes
  document.body.classList.remove('medium-mode', 'dark-mode')
  
  // Add the appropriate class
  if (theme.value === 'medium') {
    document.body.classList.add('medium-mode')
  } else if (theme.value === 'dark') {
    document.body.classList.add('dark-mode')
  }
  
  localStorage.setItem('theme', theme.value)
}

const checkSmartIR = async () => {
  try {
    const status = await smartirService.getStatus()
    smartirStatus.value = status
    
    // Log SmartIR status for debugging
    if (status.installed) {
      console.log('✅ SmartIR detected:', status.version)
    } else {
      console.log('ℹ️ SmartIR not detected')
    }
  } catch (error) {
    console.error('Error checking SmartIR:', error)
    smartirStatus.value = { installed: false, error: error.message }
  }
}

const copyDiagnostics = async () => {
  loadingDiagnostics.value = true
  try {
    const response = await api.get('/api/diagnostics/markdown')
    const markdown = response.data.markdown
    
    const success = await copyToClipboardUtil(markdown)
    if (success) {
      toastRef.value?.success('Diagnostic summary copied to clipboard!')
      showSettingsMenu.value = false
    } else {
      throw new Error('Clipboard copy failed')
    }
  } catch (error) {
    console.error('Error copying diagnostics:', error)
    toastRef.value?.error('Failed to copy diagnostics: ' + error.message)
  } finally {
    loadingDiagnostics.value = false
  }
}

const downloadDiagnostics = async () => {
  loadingDiagnostics.value = true
  try {
    const response = await api.get('/api/diagnostics/download', {
      responseType: 'blob'
    })
    
    // Extract filename from content-disposition header or use default
    const contentDisposition = response.headers['content-disposition']
    let filename = 'broadlink_manager_diagnostics.zip'
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+)"?/)
      if (filenameMatch) {
        filename = filenameMatch[1]
      }
    }
    
    await downloadFile(response.data, filename, 'application/zip')
    
    toastRef.value?.success('Diagnostic bundle downloaded!')
    showSettingsMenu.value = false
  } catch (error) {
    console.error('Error downloading diagnostics:', error)
    toastRef.value?.error('Failed to download diagnostics')
  } finally {
    loadingDiagnostics.value = false
  }
}

// Close settings menu when clicking outside
const handleClickOutside = (event) => {
  if (!event.target.closest('.settings-menu-container')) {
    showSettingsMenu.value = false
  }
}

onMounted(() => {
  initializeLocaleFromHomeAssistant()
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

const toggleSmartIR = () => {
  // Don't allow toggling if SmartIR is not installed
  if (!smartirInstalled.value) {
    return
  }
  
  smartirEnabled.value = !smartirEnabled.value
  localStorage.setItem('smartir_enabled', smartirEnabled.value.toString())
  
  // Refresh the page to apply changes
  window.location.reload()
}

const updateSmartIRIndex = async () => {
  updatingIndex.value = true
  try {
    // Increase timeout to 3 minutes for large index downloads
    const response = await api.post('/api/smartir/refresh-index', {}, {
      timeout: 180000  // 3 minutes
    })
    
    if (response.data.success) {
      toastRef.value?.success(
        `Updated to v${response.data.version} (${response.data.total_devices} devices)`,
        '✅ Index Updated'
      )
    } else {
      toastRef.value?.error(
        response.data.error || 'Unknown error',
        '❌ Update Failed'
      )
    }
  } catch (error) {
    console.error('Error updating SmartIR index:', error)
    toastRef.value?.error('Failed to update device index', '❌ Update Error')
  } finally {
    updatingIndex.value = false
    showSettingsMenu.value = false
  }
}

onMounted(async () => {
  // Load theme preference
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme && ['light', 'medium', 'dark'].includes(savedTheme)) {
    theme.value = savedTheme
    if (savedTheme === 'medium') {
      document.body.classList.add('medium-mode')
    } else if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode')
    }
  } else {
    // Migrate old darkMode setting
    const savedDarkMode = localStorage.getItem('darkMode')
    if (savedDarkMode === 'true') {
      theme.value = 'dark'
      document.body.classList.add('dark-mode')
      localStorage.setItem('theme', 'dark')
    }
  }
  
  // Check SmartIR status
  await checkSmartIR()
  
  // Make toast available globally
  const app = getCurrentInstance()
  if (app && toastRef.value) {
    app.appContext.config.globalProperties.$toast = toastRef.value
  }
  
  // Add click outside listener for settings menu
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// Provide SmartIR status and toast to all child components
provide('smartirStatus', smartirStatus)
provide('smartirEnabled', smartirEnabled)
provide('refreshSmartIR', checkSmartIR)
provide('toast', toastRef)
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--ha-surface-color);
}

.app-sidebar {
  position: fixed;
  top: 73px;
  bottom: 0;
  left: 0;
  width: 188px;
  padding: 18px 12px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  background: color-mix(in srgb, var(--ha-card-background) 96%, var(--ha-primary-color));
  border-right: 1px solid var(--ha-border-color);
  z-index: 90;
}

.sidebar-label {
  padding: 0 12px 12px;
  color: var(--ha-text-secondary-color);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--ha-text-secondary-color);
  font: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, transform 0.2s;
}

.sidebar-item:hover,
.sidebar-item.active {
  background: color-mix(in srgb, var(--ha-primary-color) 14%, transparent);
  color: var(--ha-primary-color);
}

.sidebar-item:hover {
  transform: translateX(2px);
}

.sidebar-item i {
  width: 20px;
  font-size: 19px;
  text-align: center;
}

.sidebar-spacer {
  flex: 1;
}

.settings-page {
  max-width: 1080px;
  margin: 0 auto;
}

.page-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 22px;
}

.eyebrow {
  margin: 0 0 6px;
  color: var(--ha-primary-color);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.page-heading h2 {
  margin: 0;
  color: var(--ha-text-primary-color);
  font-size: 28px;
  letter-spacing: -0.03em;
}

.page-heading p:not(.eyebrow) {
  margin: 7px 0 0;
  color: var(--ha-text-secondary-color);
  font-size: 14px;
}

.settings-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.settings-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 170px;
  padding: 18px;
  border: 1px solid var(--ha-border-color);
  border-radius: 14px;
  background: var(--ha-card-background);
}

.settings-card > i {
  color: var(--ha-primary-color);
  font-size: 25px;
}

.settings-card h3,
.settings-card p {
  margin: 0;
}

.settings-card h3 {
  font-size: 15px;
}

.settings-card p {
  margin-top: 5px;
  color: var(--ha-text-secondary-color);
  font-size: 12px;
}

.settings-action {
  align-self: flex-start;
  margin-top: auto;
  padding: 8px 11px;
  border: 1px solid var(--ha-border-color);
  border-radius: 8px;
  background: transparent;
  color: var(--ha-text-primary-color);
  cursor: pointer;
}

.settings-action:hover {
  border-color: var(--ha-primary-color);
  color: var(--ha-primary-color);
}

.app-header {
  background: var(--ha-card-background);
  border-bottom: 1px solid var(--ha-border-color);
  padding: 16px 24px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-left i {
  font-size: 32px;
  color: var(--ha-primary-color);
}

.header-left h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 500;
  color: var(--ha-text-primary-color);
}

.beta-badge {
  background: var(--ha-warning-color);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.header-right {
  display: flex;
  gap: 8px;
}

.icon-button {
  background: transparent;
  border: none;
  color: var(--ha-text-primary-color);
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.icon-button:hover {
  background: var(--ha-hover-color);
}

.icon-button i {
  font-size: 24px;
}

.app-main {
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto 0 188px;
  padding: 24px;
}

.app-footer {
  background: var(--ha-card-background);
  border-top: 1px solid var(--ha-border-color);
  padding: 16px 24px;
  text-align: center;
  color: var(--ha-text-secondary-color);
  font-size: 14px;
}

.app-footer p {
  margin: 0;
}

/* Settings Menu */
.settings-menu-container {
  position: relative;
}

.settings-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: var(--ha-card-background);
  border: 1px solid var(--ha-border-color);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 220px;
  max-height: calc(100vh - 80px);
  overflow-y: auto;
  z-index: 1000;
  animation: slideDown 0.2s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.menu-item {
  width: 100%;
  padding: 12px 16px;
  border: none;
  background: transparent;
  color: var(--ha-text-primary-color);
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  transition: background 0.2s;
  text-decoration: none;
}

.menu-item:hover:not(:disabled) {
  background: var(--ha-hover-color);
}

.menu-item:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.menu-item i {
  font-size: 20px;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.menu-item span {
  flex: 1;
}

.menu-link {
  color: var(--ha-text-primary-color);
}

.menu-divider {
  height: 1px;
  background: var(--ha-border-color);
  margin: 8px 0;
}

.menu-section-title {
  padding: 8px 16px 4px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--ha-text-secondary-color);
  opacity: 0.7;
}

.menu-item-sponsor {
  color: #ea4aaa;
  font-weight: 500;
}

.menu-item-sponsor:hover:not(:disabled) {
  background: rgba(234, 74, 170, 0.1);
}

.menu-item-sponsor i {
  color: #ea4aaa;
}

/* Toggle Item */
.toggle-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  user-select: none;
}

.toggle-item.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.toggle-content {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.not-installed-label {
  font-size: 11px;
  color: var(--ha-text-secondary-color);
  font-weight: normal;
  opacity: 0.8;
}

.toggle-switch {
  width: 44px;
  height: 24px;
  background: var(--ha-border-color);
  border-radius: 12px;
  position: relative;
  transition: background 0.3s;
  flex-shrink: 0;
}

.toggle-switch.active {
  background: var(--ha-primary-color);
}

.toggle-switch.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.toggle-slider {
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: 2px;
  transition: transform 0.3s;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.toggle-switch.active .toggle-slider {
  transform: translateX(20px);
}

.menu-subitem {
  padding-left: 44px;
  font-size: 13px;
  opacity: 0.9;
}

/* ===== Mobile Responsive Styles ===== */
@media (max-width: 767px) {
  .app-sidebar {
    position: static;
    width: auto;
    flex-direction: row;
    overflow-x: auto;
    padding: 8px 12px;
    border-right: 0;
    border-bottom: 1px solid var(--ha-border-color);
  }

  .sidebar-label,
  .sidebar-spacer {
    display: none;
  }

  .sidebar-item {
    width: auto;
    white-space: nowrap;
  }

  .sidebar-item span {
    display: none;
  }

  .app-main {
    margin-left: 0;
  }

  .settings-grid {
    grid-template-columns: 1fr;
  }

  .page-heading h2 {
    font-size: 23px;
  }

  /* App header */
  .app-header {
    padding: 12px 16px;
  }

  .header-content {
    gap: 12px;
  }

  .header-left {
    gap: 8px;
  }

  .header-left h1 {
    font-size: 16px;
  }

  .header-left i {
    font-size: 24px;
  }

  .beta-badge {
    font-size: 9px;
    padding: 2px 6px;
  }

  /* Hide "BETA" text on very small screens, show only on 400px+ */
  @media (max-width: 399px) {
    .beta-badge {
      display: none;
    }
  }

  /* Icon buttons - increase touch targets */
  .icon-button {
    min-width: 44px;
    min-height: 44px;
  }

  /* Settings menu - full width on mobile */
  .settings-menu {
    right: 0;
    left: auto;
    width: calc(100vw - 32px);
    max-width: 320px;
  }

  /* App main content */
  .app-main {
    padding: 16px;
  }

  /* Footer */
  .app-footer {
    padding: 12px 16px;
    font-size: 11px;
  }

  .app-footer p {
    text-align: center;
  }
}

/* Tablet adjustments */
@media (min-width: 768px) and (max-width: 1023px) {
  .app-main {
    padding: 20px;
  }

  .settings-menu {
    max-width: 300px;
  }
}

/* Very small screens (< 360px) */
@media (max-width: 359px) {
  .header-left h1 {
    font-size: 14px;
  }

  .app-main {
    padding: 12px;
  }
}
</style>
