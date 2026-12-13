import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.convert': 'URL をカードに変換',
  'command.refresh': 'カードを更新',
  'command.saveImages': 'このノート内のすべてのカードの画像を保存',

  'card.error': 'カードのエラー：{error}',
  'card.error.format': 'cardlink ブロックは「url: https://example.com」のような行で構成します。',
  'card.error.missing': 'ブロックには "url" と "title" が必要です。',
  'card.error.scheme': 'url は http:// または https:// で始まる必要があります。',
  'card.copyAddress': 'アドレスをコピー',

  'notice.conflict': 'URL Cards：別のプラグイン（おそらく Auto Card Link）がすでに cardlink ブロックを描画しているため、そちらが引き続き描画します。URL Cards に描画させるには、そのプラグインをオフにして URL Cards を再起動してください。コマンドは引き続き使えます。',
  'notice.addressCopied': 'アドレスをコピーしました',
  'notice.loading': 'ページを読み込み中…',
  'notice.savingImages': '画像を保存中…',
  'notice.noImages': 'このノートには、保存できる画像を持つカードがありません。',
  'notice.saved.one': '画像 1 件を保存しました。',
  'notice.saved.other': '画像 {count} 件を保存しました。',
  'notice.savedFailed.one': '画像 1 件を保存しました。{failed} 件は保存できず、ウェブアドレスのままです。',
  'notice.savedFailed.other': '画像 {count} 件を保存しました。{failed} 件は保存できず、ウェブアドレスのままです。',
  'notice.noAddress': 'この行にウェブアドレスはありません。',
  'notice.notPublic': 'このアドレスは公開ウェブページではありません。',
  'notice.noDetails': 'ページから詳細を取得できなかったため、カードにはアドレスだけが表示されます。',

  'settings.cardOnPaste.name': 'アドレスを貼り付けたときにカードを作成',
  'settings.cardOnPaste.desc': '空行に単独のアドレスを貼り付けると、ページにアクセスしてタイトル・説明・画像を読み取り、アドレスをカードにします。アドレスはそのサイトに送信されます。オフにするとコマンドのみで作成します。',
  'settings.saveImages.name': 'カードの画像を保管庫に保存',
  'settings.saveImages.desc': 'カードを作成または更新するときに、画像とサイトのアイコンを保管庫にダウンロードし、カードがそれらのファイルを指すようにします。オフラインでも正しく表示され、ノートを開いてもサーバーに接続しません。5 MB を超える画像や画像でないものはウェブアドレスのままです。コマンド「{command}」は、この設定に関係なく、既存のカードにも同じ処理を行います。',
  'settings.imageFolder.name': '保存したカード画像のフォルダー',
  'settings.imageFolder.desc': '空欄の場合は、Obsidian の「ファイルとリンク」で設定した添付ファイルのフォルダーを使います。',
  'settings.imageFolder.placeholder': '添付ファイルのフォルダー',
  'settings.loadImages.name': 'ウェブの画像を表示',
  'settings.loadImages.desc': 'カードは、ブロックに保存されたアドレスからサムネイルとサイトのアイコンを読み込むため、ノートを開いたことがそれらのサーバーに伝わります。オフにするとテキストのみを表示します。保管庫に保存した画像は引き続き読み込まれます。',
};

export default ja;
