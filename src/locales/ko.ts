import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.convert': 'URL을 카드로 변환',
  'command.refresh': '카드 새로 고침',
  'command.saveImages': '이 노트의 모든 카드 이미지 저장',

  'card.error': '카드 오류: {error}',
  'card.error.format': 'cardlink 블록은 "url: https://example.com" 같은 줄로 구성됩니다.',
  'card.error.missing': '블록에는 "url"과 "title"이 필요합니다.',
  'card.error.scheme': 'url은 http:// 또는 https://로 시작해야 합니다.',
  'card.copyAddress': '주소 복사',

  'notice.conflict': 'URL Cards: 다른 플러그인(아마도 Auto Card Link)이 이미 cardlink 블록을 그리고 있어 계속 그 플러그인이 그립니다. URL Cards가 그리게 하려면 해당 플러그인을 끄고 URL Cards를 다시 시작하세요. 명령은 계속 작동합니다.',
  'notice.addressCopied': '주소를 복사했습니다',
  'notice.loading': '페이지 불러오는 중…',
  'notice.savingImages': '이미지 저장 중…',
  'notice.noImages': '이 노트에는 저장할 이미지가 있는 카드가 없습니다.',
  'notice.saved.one': '이미지 1개를 저장했습니다.',
  'notice.saved.other': '이미지 {count}개를 저장했습니다.',
  'notice.savedFailed.one': '이미지 1개를 저장했습니다. {failed}개는 저장하지 못해 웹 주소로 남습니다.',
  'notice.savedFailed.other': '이미지 {count}개를 저장했습니다. {failed}개는 저장하지 못해 웹 주소로 남습니다.',
  'notice.noAddress': '이 줄에 웹 주소가 없습니다.',
  'notice.notPublic': '이 주소는 공개 웹 페이지가 아닙니다.',
  'notice.noDetails': '페이지에서 세부 정보를 얻지 못해 카드에는 주소만 표시됩니다.',

  'settings.cardOnPaste.name': '주소를 붙여넣을 때 카드 만들기',
  'settings.cardOnPaste.desc': '빈 줄에 주소만 붙여넣으면 해당 페이지에서 제목, 설명, 이미지를 읽어 와 주소가 카드로 바뀝니다. 주소는 해당 사이트로 전송됩니다. 끄면 명령으로만 만들 수 있습니다.',
  'settings.saveImages.name': '카드 이미지를 보관함에 저장',
  'settings.saveImages.desc': '카드를 만들거나 새로 고칠 때 이미지와 사이트 아이콘을 보관함에 내려받고 카드가 그 파일을 가리키게 하므로, 오프라인에서도 제대로 보이고 노트를 열 때 서버에 접속하지 않습니다. 5 MB를 넘거나 이미지가 아닌 것은 웹 주소로 남습니다. "{command}" 명령은 이 설정과 관계없이 이미 있는 카드에도 같은 작업을 합니다.',
  'settings.imageFolder.name': '저장된 카드 이미지 폴더',
  'settings.imageFolder.desc': '비워 두면 Obsidian의 "파일 및 링크"에 설정된 첨부 파일 폴더를 사용합니다.',
  'settings.imageFolder.placeholder': '첨부 파일 폴더',
  'settings.loadImages.name': '웹 이미지 표시',
  'settings.loadImages.desc': '카드는 블록에 저장된 주소에서 썸네일과 사이트 아이콘을 불러오므로, 노트를 열었다는 사실이 해당 서버에 전달됩니다. 끄면 텍스트만 표시하며, 보관함에 저장된 이미지는 계속 불러옵니다.',
};

export default ko;
