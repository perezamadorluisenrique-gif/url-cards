import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.convert': '将网址转换为卡片',
  'command.refresh': '刷新卡片',
  'command.saveImages': '保存此笔记中所有卡片的图片',

  'card.error': '卡片错误：{error}',
  'card.error.format': 'cardlink 代码块由类似 "url: https://example.com" 的行组成。',
  'card.error.missing': '该代码块需要 "url" 和 "title"。',
  'card.error.scheme': 'url 必须以 http:// 或 https:// 开头。',
  'card.copyAddress': '复制地址',

  'notice.conflict': 'URL Cards：另一个插件（可能是 Auto Card Link）已在绘制 cardlink 代码块，所以仍由它绘制。关闭它并重启 URL Cards，才会由 URL Cards 绘制。命令仍然可用。',
  'notice.addressCopied': '地址已复制',
  'notice.loading': '正在加载页面…',
  'notice.savingImages': '正在保存图片…',
  'notice.noImages': '此笔记中没有带可保存图片的卡片。',
  'notice.saved.one': '已保存 1 张图片。',
  'notice.saved.other': '已保存 {count} 张图片。',
  'notice.savedFailed.one': '已保存 1 张图片。{failed} 张无法保存，仍保留为网址。',
  'notice.savedFailed.other': '已保存 {count} 张图片。{failed} 张无法保存，仍保留为网址。',
  'notice.noAddress': '此行没有网址。',
  'notice.notPublic': '此地址不是公开网页。',
  'notice.noDetails': '该页面没有提供详细信息；卡片只显示其地址。',

  'settings.cardOnPaste.name': '粘贴地址时生成卡片',
  'settings.cardOnPaste.desc': '在空行中粘贴单独的地址时，会请求该页面以读取其标题、描述和图片，并把地址变成卡片。该地址会被发送到对应网站。关闭后只使用命令。',
  'settings.saveImages.name': '将卡片图片保存到库中',
  'settings.saveImages.desc': '创建或刷新卡片时，把它的图片和网站图标下载到你的库中，并让卡片指向这些文件，这样离线时也能正常显示，打开笔记时也不会联系任何服务器。超过 5 MB 的图片或不是图片的内容仍保留为网址。命令“{command}”会对已有的卡片做同样的事，无论此设置如何。',
  'settings.imageFolder.name': '已保存卡片图片的文件夹',
  'settings.imageFolder.desc': '留空则使用 Obsidian“文件与链接”中设置的附件文件夹。',
  'settings.imageFolder.placeholder': '附件文件夹',
  'settings.loadImages.name': '显示来自网络的图片',
  'settings.loadImages.desc': '卡片会从代码块中保存的地址加载缩略图和网站图标，这会让那些服务器知道你打开了该笔记。关闭后只显示文字；已保存在库中的图片仍会加载。',
};

export default zh;
