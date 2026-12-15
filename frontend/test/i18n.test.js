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

test('command learning workflow is fully translated in German', () => {
  setLocale('de-DE')
  assert.equal(t('Learning Method'), 'Lernmethode')
  assert.equal(t('Save Destination'), 'Speicherziel')
  assert.equal(t('Or Import Existing Code'), 'Oder vorhandenen Code importieren')
  assert.equal(t('Paste base64 encoded command code here...'), 'Base64-codierten Befehlscode hier einfügen ...')
  assert.equal(t('Suggested Commands'), 'Vorgeschlagene Befehle')
  assert.equal(t('Custom command...'), 'Benutzerdefinierter Befehl ...')
  assert.equal(t('Tracked Commands'), 'Verfolgte Befehle')
  assert.equal(t('How it works:'), 'So funktioniert es:')
  assert.equal(t('Direct (Recommended)'), 'Direkt (empfohlen)')
  assert.equal(t('Both'), 'Beide')
  assert.equal(t('Legacy'), 'Kompatibilitätsmodus')
})

test('mixed SmartIR status text is translated without changing command values', () => {
  setLocale('de-DE')
  assert.equal(
    t('1 command already learned. You can re-learn any command by clicking the delete icon and then "Learn Command".'),
    '1 Befehl bereits gelernt. Du kannst jeden Befehl neu lernen, indem du auf das Löschsymbol und anschließend auf „Befehl lernen“ klickst.'
  )
  assert.equal(t('Turn device off'), 'Gerät ausschalten')
  assert.equal(t('Mode: cool, Temp: 19°C, Fan: auto, Preset: sleep'), 'Modus: Kühlen, Temperatur: 19 °C, Lüfter: automatisch, Voreinstellung: Schlafen')
})

test('dashboard status and banner text are translated in German', () => {
  setLocale('de-DE')
  assert.equal(t('SmartIR Detected (v1.18.2)'), 'SmartIR erkannt (v1.18.2)')
  assert.equal(t('You can now create climate device profiles with full temperature and HVAC mode control.'), 'Du kannst jetzt Klimageräteprofile mit vollständiger Temperatur- und HLK-Modussteuerung erstellen.')
  assert.equal(t('Learn More'), 'Mehr erfahren')
  assert.equal(t('Got it'), 'Verstanden')
  assert.equal(t('No area'), 'Kein Bereich')
  assert.equal(t('Not Set'), 'Nicht festgelegt')
  assert.equal(t('Built with Vue 3.5.22'), 'Erstellt mit Vue 3.5.22')
})

test('English is selectable as the fallback locale', () => {
  setLocale('en-US')
  assert.equal(locale.value, 'en-US')
  assert.equal(t('Settings'), 'Settings')
  setLocale('de-DE')
})
