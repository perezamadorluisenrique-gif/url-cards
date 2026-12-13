// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.convert': 'Convert URL to card',
  'command.refresh': 'Refresh card',
  'command.saveImages': 'Save the images of every card in this note',

  // Card
  'card.error': 'Card error: {error}',
  'card.error.format': 'a cardlink block holds lines like "url: https://example.com".',
  'card.error.missing': 'the block needs "url" and "title".',
  'card.error.scheme': 'the url must start with http:// or https://.',
  'card.copyAddress': 'Copy address',

  // Notices
  'notice.conflict': 'URL Cards: another plugin, probably Auto Card Link, already draws cardlink blocks, so it keeps drawing them. Turn it off and restart URL Cards to have URL Cards draw them. The commands still work.',
  'notice.addressCopied': 'Address copied',
  'notice.loading': 'Loading page…',
  'notice.savingImages': 'Saving images…',
  'notice.noImages': 'No card in this note has an image to save.',
  'notice.saved.one': '1 image saved.',
  'notice.saved.other': '{count} images saved.',
  'notice.savedFailed.one': '1 image saved. {failed} could not be saved and stay web addresses.',
  'notice.savedFailed.other': '{count} images saved. {failed} could not be saved and stay web addresses.',
  'notice.noAddress': 'No web address on this line.',
  'notice.notPublic': 'This address is not a public web page.',
  'notice.noDetails': 'The page gave no details; the card shows only its address.',

  // Settings
  'settings.cardOnPaste.name': 'Make a card when pasting an address',
  'settings.cardOnPaste.desc': 'When you paste a lone address on an empty line, the page is requested to read its title, description and image, and the address becomes a card. The address is sent to the site. Turn this off to use only the command.',
  'settings.saveImages.name': 'Save card images in the vault',
  'settings.saveImages.desc': 'When you make or refresh a card, download its image and site icon into your vault and point the card at those files, so it still looks right offline and no server is contacted when you open the note. Images over 5 MB, or that are not images, stay web addresses. The command "{command}" does the same for cards you already have, whatever this setting says.',
  'settings.imageFolder.name': 'Folder for saved card images',
  'settings.imageFolder.desc': 'Leave empty to use the attachment folder set in Obsidian\'s Files and links.',
  'settings.imageFolder.placeholder': 'Attachment folder',
  'settings.loadImages.name': 'Show images from the web',
  'settings.loadImages.desc': 'Cards load their thumbnail and site icon from the addresses saved in the block, which tells those servers you opened the note. Turn this off to show text only; images saved in your vault still load.',
} as const;

export default en;
