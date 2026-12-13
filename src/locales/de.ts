import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.convert': 'URL in Karte umwandeln',
  'command.refresh': 'Karte aktualisieren',
  'command.saveImages': 'Bilder aller Karten in dieser Notiz speichern',

  'card.error': 'Kartenfehler: {error}',
  'card.error.format': 'Ein cardlink-Block besteht aus Zeilen wie „url: https://example.com“.',
  'card.error.missing': 'Der Block braucht „url“ und „title“.',
  'card.error.scheme': 'Die url muss mit http:// oder https:// beginnen.',
  'card.copyAddress': 'Adresse kopieren',

  'notice.conflict': 'URL Cards: Ein anderes Plugin, wahrscheinlich Auto Card Link, zeichnet cardlink-Blöcke bereits und tut das weiter. Schalte es aus und starte URL Cards neu, damit URL Cards sie zeichnet. Die Befehle funktionieren weiterhin.',
  'notice.addressCopied': 'Adresse kopiert',
  'notice.loading': 'Seite wird geladen …',
  'notice.savingImages': 'Bilder werden gespeichert …',
  'notice.noImages': 'Keine Karte in dieser Notiz hat ein Bild zum Speichern.',
  'notice.saved.one': '1 Bild gespeichert.',
  'notice.saved.other': '{count} Bilder gespeichert.',
  'notice.savedFailed.one': '1 Bild gespeichert. {failed} konnten nicht gespeichert werden und bleiben Webadressen.',
  'notice.savedFailed.other': '{count} Bilder gespeichert. {failed} konnten nicht gespeichert werden und bleiben Webadressen.',
  'notice.noAddress': 'In dieser Zeile steht keine Webadresse.',
  'notice.notPublic': 'Diese Adresse ist keine öffentliche Webseite.',
  'notice.noDetails': 'Die Seite lieferte keine Details; die Karte zeigt nur ihre Adresse.',

  'settings.cardOnPaste.name': 'Beim Einfügen einer Adresse eine Karte erstellen',
  'settings.cardOnPaste.desc': 'Fügst du eine einzelne Adresse in eine leere Zeile ein, wird die Seite abgerufen, um Titel, Beschreibung und Bild zu lesen, und die Adresse wird zur Karte. Die Adresse wird an die Website gesendet. Schalte dies aus, um nur den Befehl zu verwenden.',
  'settings.saveImages.name': 'Kartenbilder im Vault speichern',
  'settings.saveImages.desc': 'Beim Erstellen oder Aktualisieren einer Karte werden ihr Bild und das Website-Symbol in deinen Vault geladen und die Karte verweist auf diese Dateien, damit sie offline richtig aussieht und beim Öffnen der Notiz kein Server kontaktiert wird. Bilder über 5 MB oder Dateien, die keine Bilder sind, bleiben Webadressen. Der Befehl „{command}“ macht dasselbe für vorhandene Karten, unabhängig von dieser Einstellung.',
  'settings.imageFolder.name': 'Ordner für gespeicherte Kartenbilder',
  'settings.imageFolder.desc': 'Leer lassen, um den in Obsidians „Dateien & Links“ festgelegten Anhangsordner zu verwenden.',
  'settings.imageFolder.placeholder': 'Anhangsordner',
  'settings.loadImages.name': 'Bilder aus dem Web anzeigen',
  'settings.loadImages.desc': 'Karten laden Vorschaubild und Website-Symbol von den im Block gespeicherten Adressen, wodurch diese Server erfahren, dass du die Notiz geöffnet hast. Schalte dies aus, um nur Text anzuzeigen; im Vault gespeicherte Bilder werden weiterhin geladen.',
};

export default de;
