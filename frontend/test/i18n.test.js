import test from 'node:test'
import assert from 'node:assert/strict'
import { locale, setLocale, t } from '../src/i18n.js'

test('German is the default locale', () => {
  setLocale('de-DE')
  assert.equal(locale.value, 'de-DE')
  assert.equal(t('Settings'), 'Einstellungen')
  assert.equal(t('No Devices Yet'), 'Noch keine Geräte')
})

test('technical identifiers and unknown English strings are preserved', () => {
  setLocale('de-DE')
  assert.equal(t('turn_on'), 'turn_on')
  assert.equal(t('media_player.living_room'), 'media_player.living_room')
  assert.equal(t('https://example.com/docs'), 'https://example.com/docs')
  assert.equal(t('A newly added technical value'), 'A newly added technical value')
})

test('dynamic UI messages are translated without changing values', () => {
  setLocale('de-DE')
  assert.equal(t('Imported 3 commands from Broadlink storage'), '3 Befehle aus dem Broadlink-Speicher importiert')
  assert.equal(t('Updated to v1.2.3 (4 devices)'), 'Auf v1.2.3 aktualisiert (4 Geräte)')
})

test('English is selectable as the fallback locale', () => {
  setLocale('en-US')
  assert.equal(locale.value, 'en-US')
  assert.equal(t('Settings'), 'Settings')
  setLocale('de-DE')
})
