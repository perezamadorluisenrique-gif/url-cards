import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.convert': 'Convertir l\'URL en carte',
  'command.refresh': 'Actualiser la carte',
  'command.saveImages': 'Enregistrer les images de toutes les cartes de cette note',

  'card.error': 'Erreur de carte : {error}',
  'card.error.format': 'un bloc cardlink contient des lignes comme « url: https://example.com ».',
  'card.error.missing': 'le bloc a besoin de « url » et « title ».',
  'card.error.scheme': 'l\'url doit commencer par http:// ou https://.',
  'card.copyAddress': 'Copier l\'adresse',

  'notice.conflict': 'URL Cards : un autre plugin, probablement Auto Card Link, dessine déjà les blocs cardlink et continue de le faire. Désactivez-le et redémarrez URL Cards pour qu\'URL Cards les dessine. Les commandes fonctionnent toujours.',
  'notice.addressCopied': 'Adresse copiée',
  'notice.loading': 'Chargement de la page…',
  'notice.savingImages': 'Enregistrement des images…',
  'notice.noImages': 'Aucune carte de cette note n\'a d\'image à enregistrer.',
  'notice.saved.one': '1 image enregistrée.',
  'notice.saved.other': '{count} images enregistrées.',
  'notice.savedFailed.one': '1 image enregistrée. {failed} n\'ont pas pu l\'être et restent des adresses web.',
  'notice.savedFailed.other': '{count} images enregistrées. {failed} n\'ont pas pu l\'être et restent des adresses web.',
  'notice.noAddress': 'Aucune adresse web sur cette ligne.',
  'notice.notPublic': 'Cette adresse n\'est pas une page web publique.',
  'notice.noDetails': 'La page n\'a fourni aucun détail ; la carte n\'affiche que son adresse.',

  'settings.cardOnPaste.name': 'Créer une carte au collage d\'une adresse',
  'settings.cardOnPaste.desc': 'Quand vous collez une adresse seule sur une ligne vide, la page est demandée pour lire son titre, sa description et son image, et l\'adresse devient une carte. L\'adresse est envoyée au site. Désactivez pour n\'utiliser que la commande.',
  'settings.saveImages.name': 'Enregistrer les images des cartes dans le coffre',
  'settings.saveImages.desc': 'Quand vous créez ou actualisez une carte, son image et l\'icône du site sont téléchargées dans votre coffre et la carte pointe vers ces fichiers : elle s\'affiche correctement hors ligne et aucun serveur n\'est contacté à l\'ouverture de la note. Les images de plus de 5 Mo, ou qui n\'en sont pas, restent des adresses web. La commande « {command} » fait la même chose pour les cartes existantes, quel que soit ce réglage.',
  'settings.imageFolder.name': 'Dossier des images de cartes enregistrées',
  'settings.imageFolder.desc': 'Laissez vide pour utiliser le dossier des pièces jointes défini dans « Fichiers et liens » d\'Obsidian.',
  'settings.imageFolder.placeholder': 'Dossier des pièces jointes',
  'settings.loadImages.name': 'Afficher les images du web',
  'settings.loadImages.desc': 'Les cartes chargent leur miniature et l\'icône du site depuis les adresses enregistrées dans le bloc, ce qui indique à ces serveurs que vous avez ouvert la note. Désactivez pour n\'afficher que le texte ; les images enregistrées dans votre coffre se chargent toujours.',
};

export default fr;
