import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.convert': 'Convertir la URL en tarjeta',
  'command.refresh': 'Actualizar tarjeta',
  'command.saveImages': 'Guardar las imágenes de todas las tarjetas de esta nota',

  'card.error': 'Error de tarjeta: {error}',
  'card.error.format': 'un bloque cardlink contiene líneas como "url: https://example.com".',
  'card.error.missing': 'el bloque necesita "url" y "title".',
  'card.error.scheme': 'la url debe empezar por http:// o https://.',
  'card.copyAddress': 'Copiar dirección',

  'notice.conflict': 'URL Cards: otro plugin, probablemente Auto Card Link, ya dibuja los bloques cardlink, así que sigue dibujándolos. Desactívalo y reinicia URL Cards para que los dibuje URL Cards. Los comandos siguen funcionando.',
  'notice.addressCopied': 'Dirección copiada',
  'notice.loading': 'Cargando la página…',
  'notice.savingImages': 'Guardando imágenes…',
  'notice.noImages': 'Ninguna tarjeta de esta nota tiene una imagen que guardar.',
  'notice.saved.one': '1 imagen guardada.',
  'notice.saved.other': '{count} imágenes guardadas.',
  'notice.savedFailed.one': '1 imagen guardada. {failed} no se pudieron guardar y siguen como direcciones web.',
  'notice.savedFailed.other': '{count} imágenes guardadas. {failed} no se pudieron guardar y siguen como direcciones web.',
  'notice.noAddress': 'No hay ninguna dirección web en esta línea.',
  'notice.notPublic': 'Esta dirección no es una página web pública.',
  'notice.noDetails': 'La página no dio detalles; la tarjeta solo muestra su dirección.',

  'settings.cardOnPaste.name': 'Crear una tarjeta al pegar una dirección',
  'settings.cardOnPaste.desc': 'Al pegar una dirección sola en una línea vacía, se solicita la página para leer su título, descripción e imagen, y la dirección se convierte en tarjeta. La dirección se envía al sitio. Desactívalo para usar solo el comando.',
  'settings.saveImages.name': 'Guardar las imágenes de las tarjetas en la bóveda',
  'settings.saveImages.desc': 'Al crear o actualizar una tarjeta, descarga su imagen y el icono del sitio a tu bóveda y hace que la tarjeta apunte a esos archivos, para que se vea bien sin conexión y no se contacte ningún servidor al abrir la nota. Las imágenes de más de 5 MB, o que no sean imágenes, siguen como direcciones web. El comando «{command}» hace lo mismo con las tarjetas que ya tienes, sea cual sea este ajuste.',
  'settings.imageFolder.name': 'Carpeta para las imágenes de tarjetas guardadas',
  'settings.imageFolder.desc': 'Déjalo vacío para usar la carpeta de adjuntos definida en «Archivos y enlaces» de Obsidian.',
  'settings.imageFolder.placeholder': 'Carpeta de adjuntos',
  'settings.loadImages.name': 'Mostrar imágenes de la web',
  'settings.loadImages.desc': 'Las tarjetas cargan su miniatura y el icono del sitio desde las direcciones guardadas en el bloque, lo que avisa a esos servidores de que abriste la nota. Desactívalo para mostrar solo texto; las imágenes guardadas en tu bóveda se siguen cargando.',
};

export default es;
