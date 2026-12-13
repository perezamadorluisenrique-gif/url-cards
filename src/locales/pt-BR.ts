import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.convert': 'Converter URL em cartão',
  'command.refresh': 'Atualizar cartão',
  'command.saveImages': 'Salvar as imagens de todos os cartões desta nota',

  'card.error': 'Erro no cartão: {error}',
  'card.error.format': 'um bloco cardlink contém linhas como "url: https://example.com".',
  'card.error.missing': 'o bloco precisa de "url" e "title".',
  'card.error.scheme': 'a url deve começar com http:// ou https://.',
  'card.copyAddress': 'Copiar endereço',

  'notice.conflict': 'URL Cards: outro plugin, provavelmente o Auto Card Link, já desenha os blocos cardlink e continua desenhando. Desative-o e reinicie o URL Cards para que o URL Cards os desenhe. Os comandos continuam funcionando.',
  'notice.addressCopied': 'Endereço copiado',
  'notice.loading': 'Carregando a página…',
  'notice.savingImages': 'Salvando imagens…',
  'notice.noImages': 'Nenhum cartão desta nota tem uma imagem para salvar.',
  'notice.saved.one': '1 imagem salva.',
  'notice.saved.other': '{count} imagens salvas.',
  'notice.savedFailed.one': '1 imagem salva. {failed} não puderam ser salvas e continuam como endereços web.',
  'notice.savedFailed.other': '{count} imagens salvas. {failed} não puderam ser salvas e continuam como endereços web.',
  'notice.noAddress': 'Não há endereço web nesta linha.',
  'notice.notPublic': 'Este endereço não é uma página web pública.',
  'notice.noDetails': 'A página não forneceu detalhes; o cartão mostra apenas o endereço.',

  'settings.cardOnPaste.name': 'Criar um cartão ao colar um endereço',
  'settings.cardOnPaste.desc': 'Ao colar um endereço sozinho numa linha vazia, a página é solicitada para ler título, descrição e imagem, e o endereço vira um cartão. O endereço é enviado ao site. Desative para usar apenas o comando.',
  'settings.saveImages.name': 'Salvar as imagens dos cartões no cofre',
  'settings.saveImages.desc': 'Ao criar ou atualizar um cartão, baixa a imagem e o ícone do site para o seu cofre e faz o cartão apontar para esses arquivos, para que continue bonito offline e nenhum servidor seja contatado ao abrir a nota. Imagens com mais de 5 MB, ou que não sejam imagens, continuam como endereços web. O comando "{command}" faz o mesmo com os cartões que você já tem, qualquer que seja esta configuração.',
  'settings.imageFolder.name': 'Pasta das imagens de cartões salvas',
  'settings.imageFolder.desc': 'Deixe vazio para usar a pasta de anexos definida em "Arquivos e links" do Obsidian.',
  'settings.imageFolder.placeholder': 'Pasta de anexos',
  'settings.loadImages.name': 'Mostrar imagens da web',
  'settings.loadImages.desc': 'Os cartões carregam a miniatura e o ícone do site a partir dos endereços salvos no bloco, o que avisa esses servidores de que você abriu a nota. Desative para mostrar apenas texto; as imagens salvas no seu cofre continuam sendo carregadas.',
};

export default ptBR;
