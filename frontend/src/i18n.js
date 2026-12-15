import { ref } from 'vue'

// Lightweight frontend localization. German is the default locale; English is the
// switchable fallback. Unknown strings remain
// unchanged so API values, command keys, entity IDs and technical identifiers are safe.
const de = {
  'Settings': 'Einstellungen',
  'Integration Settings': 'Integrationseinstellungen',
  'SmartIR Integration': 'SmartIR-Integration',
  '(Not Installed)': '(Nicht installiert)',
  'SmartIR is not installed': 'SmartIR ist nicht installiert',
  'SmartIR on GitHub': 'SmartIR auf GitHub',
  'Updating...': 'Wird aktualisiert ...',
  'Update Device Index': 'Geräteindex aktualisieren',
  'Diagnostics': 'Diagnose',
  'Copy Diagnostics': 'Diagnose kopieren',
  'Download Diagnostics': 'Diagnose herunterladen',
  'Help & Support': 'Hilfe & Support',
  'Documentation': 'Dokumentation',
  'Report Issue': 'Problem melden',
  'Community': 'Community',
  'HA Forum Discussion': 'HA-Forum-Diskussion',
  'Reddit Discussion': 'Reddit-Diskussion',
  'Project': 'Projekt',
  'GitHub Repository': 'GitHub-Repository',
  'Support on Ko-fi': 'Auf Ko-fi unterstützen',
  'Broadlink Manager v2': 'Broadlink Manager v2',
  'Welcome to Broadlink Manager v2!': 'Willkommen beim Broadlink Manager v2!',
  'Manage your IR/RF devices with a modern Vue 3 interface': 'Verwalte deine IR-/RF-Geräte mit einer modernen Vue-3-Oberfläche',
  'Dismiss': 'Schließen',
  'Device': 'Gerät',
  'Devices': 'Geräte',
  'New': 'Neu',
  'Untracked Devices': 'Nicht erfasste Geräte',
  'Discovered Devices': 'Gefundene Geräte',
  'All Controller Devices': 'Alle Steuergeräte',
  'All Areas': 'Alle Bereiche',
  'All Types': 'Alle Typen',
  'Light': 'Licht',
  'Fan': 'Lüfter',
  'Switch': 'Schalter',
  'Media Player': 'Medienplayer',
  'Cover': 'Abdeckung',
  'Climate': 'Klima',
  'Loading devices...': 'Geräte werden geladen ...',
  'No Devices Yet': 'Noch keine Geräte',
  'Get started by adding your first managed device': 'Beginne, indem du dein erstes verwaltetes Gerät hinzufügst',
  'No devices match your filters': 'Keine Geräte entsprechen den Filtern',
  'Try adjusting your search or filter criteria': 'Passe deine Suche oder Filterkriterien an',
  'Syncing Areas': 'Bereiche werden synchronisiert',
  'Room/Area': 'Raum/Bereich',
  'Type': 'Typ',
  'Commands': 'Befehle',
  'Actions': 'Aktionen',
  'Profile': 'Profil',
  'Learn Command': 'Befehl lernen',
  'Learn IR Commands': 'IR-Befehle lernen',
  'Command Name': 'Befehlsname',
  'Enter a descriptive name for this command': 'Gib einen beschreibenden Namen für diesen Befehl ein',
  'Command Type': 'Befehlstyp',
  'IR (Infrared)': 'IR (Infrarot)',
  'RF (Radio Frequency)': 'RF (Funkfrequenz)',
  'Infrared (IR) - Most common for AC, TV, etc.': 'Infrarot (IR) – häufig für Klimaanlagen, Fernseher usw.',
  'Radio Frequency (RF) - For RF remotes': 'Funkfrequenz (RF) – für Funkfernbedienungen',
  'Start Learning': 'Lernen starten',
  'Preparing Device...': 'Gerät wird vorbereitet ...',
  'Preparing device...': 'Gerät wird vorbereitet ...',
  'Connecting and authenticating with Broadlink device': 'Verbindung und Authentifizierung mit dem Broadlink-Gerät',
  'Please wait, this takes a few seconds': 'Bitte warten, dies dauert einige Sekunden',
  'Learning IR Command': 'IR-Befehl wird gelernt',
  'Point your remote at the Broadlink device and press the button': 'Richte deine Fernbedienung auf das Broadlink-Gerät und drücke die Taste',
  'Cancel': 'Abbrechen',
  'Close': 'Schließen',
  'Try Again': 'Erneut versuchen',
  'Command Learned Successfully!': 'Befehl erfolgreich gelernt!',
  'Name:': 'Name:',
  'Frequency:': 'Frequenz:',
  'Data Length:': 'Datenlänge:',
  'Test Command:': 'Befehl testen:',
  'Test': 'Testen',
  'Save': 'Speichern',
  'Search': 'Suchen',
  'Select': 'Auswählen',
  'Loading...': 'Wird geladen ...',
  'Error Details': 'Fehlerdetails',
  'Request Information': 'Anfrageinformationen',
  'Response Information': 'Antwortinformationen',
  'Browser Information': 'Browserinformationen',
  'Application State': 'Anwendungsstatus',
  'Stack Trace': 'Stacktrace',
  'SmartIR Not Installed': 'SmartIR nicht installiert',
  'Delete Untracked Device': 'Nicht erfasstes Gerät löschen',
  'This action cannot be undone.': 'Diese Aktion kann nicht rückgängig gemacht werden.',
  'Device Name': 'Gerätename',
  'Friendly name for this device': 'Lesbarer Name für dieses Gerät',
  'Entity Type': 'Entitätstyp',
  '-- Select Type --': '-- Typ auswählen --',
  'Switch': 'Schalter',
  'Cover (Blinds/Curtains)': 'Abdeckung (Jalousien/Vorhänge)',
  'SmartIR detected! Climate entities will be created via SmartIR profiles.': 'SmartIR erkannt! Klima-Entitäten werden über SmartIR-Profile erstellt.',
  'SmartIR Required': 'SmartIR erforderlich',
  'Climate entities (AC, heaters) require SmartIR integration.': 'Klima-Entitäten (Klimaanlagen, Heizungen) benötigen die SmartIR-Integration.',
  'SmartIR': 'SmartIR',
  'Device Type': 'Gerätetyp',
  '-- Select Device Type --': '-- Gerätetyp auswählen --',
  'Broadlink Device (Learn IR and RF Codes)': 'Broadlink-Gerät (IR- und RF-Codes lernen)',
  'Cannot change device type after creation': 'Der Gerätetyp kann nach der Erstellung nicht geändert werden',
  'Using pre-configured codes from SmartIR repository': 'Vorkonfigurierte Codes aus dem SmartIR-Repository verwenden',
  'Learn and store your own IR and RF codes': 'Eigene IR- und RF-Codes lernen und speichern',
  'Area': 'Bereich',
  'Icon': 'Symbol',
  'Remote Device': 'Fernbedienungsgerät',
  '-- Select Remote Device --': '-- Fernbedienungsgerät auswählen --',
  'SmartIR Device Configuration': 'SmartIR-Gerätekonfiguration',
  'Climate Device Configuration': 'Klima-Gerätekonfiguration',
  'Quick Mode (Recommended)': 'Schnellmodus (empfohlen)',
  'Complete Mode': 'Vollständiger Modus',
  'Learn one temperature per mode combination': 'Eine Temperatur pro Moduskombination lernen',
  'Learn all temperature combinations': 'Alle Temperaturkombinationen lernen',
  'commands': 'Befehle',
  'Complete mode will require learning': 'Der vollständige Modus erfordert das Lernen von',
  'This includes all combinations of modes': 'Dies umfasst alle Kombinationen aus Modi',
  'Estimated time:': 'Geschätzte Zeit:',
  'at ~30 seconds per command': 'bei etwa 30 Sekunden pro Befehl',
  'Define the full temperature range your device supports. You\'ll select one temperature to learn below.': 'Lege den vollständigen Temperaturbereich deines Geräts fest. Darunter wählst du eine Temperatur zum Lernen aus.',
  'Define the temperature range. All temperatures in this range will be learned.': 'Lege den Temperaturbereich fest. Alle Temperaturen in diesem Bereich werden gelernt.',
  'Required by the active SmartIR fork (litinoveweedle). Defaults to Celsius.': 'Erforderlich für den aktiven SmartIR-Fork (litinoveweedle). Standardmäßig Celsius.',
  'Whole degrees': 'Ganze Grad',
  'Half degrees': 'Halbe Grad',
  'Representative Temperature to Learn': 'Zu lernende Referenztemperatur',
  'This temperature will be learned for all mode combinations. The device profile will still show the full range': 'Diese Temperatur wird für alle Moduskombinationen gelernt. Das Geräteprofil zeigt weiterhin den vollständigen Bereich',
  'Select all modes your device supports': 'Wähle alle Modi aus, die dein Gerät unterstützt',
  'Select common fan speeds or add custom modes': 'Wähle übliche Lüfterstufen aus oder füge eigene Modi hinzu',
  'Select all swing modes your device supports': 'Wähle alle Schwenkmodi aus, die dein Gerät unterstützt',
  'Select all preset modes your device supports': 'Wähle alle Voreinstellungsmodi aus, die dein Gerät unterstützt',
  'Off': 'Aus',
  'Fan Only': 'Nur Lüfter',
  'Dry': 'Entfeuchten',
  'Swing Modes (Optional)': 'Schwenkmodi (optional)',
  'Preset Modes (Optional)': 'Voreinstellungsmodi (optional)',
  'Sensors (Optional)': 'Sensoren (optional)',
  'Preview & Save': 'Vorschau & Speichern',
  'Profile Builder': 'Profil-Builder',
  'Media Player Configuration': 'Medienplayer-Konfiguration',
  'Fan Configuration': 'Lüfter-Konfiguration',
  'Light Configuration': 'Licht-Konfiguration',
  'Learn Commands': 'Befehle lernen',
  'Device Info': 'Geräteinformationen',
  'Back': 'Zurück',
  'Next': 'Weiter',
  'Continue': 'Fortfahren',
  'Save': 'Speichern',
  'Edit SmartIR Profile': 'SmartIR-Profil bearbeiten',
  'SmartIR Configuration Setup': 'SmartIR-Konfiguration einrichten',
  'Configuration Migration Needed': 'Konfigurationsmigration erforderlich',
  'We detected existing platform entries in your configuration.yaml:': 'Vorhandene Plattformeinträge in deiner configuration.yaml wurden erkannt:',
  'Home Assistant Configuration': 'Home-Assistant-Konfiguration',
  'Installation Steps': 'Installationsschritte',
  'Preview & Save': 'Vorschau & Speichern',
  'YAML Config': 'YAML-Konfiguration',
  'Get Next Code Number': 'Nächste Codenummer ermitteln',
  'Custom device codes start at 10000. Check your SmartIR codes directory to find the next available number.': 'Eigene Gerätecodes beginnen bei 10000. Prüfe dein SmartIR-Codeverzeichnis, um die nächste freie Nummer zu ermitteln.',
  'Copy YAML': 'YAML kopieren',
  'Save JSON File': 'JSON-Datei speichern',
  'Restart Home Assistant': 'Home Assistant neu starten',
  'Test Your Device': 'Gerät testen',

  'Configuration': 'Konfiguration',
  'Temperature Range': 'Temperaturbereich',
  'Temperature Unit': 'Temperatureinheit',
  'Precision': 'Genauigkeit',
  'Quick Mode': 'Schnellmodus',
  'Complete': 'Vollständig',
  'Recommended': 'Empfohlen',
  'Commands': 'Befehle',
  'Command': 'Befehl',
  'Temperature': 'Temperatur',
  'Minimum': 'Minimum',
  'Maximum': 'Maximum',
  'Fan Modes': 'Lüftermodi',
  'HVAC Modes': 'HLK-Modi',
  'Auto': 'Automatisch',
  'Cool': 'Kühlen',
  'Heat': 'Heizen',
  'Dry': 'Entfeuchten',
  'Off': 'Aus',
  'On': 'Ein',
  'Fan Only': 'Nur Lüfter',
  'Back': 'Zurück',
  'Next': 'Weiter',
  'Cancel': 'Abbrechen',
  'Save': 'Speichern',
  'Edit': 'Bearbeiten',
  'Preview': 'Vorschau',
  'Learn': 'Lernen',
  'Info': 'Informationen',
  'Device Info': 'Geräteinformationen',
  'Temperature Unit': 'Temperatureinheit',
  'Celsius (°C)': 'Celsius (°C)',
  'Fahrenheit (°F)': 'Fahrenheit (°F)',
  'Minimum Temperature': 'Mindesttemperatur',
  'Maximum Temperature': 'Höchsttemperatur',
  'Precision': 'Genauigkeit',
  'Supported HVAC Modes': 'Unterstützte HLK-Modi',
  'Fan Modes': 'Lüftermodi',
  'Swing Modes (Optional)': 'Schwenkmodi (optional)',
  'Preset Modes (Optional)': 'Voreinstellungsmodi (optional)',
  'Sensors (Optional)': 'Sensoren (optional)',
  'Temperature Sensor': 'Temperatursensor',
  'Humidity Sensor': 'Feuchtigkeitssensor',
  'Power Sensor': 'Leistungssensor',
  'Preview & Save': 'Vorschau & Speichern',
  'Profile Ready!': 'Profil bereit!',
  'Commands Learned': 'Gelernte Befehle',
  'Platform': 'Plattform',
  'HVAC Modes': 'HLK-Modi',
  'SmartIR Device Code JSON': 'SmartIR-Gerätecode-JSON',
  'Home Assistant Configuration': 'Home-Assistant-Konfiguration',
  'Installation Steps': 'Installationsschritte',
  'Save JSON File': 'JSON-Datei speichern',
  'Update Configuration': 'Konfiguration aktualisieren',
  'Restart Home Assistant': 'Home Assistant neu starten',
  'Test Your Device': 'Gerät testen',
  'Test SmartIR Code': 'SmartIR-Code testen',
  'Manufacturer': 'Hersteller',
  'Model': 'Modell',
  'Select device to test with...': 'Gerät zum Testen auswählen ...',
  'Sample Commands': 'Beispielbefehle',
  'All Modes': 'Alle Modi',
  'Cool': 'Kühlen',
  'Heat': 'Heizen',
  'Off': 'Aus',
  'All Fan Speeds': 'Alle Lüfterstufen',
  'Low': 'Niedrig',
  'Mid': 'Mittel',
  'High': 'Hoch',
  'Auto': 'Automatisch',
  'All Swing': 'Alle Schwenkmodi',
  'Stop': 'Stopp',
  'Swing': 'Schwenken',
  'No commands found in this code': 'Keine Befehle in diesem Code gefunden',
  'No commands match your filters': 'Keine Befehle entsprechen deinen Filtern',
  'Checking SmartIR installation...': 'SmartIR-Installation wird geprüft ...',
  'Refresh Status': 'Status aktualisieren',
  'Test Codes': 'Codes testen',
  'Next Steps:': 'Nächste Schritte:',
  'All Platforms': 'Alle Plattformen',
  'No Profiles Yet': 'Noch keine Profile',
  'Create your first SmartIR profile to get started': 'Erstelle dein erstes SmartIR-Profil, um zu beginnen',
  'Not Installed': 'Nicht installiert',
  'Why Install SmartIR?': 'Warum SmartIR installieren?',
  'Click to dismiss': 'Zum Schließen klicken',
  'Diagnostic summary copied to clipboard!': 'Diagnosezusammenfassung in die Zwischenablage kopiert!',
  'Diagnostic bundle downloaded!': 'Diagnosepaket heruntergeladen!',
  'Failed to copy diagnostics': 'Diagnose konnte nicht kopiert werden',
  'Failed to download diagnostics': 'Diagnose konnte nicht heruntergeladen werden',
  'Update Failed': 'Aktualisierung fehlgeschlagen',
  'Update Error': 'Aktualisierungsfehler',
  'Entity Generation Successful': 'Entitäten erfolgreich erstellt',
  'Entity Generation Completed with Errors': 'Entitätenerstellung mit Fehlern abgeschlossen',
  'Entity Generation Failed': 'Entitätenerstellung fehlgeschlagen',
  'Entity Generation Error': 'Fehler bei der Entitätenerstellung',
  'Unknown error': 'Unbekannter Fehler',
  'Failed to save device': 'Gerät konnte nicht gespeichert werden',
  'Failed to Save Device': 'Gerät konnte nicht gespeichert werden',
  'Failed to load profile for editing': 'Profil zum Bearbeiten konnte nicht geladen werden',
  'Failed to load manufacturers': 'Hersteller konnten nicht geladen werden',
  'Failed to load models': 'Modelle konnten nicht geladen werden',
  'Failed to load code': 'Code konnte nicht geladen werden',
  'No Device': 'Kein Gerät',
  'No profile data to download': 'Keine Profildaten zum Herunterladen vorhanden',
  'Download Error': 'Downloadfehler',
  'Error': 'Fehler',
  'Tested': 'Getestet',
  'Code Loaded': 'Code geladen',
  'Learning Method': 'Lernmethode',
  'Learning Methods': 'Lernmethoden',
  'Save Destination': 'Speicherziel',
  'Save Destination Options': 'Optionen für das Speicherziel',
  'Or Import Existing Code': 'Oder vorhandenen Code importieren',
  'Paste base64 encoded command code here...': 'Base64-codierten Befehlscode hier einfügen ...',
  'Suggested Commands': 'Vorgeschlagene Befehle',
  'From Your Other Devices': 'Von deinen anderen Geräten',
  'Custom command...': 'Benutzerdefinierter Befehl ...',
  'Enter custom command name': 'Benutzerdefinierten Befehlsnamen eingeben',
  'Tracked Commands': 'Verfolgte Befehle',
  'How it works:': 'So funktioniert es:',
  'Direct (Recommended)': 'Direkt (empfohlen)',
  'Both': 'Beide',
  'Legacy': 'Kompatibilitätsmodus',
  'Back': 'Zurück',
  'Next': 'Weiter',
  'Import Code': 'Code importieren',
  'Importing...': 'Wird importiert ...',
  'Learning...': 'Wird gelernt ...',
  'Ready!': 'Bereit!',
  'This may take up to 30 seconds': 'Dies kann bis zu 30 Sekunden dauern',
  'Connecting and authenticating with Broadlink device (this takes a few seconds)': 'Verbindung und Authentifizierung mit dem Broadlink-Gerät (dies dauert einige Sekunden)',
  'Turn device off': 'Gerät ausschalten',
  '1 command already learned. You can re-learn any command by clicking the delete icon and then "Learn Command".': '1 Befehl bereits gelernt. Du kannst jeden Befehl neu lernen, indem du auf das Löschsymbol und anschließend auf „Befehl lernen“ klickst.',
  'Mode: cool, Temp: 19°C, Fan: auto, Preset: sleep': 'Modus: Kühlen, Temperatur: 19 °C, Lüfter: automatisch, Voreinstellung: Schlafen',
  'Infrared (IR) - Most common for AC, TV, etc.': 'Infrarot (IR) – häufig für Klimaanlagen, Fernseher usw.',
  'Radio Frequency (RF) - For RF remotes': 'Funkfrequenz (RF) – für Funkfernbedienungen',
  'Broadlink Device': 'Broadlink-Gerät',
  'Commands will be learned using this device. To change it, edit the device.': 'Befehle werden mit diesem Gerät gelernt. Zum Ändern muss das Gerät bearbeitet werden.',
  'Direct mode enabled - Real-time progress via direct device connection': 'Direktmodus aktiviert – Fortschritt in Echtzeit über die direkte Geräteverbindung',
  'Fixed Frequency Learning:': 'Lernen mit fester Frequenz:',
  'Skip frequency sweep and learn at a specific frequency.': 'Frequenzsuche überspringen und mit einer bestimmten Frequenz lernen.',
  'Uses direct device communication for real-time progress and faster learning.': 'Verwendet die direkte Gerätekommunikation für Fortschritt in Echtzeit und schnelleres Lernen.',
  'Common frequencies: 433.92 MHz (EU/Asia), 315 MHz (North America), 434 MHz (some remotes).': 'Übliche Frequenzen: 433,92 MHz (EU/Asien), 315 MHz (Nordamerika), 434 MHz (einige Fernbedienungen).',
  'SmartIR Detected (v1.18.2)': 'SmartIR erkannt (v1.18.2)',
  'You can now create climate device profiles with full temperature and HVAC mode control.': 'Du kannst jetzt Klimageräteprofile mit vollständiger Temperatur- und HLK-Modussteuerung erstellen.',
  'Learn More': 'Mehr erfahren',
  'Got it': 'Verstanden',
  'No area': 'Kein Bereich',
  'Not Set': 'Nicht festgelegt',
  'Built with Vue 3.5.22': 'Erstellt mit Vue 3.5.22'
}

const replacements = [
  [/^(\d+) devices found$/, '$1 Geräte gefunden'],
  [/^Imported (\d+) commands from Broadlink storage$/, '$1 Befehle aus dem Broadlink-Speicher importiert'],
  [/^Synced (\d+) of (\d+) devices$/, '$1 von $2 Geräten synchronisiert'],
  [/^Loaded (\d+) commands$/, '$1 Befehle geladen'],
  [/^SmartIR Detected \((v[^)]+)\)$/, 'SmartIR erkannt ($1)'],
  [/^Built with Vue (.+)$/, 'Erstellt mit Vue $1'],
  [/^Command sent: (.+)$/, 'Befehl gesendet: $1'],
  [/^Failed to send (.+): (.+)$/, 'Befehl $1 konnte nicht gesendet werden: $2'],
  [/^Updated to v(.+) \((\d+) devices\)$/, 'Auf v$1 aktualisiert ($2 Geräte)']
]

const uiWords = {
  Welcome: 'Willkommen', Manage: 'Verwalte', your: 'deine', with: 'mit', modern: 'modernen', interface: 'Oberfläche',
  Settings: 'Einstellungen', Integration: 'Integration', Diagnostics: 'Diagnose', Help: 'Hilfe', Support: 'Support',
  Community: 'Community', Project: 'Projekt', Device: 'Gerät', Devices: 'Geräte', Found: 'gefunden', Loading: 'Wird geladen',
  Search: 'Suchen', Select: 'Auswählen', Save: 'Speichern', Delete: 'Löschen', Edit: 'Bearbeiten', Add: 'Hinzufügen',
  Remove: 'Entfernen', Update: 'Aktualisieren', Download: 'Herunterladen', Upload: 'Hochladen', Copy: 'Kopieren',
  Close: 'Schließen', Cancel: 'Abbrechen', Confirm: 'Bestätigen', Create: 'Erstellen', Learn: 'Lernen', Command: 'Befehl',
  Commands: 'Befehle', Name: 'Name', Type: 'Typ', Area: 'Bereich', Room: 'Raum', Status: 'Status', Error: 'Fehler',
  Failed: 'Fehlgeschlagen', Success: 'Erfolg', Successful: 'Erfolgreich', Warning: 'Warnung', Unknown: 'Unbekannt',
  Preparing: 'Wird vorbereitet', Connecting: 'Verbindung wird hergestellt', authenticating: 'Authentifizierung',
  Please: 'Bitte', wait: 'warten', seconds: 'Sekunden', minutes: 'Minuten', Test: 'Testen', Tested: 'Getestet',
  Profile: 'Profil', Profiles: 'Profile', Platform: 'Plattform', Manufacturer: 'Hersteller', Model: 'Modell',
  Climate: 'Klima', Fan: 'Lüfter', Light: 'Licht', Switch: 'Schalter', Cover: 'Abdeckung', Controller: 'Steuergerät',
  Temperature: 'Temperatur', Humidity: 'Feuchtigkeit', Power: 'Leistung', Frequency: 'Frequenz', Optional: 'Optional',
  Required: 'Erforderlich', Recommended: 'Empfohlen', Configuration: 'Konfiguration', Information: 'Informationen',
  Details: 'Details', Actions: 'Aktionen', All: 'Alle', None: 'Keine', No: 'Keine', Yes: 'Ja', New: 'Neu',
  Existing: 'Vorhanden', Current: 'Aktuell', Next: 'Nächste', Previous: 'Vorherige', Start: 'Starten', Stop: 'Stopp',
  Ready: 'Bereit', Installed: 'Installiert', Direct: 'Direkt', Legacy: 'Legacy', Mode: 'Modus', Modes: 'Modi',
  Speed: 'Geschwindigkeit', Speeds: 'Geschwindigkeiten', Low: 'Niedrig', Mid: 'Mittel', High: 'Hoch', Auto: 'Automatisch',
  Cool: 'Kühlen', Heat: 'Heizen', Off: 'Aus', On: 'Ein', Swing: 'Schwenken',  Code: 'Code', Steps: 'Schritte', Step: 'Schritt',
  command: 'Befehl', commands: 'Befehle', already: 'bereits', learned: 'gelernt',
  You: 'Du', can: 'kannst', re: 'neu', learn: 'lernen', any: 'jeden',
  by: 'indem', clicking: 'Klicken auf', the: 'das', delete: 'Löschen', icon: 'Symbol',
  and: 'und', then: 'anschließend', Press: 'Drücke', button: 'Taste',
  device: 'Gerät', devices: 'Geräte', found: 'gefunden', Point: 'Richte', your: 'deine',
  remote: 'Fernbedienung', directly: 'direkt', at: 'auf', wait: 'warte', for: 'auf',
  confirmation: 'Bestätigung', up: 'bis', seconds: 'Sekunden', COOL: 'KÜHLEN', auto: 'automatisch',
  sleep: 'Schlafen', Mode: 'Modus', Temp: 'Temperatur', Preset: 'Voreinstellung',
  Fan: 'Lüfter', Most: 'Häufigste', common: 'häufige', AC: 'Klimaanlagen', TV: 'Fernseher',
  Both: 'Beide', Import: 'Importieren', Existing: 'Vorhandenen', Code: 'Code', Built: 'Erstellt',
}

// Render safely in German until the current Home Assistant configuration is read.
export const locale = ref('de-DE')
export const localeSource = ref('home_assistant')
const supportedLocales = ['de-DE', 'en-US']
const sourceText = new WeakMap()
const sourceAttributes = new WeakMap()
let translating = false

export function setLocale(nextLocale, { override = true, source = 'manual' } = {}) {
  if (!supportedLocales.includes(nextLocale)) return
  locale.value = nextLocale
  localeSource.value = source
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('broadlink_locale', nextLocale)
    if (override) localStorage.setItem('broadlink_locale_override', nextLocale)
  }
  if (typeof document !== 'undefined') translateDom(document)
}

export async function initializeLocaleFromHomeAssistant() {
  const override = typeof localStorage !== 'undefined' ? localStorage.getItem('broadlink_locale_override') : null
  if (override && supportedLocales.includes(override)) {
    setLocale(override, { override: false, source: 'manual' })
    return
  }
  try {
    const response = await fetch('./api/config', { cache: 'no-store' })
    const config = await response.json()
    setLocale(config.language, { override: false, source: config.source || 'home_assistant' })
  } catch {
    setLocale('de-DE', { override: false, source: 'fallback' })
  }
}

export function useHomeAssistantLocale() {
  if (typeof localStorage !== 'undefined') localStorage.removeItem('broadlink_locale_override')
  return initializeLocaleFromHomeAssistant()
}

export function t(value) {
  if (value === null || value === undefined || typeof value !== 'string') return value
  if (locale.value === 'en-US') return value
  if (de[value]) return de[value]
  for (const [pattern, replacement] of replacements) {
    if (pattern.test(value)) return value.replace(pattern, replacement)
  }
  if (/\s/.test(value) && !/[/:@_]/.test(value)) {
    return value.replace(/\b[A-Za-z][A-Za-z-]*\b/g, (word) => uiWords[word] || word)
  }
  return value
}

function translateDom(root = document) {
  if (translating) return
  translating = true
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  for (const node of nodes) {
    if (!node.nodeValue.trim() || /^(script|style|textarea)$/i.test(node.parentElement?.tagName || '')) continue
    if (!sourceText.has(node)) sourceText.set(node, node.nodeValue)
    const original = sourceText.get(node)
    const translated = t(original.trim())
    const next = translated === original.trim() ? original : original.replace(original.trim(), translated)
    if (node.nodeValue !== next) {
      node.nodeValue = next
    }
  }
  root.querySelectorAll?.('[title],[placeholder],[aria-label]').forEach((el) => {
    if (!sourceAttributes.has(el)) sourceAttributes.set(el, {})
    const originals = sourceAttributes.get(el)
    for (const attr of ['title', 'placeholder', 'aria-label']) {
      if (el.hasAttribute(attr) && originals[attr] === undefined) originals[attr] = el.getAttribute(attr)
      if (originals[attr] !== undefined) el.setAttribute(attr, t(originals[attr]))
    }
  })
  translating = false
}

export function installI18n() {
  if (typeof document === 'undefined') return
  translateDom()
  const observer = new MutationObserver((mutations) => {
    if (translating) return
    for (const mutation of mutations) {
      if (mutation.type === 'childList' || mutation.type === 'characterData') {
        translateDom(mutation.target.nodeType === Node.ELEMENT_NODE ? mutation.target : document)
        break
      }
    }
  })
  observer.observe(document.body, { childList: true, subtree: true, characterData: true })
}
