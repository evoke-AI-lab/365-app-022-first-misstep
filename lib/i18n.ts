import type { KeptButton, KeptState } from './kept-work'

// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  aiCheck: 'AI 可能會出錯，使用前請先核對。',
  noCredit: '你現在沒有可用的 AI 額度',
  creditPage: '查看你的額度和原因',
  aiOff: '這裏尚未開通 AI。',
  answerUnusable: 'AI 的回應不完整或不合用，請再試一次。',
  checkInput: '請檢查你輸入的內容：可能沒有填寫，或者太長。',
  filesLabel: '附加檔案（可以不加）',
  filesKinds: '圖片、PDF、Word、PowerPoint 和 Excel（新舊版本）、RTF、OpenDocument、Pages、Keynote、Numbers、影片、文字檔，或整個資料夾。大小和數目不限。影片只看畫面，不聽聲音。',
  filesPrivacy: '檔案內容會傳送到 AI 服務。請先遮蓋學生的姓名和其他個人資料。',
  chooseFiles: '選擇檔案',
  chooseFolder: '選擇資料夾',
  dropFiles: '也可以把檔案或資料夾拖到這裏。',
  filesChosen: '已選 {count} 個檔案。AI 只知道編號，不知道檔案名稱，除非你在問題中寫出名稱。',
  removeFile: '移除 {name}',
  removeAllFiles: '全部移除',
  readingFiles: '正在讀第 {file} 個檔案，共 {files} 個。',
  notesOnFiles: '檔案較多，AI 會分開閱讀，已讀完 {notes} 部分。',
  filesUnreadable: '所選的檔案全部未能讀取，所以沒有問 AI。原因寫在每個檔案旁邊。',
  whyEmpty: '在這個檔案裏找不到可以讀取的文字或圖片。',
  whyUnsupported: '不支援這種檔案。如果是文件，請先存成 PDF；如果是壓縮檔，請先解壓，再加入裏面的檔案。',
  whyOldOffice: '這個檔案用了 1997 年之前的 Office 格式。請先用 Word、Excel 或 PowerPoint 開啟，再另存為新的格式或 PDF。',
  whyPassword: '這個檔案有密碼。請先移除密碼。',
  whyDamaged: '檔案損壞，或未能讀完。',
  whyPicture: '這個瀏覽器打不開這種圖片。請先存成 JPEG 或 PNG。',
  whyVideo: '這個瀏覽器播放不到這段影片。請先轉成 MP4（H.264）。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
  whyNoText: '在這個檔案裏找不到文字，而這種檔案裏的圖片不會讀。如果有圖片，請先存成 PDF。',
  whyOldIwork: '這個檔案用了 2013 年之前的 Pages、Keynote 或 Numbers 格式。請先用較新的版本開啟並儲存，或者存成 PDF。',
  whySound: '這是錄音或音樂。這裏的 AI 只會讀和看，不會聽。',
  whyGoogle: '這只是 Google 文件的連結，裏面沒有內容。請先在 Google 下載為 Word、Excel、PowerPoint 或 PDF。',
  whyGoogleLink: '這只是 Google 服務的連結，裏面沒有內容。請先在 Google 開啟，再把需要的內容存成 PDF 或截圖。',
  whyTooLong: '這個檔案的文字太多，未能讀完。請先分成幾個較小的檔案。',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  aiCheck: 'AI can be wrong. Check the answer before you use it.',
  noCredit: 'You have no AI credit to use at the moment',
  creditPage: 'See your credit, and why',
  aiOff: 'AI is not switched on here yet.',
  answerUnusable: 'The AI\'s answer was incomplete or could not be used. Please try again.',
  checkInput: 'Please check what you entered: something is missing or too long.',
  filesLabel: 'Add files (optional)',
  filesKinds: 'Pictures, PDF, Word, PowerPoint and Excel (old and new), RTF, OpenDocument, Pages, Keynote, Numbers, videos, text files, or a whole folder. Any size and any number. A video is watched, not listened to.',
  filesPrivacy: 'What is in the files is sent to the AI service. Cover the names and other personal details of pupils first.',
  chooseFiles: 'Choose files',
  chooseFolder: 'Choose a folder',
  dropFiles: 'You can also drop files or a folder here.',
  filesChosen: 'Files chosen: {count}. The AI knows them by their numbers, and by name only if you write the name in your question.',
  removeFile: 'Remove {name}',
  removeAllFiles: 'Remove all',
  readingFiles: 'Reading file {file} of {files}.',
  notesOnFiles: 'There is a lot to read, so the AI reads it in parts. Parts read so far: {notes}.',
  filesUnreadable: 'None of the files could be read, so the AI was not asked. The reason is beside each file.',
  whyEmpty: 'No text or picture that can be read was found in this file.',
  whyUnsupported: 'This kind of file cannot be read. If it is a document, save it as a PDF first. If it is a zip or another archive, unpack it first and add the files in it.',
  whyOldOffice: 'This file is in a format of Office from before 1997. Open it in Word, Excel or PowerPoint first, and save it in the new format or as a PDF.',
  whyPassword: 'This file has a password. Remove the password first.',
  whyDamaged: 'The file is damaged, or could not be read to its end.',
  whyPicture: 'This browser cannot open this kind of picture. Save it as JPEG or PNG first.',
  whyVideo: 'This browser cannot play this video. Convert it to MP4 (H.264) first.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
  whyNoText: 'No text was found in this file, and pictures in this kind of file are not read. If it has some, save it as a PDF first.',
  whyOldIwork: 'This file is in a format of Pages, Keynote or Numbers from before 2013. Open and save it in a newer version first, or save it as a PDF.',
  whySound: 'This is a sound recording or music. The AI here reads and looks, but does not listen.',
  whyGoogle: 'This is only a link to a Google file, with nothing in it. Download it from Google as Word, Excel, PowerPoint or PDF first.',
  whyGoogleLink: 'This is only a link to something at Google, with nothing in it. Open it there first, and save what you need as a PDF or a screenshot.',
  whyTooLong: 'There is more text in this file than can be read. Split it into smaller files first.',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

/**
 * What an app that keeps work (lib/kept-work.ts) says of it: each state, each button with what it asks first, and the two of the choice
 * in `two`. The button is the one that `button()` gives.
 */
export const keptWords: Record<KeptState | KeptButton | `${KeptButton}Ask` | 'elsewhereAsk' | 'chooseHere' | 'chooseAccount', Record<Locale, string>> = {
  off: { 'zh-HK': '作品只留在本頁。離開前請儲存作品檔。', en: 'Work stays on this page. Save a file before leaving.' },
  unseen: {
    'zh-HK': '你的 365 帳戶內有這個 App 的作品，但暫時未能載入，本頁會再嘗試。如已在本頁開始寫，請先儲存作品檔。',
    en: 'Your 365 account has work from this app, but it could not be loaded yet. This page will try again. If you have already started writing here, save a file first.',
  },
  left: {
    'zh-HK': '你的 365 帳戶內仍有這個 App 的作品。本頁之後的更改不再保留，離開前請儲存作品檔。',
    en: 'Your 365 account still has work from this app. Changes on this page are no longer kept. Save a file before leaving.',
  },
  saving: { 'zh-HK': '正在保留…', en: 'Keeping…' },
  kept: { 'zh-HK': '已保留在這部裝置。請不時儲存作品檔作備份。', en: 'Kept on this device. Save a file now and then as a backup.' },
  both: { 'zh-HK': '已保留在這部裝置和你的 365 帳戶。請不時儲存作品檔作備份。', en: 'Kept on this device and in your 365 account. Save a file now and then as a backup.' },
  account: { 'zh-HK': '已保留在你的 365 帳戶，這部裝置沒有副本。', en: 'Kept in your 365 account, with no copy on this device.' },
  two: {
    'zh-HK': '這裏的作品與 365 帳戶內的不同。請選擇繼續使用哪一份；另一份會被取代，請先儲存作品檔。',
    en: 'The work here and the work in your 365 account differ. Choose which one to go on with. It replaces the other, so save a file first.',
  },
  failed: { 'zh-HK': '未能保留。離開前請儲存作品檔。', en: 'Your work could not be kept. Save a file before leaving.' },
  elsewhere: {
    'zh-HK': '保留的作品已在另一個分頁改動，本頁不再自動保留。請儲存作品檔，或重新載入。',
    en: 'The kept work was changed in another tab, so this page keeps no more. Save a file, or reload.',
  },
  elsewhereAsk: {
    'zh-HK': '這個瀏覽器保留的可能是另一分頁較新的作品。要刪除那份作品嗎？請先儲存本頁的作品檔。',
    en: 'This browser may have newer work from another tab. Delete that copy? Save a file of this page first.',
  },
  unreadable: {
    'zh-HK': '未能讀取之前保留的作品。如要重新保留，請先刪除它。',
    en: 'The work that was kept cannot be read. To start again, delete it first.',
  },
  keep: { 'zh-HK': '在這部裝置保留', en: 'Keep on this device' },
  keepAsk: {
    'zh-HK': '請只在自己的裝置上保留。下次在這個瀏覽器開啟時，作品會自動出現。使用同一帳戶的人會看到它，這個網站的其他 App 亦可讀取，所以不要寫下私人資料。瀏覽器可能會清除作品，請另存作品檔作備份。',
    en: 'Only on your own device. Your work will be here the next time you open this page in this browser. Anyone who uses the same account will see it, and other apps on this website can read it, so write nothing private. The browser may clear it: save a file as a backup.',
  },
  keepBoth: { 'zh-HK': '在這部裝置及 365 帳戶保留', en: 'Keep here and in my 365 account' },
  keepBothAsk: {
    'zh-HK': '作品會保留在這部裝置，並存入你的 365 帳戶，讓你在其他裝置繼續。請只在自己的裝置上這樣做。使用同一帳戶的人會看到並可更改它，這個網站的其他 App 亦可讀取，營運 365 的人員技術上亦能讀取，所以不要寫下私人資料。作品會一直保留，直至你在這裏或 365 的「設定」刪除。請另存作品檔作備份。',
    en: 'Your work is kept on this device and in your 365 account, so that you can go on with it on another one. Only on your own device. Anyone who uses the same account can see and change it, other apps on this website can read it, and so can the people who run 365, so write nothing private. It stays until you delete it here or in the settings of 365. Save a file as a backup.',
  },
  forget: { 'zh-HK': '不再保留', en: 'Stop keeping' },
  forgetAsk: {
    'zh-HK': '要刪除這部裝置上保留的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work kept on this device? What is on this page stays. Save a file before leaving.',
  },
  forgetHere: { 'zh-HK': '從這部裝置移除', en: 'Remove from this device' },
  forgetHereAsk: {
    'zh-HK': '要移除這部裝置上的副本嗎？365 帳戶內的作品會保留。',
    en: 'Remove the copy on this device? The work in your 365 account stays.',
  },
  forgetAccount: { 'zh-HK': '從 365 帳戶刪除', en: 'Delete from my 365 account' },
  forgetAccountAsk: {
    'zh-HK': '要刪除 365 帳戶內的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work in your 365 account? What is on this page stays. Save a file before leaving.',
  },
  chooseHere: { 'zh-HK': '用這裏的作品', en: 'Use the work here' },
  chooseAccount: { 'zh-HK': '用 365 帳戶的作品', en: 'Use the one in my account' },
}

// Classroom interface. Question data is in the activity folder.
export const classroomTexts: Record<string,Record<Locale,string>> = {
  "k66e559ab12b0": {
    "zh-HK": "關閉",
    "en": "Close"
  },
  "kdbf2f1a0fb32": {
    "zh-HK": "已建立工作檔，可在本作品重新開啟。",
    "en": "Open the saved file here to resume."
  },
  "k5902114c52bf": {
    "zh-HK": "載入工作檔",
    "en": "Open project"
  },
  "k636f4f38bd61": {
    "zh-HK": "載入後會取代目前的進度。如要保留，請先下載原有工作檔。",
    "en": "Opening this file replaces this session. Save your current work first if you want to keep it."
  },
  "k97dd8d6de73f": {
    "zh-HK": "先儲存",
    "en": "Save first"
  },
  "k1800e4dbf3b7": {
    "zh-HK": "取消",
    "en": "Cancel"
  },
  "k454e67ce328c": {
    "zh-HK": "載入",
    "en": "Open"
  },
  "k4caa36f5d05c": {
    "zh-HK": "已載入工作檔。",
    "en": "Project opened."
  },
  "kdf10c5d6c7b4": {
    "zh-HK": "這份檔案不適用。請選擇本作品匯出的工作檔。",
    "en": "Choose a valid file previously saved from this activity."
  },
  "kc65c933569a5": {
    "zh-HK": "作品與顯示",
    "en": "Work and display"
  },
  "k559de1991d13": {
    "zh-HK": "匯出圖卡",
    "en": "Export a card"
  },
  "k89fa1b6c7de2": {
    "zh-HK": "下載工作檔",
    "en": "Save project"
  },
  "kade0b2af36a6": {
    "zh-HK": "開啟工作檔",
    "en": "Open project"
  },
  "k9901af49ec96": {
    "zh-HK": "教師手記與資料來源",
    "en": "Teaching notes and sources"
  },
  "k8ab674115cc3": {
    "zh-HK": "退出全螢幕",
    "en": "Exit full screen"
  },
  "kf46fc0c3957d": {
    "zh-HK": "全螢幕",
    "en": "Full screen"
  },
  "kf5acf9a9eed1": {
    "zh-HK": "重新開始",
    "en": "Start over"
  },
  "ka09f973fdea4": {
    "zh-HK": "活動內容只在這一頁處理。離開前請另存工作檔，在共用裝置上使用後請關閉分頁。",
    "en": "All activity data stays on this page. Save before leaving. Close the tab on a shared device."
  },
  "k8f3710caaef7": {
    "zh-HK": "教師手記",
    "en": "Teaching notes"
  },
  "k1017c63cd0b2": {
    "zh-HK": "資料來源",
    "en": "References"
  },
  "kfede16efe167": {
    "zh-HK": "作品圖卡",
    "en": "Your card"
  },
  "k46f9544fda95": {
    "zh-HK": "下載圖卡",
    "en": "Save PNG"
  },
  "k62ad7f590e2b": {
    "zh-HK": "列印",
    "en": "Print"
  },
  "k52e42641d4e4": {
    "zh-HK": "分享",
    "en": "Share"
  },
  "k1ab23415058a": {
    "zh-HK": "工作檔",
    "en": "Project"
  },
  "kf380772ecfb4": {
    "zh-HK": "分享前請核對畫面及文字，避免包含個人資料。",
    "en": "Check the picture and text for personal details before sharing."
  },
  "kab10523f10ed": {
    "zh-HK": "可先下載，再傳送圖卡。",
    "en": "Download the card to share it."
  },
  "kfd22e67bd4fb": {
    "zh-HK": "暫時未能匯出，請再試一次。",
    "en": "Could not export. Please try again."
  },
  "kef8921a9b938": {
    "zh-HK": "教師手記",
    "en": "Notes"
  },
  "kabe77e262114": {
    "zh-HK": "活動",
    "en": "Activities"
  },
  "k003afa5c8d12": {
    "zh-HK": "匯出",
    "en": "Export"
  },
  "kdc927c5c41c8": {
    "zh-HK": "更多選項",
    "en": "More"
  },
  "k8955ba2df942": {
    "zh-HK": "此裝置未能切換全螢幕。",
    "en": "Full screen is unavailable."
  },
  "ke9a6c94317f8": {
    "zh-HK": "重新開始？",
    "en": "Start over?"
  },
  "kfe2b2612ed6d": {
    "zh-HK": "這次活動的紀錄將會清除。",
    "en": "This clears the current activity."
  },
  "kb3db2497afb8": {
    "zh-HK": "相差 ",
    "en": "Difference  "
  },
  "kc5ef7d33b5a2": {
    "zh-HK": "同樣多",
    "en": "Equal"
  },
  "k4dd41133dbbd": {
    "zh-HK": "劇場",
    "en": "Stage"
  },
  "k0121ec6875d5": {
    "zh-HK": "配對",
    "en": "Pair"
  },
  "kc3f7d55426ce": {
    "zh-HK": "線段圖",
    "en": "Bars"
  },
  "k6a3377939a65": {
    "zh-HK": "分組",
    "en": "Group"
  },
  "k51f955d190a8": {
    "zh-HK": "走位",
    "en": "Move"
  },
  "k0d41a5c8203f": {
    "zh-HK": "現在",
    "en": "Now"
  },
  "k39f665995d3f": {
    "zh-HK": "開始",
    "en": "Start"
  },
  "kf944bd5d0fd1": {
    "zh-HK": " 交給 ",
    "en": " gives "
  },
  "k23194accf545": {
    "zh-HK": "移送 ",
    "en": "Pass "
  },
  "k8b8a196e9fbf": {
    "zh-HK": "加上 ",
    "en": "Add "
  },
  "kf1d7fc0b32c7": {
    "zh-HK": "移走 ",
    "en": "Remove "
  },
  "k5588df068200": {
    "zh-HK": "每組 ",
    "en": "Sets of "
  },
  "k0f5f20208161": {
    "zh-HK": "畫出想法",
    "en": "Drawing"
  },
  "k8ed046ccafd9": {
    "zh-HK": "我的旁白",
    "en": "My words"
  },
  "k7dc92f09c149": {
    "zh-HK": "重新排列",
    "en": "Rearrange"
  },
  "k5317f563a7f4": {
    "zh-HK": "定格",
    "en": "Hold"
  },
  "kdb49212f1127": {
    "zh-HK": "請先預測兩邊的數量。",
    "en": "Predict the counts first."
  },
  "k75f7153cb60b": {
    "zh-HK": "正在修改這一格。其他分鏡會保留原狀。",
    "en": "Editing this frame. Other frames stay as they are."
  },
  "k70d853fa9949": {
    "zh-HK": "拖曳角色或道具編排走位。把道具放到另一個角色身上即可交給對方。",
    "en": "Drag actors or props to trace a path. Drop a prop on the other actor to hand it over."
  },
  "kef060d7788b3": {
    "zh-HK": "黃色部分屬於誰？和題目所說的一樣嗎？",
    "en": "Who has the yellow part? Does that match the story?"
  },
  "k47b618f0b2cf": {
    "zh-HK": "先讓兩人一樣多，再想想應該移走還是加上。",
    "en": "Start with the same amount. Would you take away or add?"
  },
  "k1a114039b1f2": {
    "zh-HK": "兩人現在一樣多。題目中，誰應該較多？",
    "en": "They are equal now. Who should have more?"
  },
  "k82fd84005bea": {
    "zh-HK": "選擇「配對」，看看哪一方有多出的部分。",
    "en": "Choose Pair. Which side has extras?"
  },
  "k4a0a3b4a7736": {
    "zh-HK": "點選盤子加入道具，拖曳道具來安排下一個動作。",
    "en": "Tap a tray to add props. Drag one to direct the next move."
  },
  "k1b9f84a48bd8": {
    "zh-HK": "把兩邊的道具逐一配對，看看剩下多少。",
    "en": "Match the two rows to see how many are left over."
  },
  "ke780dfeab488": {
    "zh-HK": "選擇「分組」，決定每組的數量，再擺放道具。",
    "en": "Choose Group, set the size of each set and place the props."
  },
  "k87ca9394d78a": {
    "zh-HK": "把道具拖到另一個盤子，或按中間的箭嘴移送多件。",
    "en": "Drag a prop across, or use the middle arrows to pass several."
  },
  "k567b6c9a8da1": {
    "zh-HK": "已知道其中一部分。兩邊合起來應有多少？",
    "en": "You know one part. How many should both parts make?"
  },
  "k7a11b414351a": {
    "zh-HK": "這一幕是現在。試把剛才的事情倒過來演。",
    "en": "You see the ending. Undo the event to find the beginning."
  },
  "kf7555fc3bdcf": {
    "zh-HK": "先演第一件事，再演第二件事。兩個動作會自動分鏡。",
    "en": "Model the events in order. Each change of action starts a frame."
  },
  "k28fe9dbc89ba": {
    "zh-HK": "用加減按鈕改變數量，然後播放故事。",
    "en": "Use + or − to change the count, then press Play."
  },
  "k0b0d74cefd03": {
    "zh-HK": "第一格的數量改變了。請按題目還原起點，再演一次。",
    "en": "The first frame changed. Restore the starting quantities before continuing."
  },
  "ke43125d9c0b3": {
    "zh-HK": "題目已交代其中一人的數量。請保留",
    "en": "Keep the known amount for "
  },
  "ka765fc611f1f": {
    "zh-HK": "的數量，再調整另一邊。",
    "en": " and adjust the other side."
  },
  "k616bd84f0f23": {
    "zh-HK": "兩邊剛好一樣多。讀一讀「比」字前後的名字。",
    "en": "Both sides are equal. Read the two names in order."
  },
  "keb57549ca7c6": {
    "zh-HK": "較多的一方倒轉了。請指着題目中數量較多的角色，再看黃色部分屬於誰。",
    "en": "The larger group is on the other side. Point to who should have more, then check the yellow part."
  },
  "k23abb2e151fe": {
    "zh-HK": "較多的一方正確。請數一數未能配對的道具，和題目的差相同嗎？",
    "en": "You chose the right side. Count the extras. Do they match the difference in the story?"
  },
  "kcfc30ad7bdb9": {
    "zh-HK": "原有數量都已知。請保留兩邊的數量，只改變排列方式。",
    "en": "Both amounts are given. Keep them and change the arrangement."
  },
  "kd0f61f288a82": {
    "zh-HK": "試用配對、線段圖或畫筆，把多出的部分標示出來。",
    "en": "Show the extra part using pairs, bars or your pen."
  },
  "k06c290963396": {
    "zh-HK": "兩人的數量合起來，等於題目的總數嗎？",
    "en": "Do both parts add up to the total in the story?"
  },
  "k16fdc56c1a0d": {
    "zh-HK": "故事裏沒有新增或遺失道具。請把原來的道具直接拖過去。",
    "en": "Nothing was added or lost. Pass the original objects across."
  },
  "k484f86db8c45": {
    "zh-HK": "每一份有多少？數一數完整的組別，再檢查總數。",
    "en": "Count how many per set and how many full sets you have."
  },
  "kc954b69347e0": {
    "zh-HK": "還有道具留在原來的盤子。請全部交給",
    "en": "Pass every remaining object to "
  },
  "ka7c46903e065": {
    "zh-HK": "。",
    "en": "."
  },
  "kf5e861f48cbf": {
    "zh-HK": "數量符合。請用「分組」展示題目中的每一份。",
    "en": "The totals fit. Use Group to show the required sets."
  },
  "k3e2291a00fed": {
    "zh-HK": "總數沒有改變。每移送一件，兩邊的差會怎樣改變？",
    "en": "The total stayed the same. How does each transfer affect the difference?"
  },
  "k5997b9c0679e": {
    "zh-HK": "移送的方向相反了。誰把道具交給誰？",
    "en": "Check the direction. Who gives the objects to whom?"
  },
  "kf94a94cb88f8": {
    "zh-HK": "總數正確。請重播移送的部分，看看接收者多了多少。",
    "en": "The total is right. Replay the handover. How many did the receiver gain?"
  },
  "k7fb56378662a": {
    "zh-HK": "數量吻合，但道具曾消失或新增。試把原來的道具從一邊拖到另一邊。",
    "en": "The counts fit, but objects disappeared or appeared. Drag the original objects across."
  },
  "kf53311670fbe": {
    "zh-HK": "第二個盤子也有道具。這一題只記錄",
    "en": "Keep the other tray empty. This story follows "
  },
  "k4bc9db766cf8": {
    "zh-HK": "的數量。",
    "en": " only."
  },
  "kac62d8ffe6d3": {
    "zh-HK": "找不到第一件事完成時的數量。請在兩個動作之間留一格。",
    "en": "The first event is missing. Keep a frame showing the amount before the second event."
  },
  "k3d9b1a98bf6c": {
    "zh-HK": "這一題從結局開始。怎樣做才可以回到事情發生之前？",
    "en": "Start at the ending. How can you undo what happened?"
  },
  "kafa1c3d737a0": {
    "zh-HK": "數量改變的方向相反了。再讀一次發生了甚麼事。",
    "en": "The amount changed the other way. Read the event again."
  },
  "kf2542724e2ab": {
    "zh-HK": "請逐格重播，核對每次加上和移走的數量。",
    "en": "Replay frame by frame. Check how many were added and taken away."
  },
  "k381573042cea": {
    "zh-HK": "你已展示兩組的關係。請用算式說明相差多少。",
    "en": "You showed both sets. Write an equation to explain the difference."
  },
  "k728305893c48": {
    "zh-HK": "最後一格符合題意。你會怎樣用算式解釋？",
    "en": "The last frame fits. How would you explain it with an equation?"
  },
  "k6c6dd8c2a79f": {
    "zh-HK": "這是自編故事。請與同伴核對題目、分鏡和算式是否一致。",
    "en": "This is your story. Ask a partner to check that the frames and equation match it."
  },
  "kd54205e3582d": {
    "zh-HK": "請寫出完整等式，例如 6 + 2 = 8。只用整數，除法須整除。",
    "en": "Use a whole-number equation such as 6 + 2 = 8. Divisions must be exact."
  },
  "k3945519eca17": {
    "zh-HK": "等號兩邊的數值不同，請逐步重算。",
    "en": "The two sides are unequal. Recheck each step."
  },
  "k73b53e969d4c": {
    "zh-HK": "等式成立。請說明每個數字代表甚麼，或與老師討論另一種解法。",
    "en": "This equality is true. Explain each number or discuss another method with your teacher."
  },
  "ka4ef5960a0b7": {
    "zh-HK": "等式成立。請同伴再核對它是否符合自編故事。",
    "en": "The equality is true. Ask a partner if it fits your story."
  },
  "k826bfea1a1ac": {
    "zh-HK": "等式成立，用到的數量也符合這個故事。",
    "en": "The equation balances and uses quantities from this story."
  },
  "k8730fda48e72": {
    "zh-HK": "把文字題演一次，讓同伴看見你怎樣理解它。建議小二至小四兩人一組，輪流擔任導演和解說員。",
    "en": "Show a partner how you read a word problem. Suggested for Primary 2–4, working in pairs. Take turns directing and explaining."
  },
  "k51d6912322ed": {
    "zh-HK": "讀題與預測",
    "en": "Predict"
  },
  "k0c53018a0555": {
    "zh-HK": "投影第一題，暫時不要列式。誰有 8 張？誰的貼紙較多？請學生先指着角色。",
    "en": "Project the opening story without writing an equation. Ask who has eight and who has more. Point to the characters."
  },
  "kde5e56783611": {
    "zh-HK": "用物件講故事",
    "en": "Build the story"
  },
  "k4dfcfad2e513": {
    "zh-HK": "先放同樣多的貼紙。點選盤子或加減按鈕改變數量。把道具拖到另一邊可移送，拖到上方可移走。每次改變動作，自動產生新分鏡。",
    "en": "Make the trays equal. Tap a tray or use + and −. Drag across to transfer or up to remove. A change in action automatically creates a frame."
  },
  "kcb7eaf09382f": {
    "zh-HK": "重播與追問",
    "en": "Replay and question"
  },
  "k6924a9da60de": {
    "zh-HK": "轉到配對或線段圖，用畫筆圈出多出的部分。播放時按「結局前暫停」，讓同伴先填寫預測，待數量改變後再比較。",
    "en": "Use pairs or bars and circle the difference. Tap “Pause before end”. Ask a partner to enter a prediction and compare it with the next move."
  },
  "k16d7dfb83d83": {
    "zh-HK": "轉換主角",
    "en": "Swap the names"
  },
  "k7ed5d6ffc2a6": {
    "zh-HK": "把「小晴比阿樂多」改成「阿樂比小晴多」。兩套分鏡會分開保留。並排觀看時，請學生說明為甚麼 8 − 3 和 8 + 3 分別合適。",
    "en": "Reverse who has more. Both stories keep their own frames. Compare the endings and justify 8 − 3 and 8 + 3 respectively."
  },
  "k860a240085bc": {
    "zh-HK": "換題與遷移",
    "en": "Transfer"
  },
  "k3c1700e83335": {
    "zh-HK": "試「分享茶點」。如果學生先刪掉三件再加回三件，請問哪些才是送出的原物。最後請學生自編一題，匯出短片或分鏡圖交給同伴。",
    "en": "Try Sharing buns. If a pupil removes three and creates three, ask which objects were actually passed. Make a new story and share the film or storyboard."
  },
  "kbc9e4532a565": {
    "zh-HK": "內置題目核對數量和部分動作。系統不會判讀手繪內容、自編題意或所有等價解法，請由師生一起解釋。每盤最多 24 件，每個版本最多 14 格。",
    "en": "Guided tasks check counts and selected actions. Drawings, original stories and alternative reasoning need human review. Up to 24 per tray and 14 frames per version."
  },
  "k6ed9abce7b04": {
    "zh-HK": "香港道教聯合會雲泉學校數學科教學案例",
    "en": "HKTA Wun Tsuen School mathematics teaching example"
  },
  "k0b0c940a4922": {
    "zh-HK": "教育局小學數學學習材料",
    "en": "EDB primary mathematics learning materials"
  },
  "k82828b9db223": {
    "zh-HK": "教學參考與本室的原創題目分開。請使用虛構名字。離開前下載工作檔，關閉後本頁不保留內容。",
    "en": "The stories are original practice items. Use fictional names. Save a project before leaving. This page keeps no work after it closes."
  },
  "k1991fe30d38b": {
    "zh-HK": "深藍",
    "en": "Navy"
  },
  "k0cb91d7ec48d": {
    "zh-HK": "紅",
    "en": "Red"
  },
  "k24ed137b08aa": {
    "zh-HK": "藍",
    "en": "Blue"
  },
  "k7521f70c0fe1": {
    "zh-HK": "綠",
    "en": "Green"
  },
  "k3157fdd201e7": {
    "zh-HK": "橙",
    "en": "Orange"
  },
  "kd4cdfaf25ec9": {
    "zh-HK": "紫",
    "en": "Purple"
  },
  "k4087df8f4561": {
    "zh-HK": "白",
    "en": "White"
  },
  "k88f9e79aa545": {
    "zh-HK": "粉紅",
    "en": "Pink"
  },
  "k30897178368d": {
    "zh-HK": "顏色",
    "en": "Colour"
  },
  "k1972df57c168": {
    "zh-HK": "筆畫粗幼",
    "en": "Pen width"
  },
  "k0bb926ecaf04": {
    "zh-HK": "筆畫粗幼 ",
    "en": "Pen width "
  },
  "k8255a226f7c8": {
    "zh-HK": "播放故事",
    "en": "Play story"
  },
  "ke12e79ff4277": {
    "zh-HK": "上一格",
    "en": "Previous frame"
  },
  "k9019de5d4611": {
    "zh-HK": "暫停",
    "en": "Pause"
  },
  "k7432985194a0": {
    "zh-HK": "下一格",
    "en": "Next frame"
  },
  "k42d692c11177": {
    "zh-HK": "影片進度",
    "en": "Movie position"
  },
  "k1cbb92abc547": {
    "zh-HK": "結局前暫停",
    "en": "Pause before end"
  },
  "k8ac9ae59aa6a": {
    "zh-HK": "隱藏數量",
    "en": "Hide counts"
  },
  "k934a5e5e2a1b": {
    "zh-HK": "循環播放",
    "en": "Loop"
  },
  "k9c46146bec11": {
    "zh-HK": "示範作品",
    "en": "Examples"
  },
  "k260f16755cc3": {
    "zh-HK": "分享茶點",
    "en": "Buns"
  },
  "k146de8270528": {
    "zh-HK": "手繪徽章",
    "en": "Badges"
  },
  "ke17108c0bf93": {
    "zh-HK": "試改這段",
    "en": "Remix film"
  },
  "ka779409172bf": {
    "zh-HK": "先預測下一格的數量。",
    "en": "Predict the quantities in the next frame."
  },
  "kb1e4ef17e66c": {
    "zh-HK": "請預測下一格會用甚麼方法表示。",
    "en": "Predict how the next frame will show the idea."
  },
  "kc719f407c37f": {
    "zh-HK": "的預測數量",
    "en": " predicted number"
  },
  "kbc316a21ca8d": {
    "zh-HK": "看看結果",
    "en": "Reveal"
  },
  "k3e16a7eb6209": {
    "zh-HK": "請填寫 0 至 24 的整數。",
    "en": "Use whole numbers from 0 to 24."
  },
  "k1f779b517b7e": {
    "zh-HK": "預測與動畫相同",
    "en": "Your prediction matches the film"
  },
  "kb29cdeddef4e": {
    "zh-HK": "再看一次，哪裏不同？",
    "en": "Replay the move. What changed?"
  },
  "k1c16ff499868": {
    "zh-HK": "　預測 ",
    "en": " · predicted "
  },
  "k1d2e858ec056": {
    "zh-HK": "，動畫 ",
    "en": " · film "
  },
  "k30442a1038ec": {
    "zh-HK": "重看這一步",
    "en": "Replay step"
  },
  "kd8afd68c879b": {
    "zh-HK": "重播",
    "en": "Replay"
  },
  "k5f3bc03224f1": {
    "zh-HK": "播放",
    "en": "Play"
  },
  "k2936f099643a": {
    "zh-HK": "數學故事導演室",
    "en": "Math Story Studio"
  },
  "k0faca7e5224e": {
    "zh-HK": "我的分鏡",
    "en": "STORYBOARD"
  },
  "k72944e65e425": {
    "zh-HK": "請預測",
    "en": "Predict"
  },
  "kfec57b9378a6": {
    "zh-HK": "我的算式",
    "en": "My equation"
  },
  "kc28cd3c21a66": {
    "zh-HK": "我的解釋",
    "en": "My explanation"
  },
  "k146bdca83cd1": {
    "zh-HK": "同伴挑戰　／　你會怎樣演這個故事？",
    "en": "Partner challenge   /   How would you tell this story?"
  },
  "ka897921be06a": {
    "zh-HK": "你會怎樣做？",
    "en": "What would you do?"
  },
  "k8ff15990644b": {
    "zh-HK": "輸出動畫",
    "en": "Export film"
  },
  "k3a4d01e4c891": {
    "zh-HK": "正在逐格製作短片",
    "en": "Rendering your film"
  },
  "k84a421ff753b": {
    "zh-HK": "請讓此頁保持開啟。影片只在本裝置製作。",
    "en": "Keep this tab visible. The film is made only on this device."
  },
  "kd94562dad0e3": {
    "zh-HK": "短片完成",
    "en": "Film ready"
  },
  "kef6180082976": {
    "zh-HK": "下載短片",
    "en": "Save video"
  },
  "kbbe3b06df481": {
    "zh-HK": "未能完成短片",
    "en": "Could not encode video"
  },
  "k8fa087f1a017": {
    "zh-HK": "這個瀏覽器未能完成影片編碼。請保持頁面在前景再試，或下載分鏡圖和工作檔。",
    "en": "Video encoding did not finish in this browser. Retry in the foreground or save a storyboard and project."
  },
  "k18438a591753": {
    "zh-HK": "分鏡圖",
    "en": "Storyboard"
  },
  "kbad6dbdd5186": {
    "zh-HK": "完成",
    "en": "Done"
  },
  "k9194dffe6ada": {
    "zh-HK": "全部",
    "en": "All"
  },
  "k3cd49be8bb1a": {
    "zh-HK": "故事庫",
    "en": "Story library"
  },
  "k6888ec3f800e": {
    "zh-HK": "題型",
    "en": "Story type"
  },
  "kaa0f3289c349": {
    "zh-HK": "自編",
    "en": "Create"
  },
  "kab1a4616d777": {
    "zh-HK": "轉換故事？",
    "en": "Switch story?"
  },
  "kf78f62efb70a": {
    "zh-HK": "可以先下載目前的作品。轉換後亦可按復原返回。",
    "en": "Save your current work first, or use Undo after switching."
  },
  "k156979551934": {
    "zh-HK": "開啟新故事",
    "en": "Open story"
  },
  "k78f348fd2918": {
    "zh-HK": "自由創作",
    "en": "Create a story"
  },
  "k9484918f574c": {
    "zh-HK": "編寫故事",
    "en": "Edit story"
  },
  "k221e4ff13e21": {
    "zh-HK": "我的數學題",
    "en": "My problem"
  },
  "k1116f53b02d7": {
    "zh-HK": "例　小晴有 5 隻紙船，給阿樂 2 隻。小晴還有多少隻？",
    "en": "Example  Sunny gives Lok 2 of 5 paper boats. How many remain?"
  },
  "k950c490c2692": {
    "zh-HK": "角色",
    "en": "Actor "
  },
  "k4665933b51b5": {
    "zh-HK": "起點的數量",
    "en": "Starting quantities"
  },
  "k020478a0be6b": {
    "zh-HK": "盤子 ",
    "en": "Tray "
  },
  "k2d87cbea3b4f": {
    "zh-HK": "用虛構名字。你可在片場更換道具，甚至把自己的畫變成道具。自編題目由同伴和老師一起核對。",
    "en": "Use fictional names. Change props or draw your own on the stage. A partner or teacher can review your story."
  },
  "k48b48ec1c05b": {
    "zh-HK": "進入片場",
    "en": "Start directing"
  },
  "kd404ed7bdd8a": {
    "zh-HK": "的數量",
    "en": " count"
  },
  "kdd1d279fecfb": {
    "zh-HK": "相差",
    "en": "Difference"
  },
  "k14f5c1464054": {
    "zh-HK": "總數",
    "en": "Total"
  },
  "kfae5ea1ec416": {
    "zh-HK": "原有",
    "en": "At first"
  },
  "kf820d4c433b5": {
    "zh-HK": "收到",
    "en": "Received"
  },
  "ka62d3af8a01b": {
    "zh-HK": "送出",
    "en": "Given"
  },
  "kd587eece5112": {
    "zh-HK": "每份",
    "en": "Per set"
  },
  "k6656448207a1": {
    "zh-HK": "份數",
    "en": "Sets"
  },
  "kc2424ae9893a": {
    "zh-HK": "每組",
    "en": "Per set"
  },
  "k09d4c62b73e6": {
    "zh-HK": "移送",
    "en": "Pass"
  },
  "k12c9c03c24c7": {
    "zh-HK": "改寫這一題",
    "en": "Remix this story"
  },
  "kb3ccda13adec": {
    "zh-HK": "改寫數字會開始一套新分鏡。只想改名或更換道具，可選「角色與場景」。",
    "en": "Changing the facts starts a new storyboard. Choose Design to change only the names or props."
  },
  "kba3571498b15": {
    "zh-HK": "角色與場景",
    "en": "Design"
  },
  "k298ba3ef3a00": {
    "zh-HK": "使用新題目",
    "en": "Use story"
  },
  "kfcbde1716a80": {
    "zh-HK": "差須小於已知數量，兩數相加不可超過 24。",
    "en": "Use a difference below the known value. Their sum must not exceed 24."
  },
  "kd34ecf93100d": {
    "zh-HK": "請用兩個不同的數量，總和須為偶數。",
    "en": "Use different starting amounts with an even total."
  },
  "k4ae0cf9532ce": {
    "zh-HK": "請選可以整除的數量。每組數量和組數均為 2 至 8。",
    "en": "Use equal whole groups, between 2 and 8 groups of 2 to 8."
  },
  "kc413f40dbab3": {
    "zh-HK": "每份 2 至 8 件，2 至 6 份，合計不超過 24 件。",
    "en": "Choose 2–6 sets of 2–8 making at most 24."
  },
  "k43ee52c9ce16": {
    "zh-HK": "請用正整數。每一步都須有足夠道具，每盤最多 24 件。",
    "en": "Use positive whole numbers with enough props at every step. A tray holds up to 24."
  },
  "k0d4018f8e91b": {
    "zh-HK": "請先寫下數學題。",
    "en": "Please write your problem."
  },
  "k0ca7297bf47c": {
    "zh-HK": "請給角色不同的名字。",
    "en": "Give the characters different names."
  },
  "k586eb9ead933": {
    "zh-HK": "每個盤子可放 0 至 24 件。",
    "en": "A tray holds 0–24 items."
  },
  "kc4688d803d0a": {
    "zh-HK": "請檢查題目和名字的長度。",
    "en": "Check the question and name lengths."
  },
  "k1d1e6796e4b1": {
    "zh-HK": "場景",
    "en": "Set"
  },
  "k682f740d80bd": {
    "zh-HK": "道具",
    "en": "Props"
  },
  "k21aa4dc6a9cb": {
    "zh-HK": "左邊角色",
    "en": "Left actor"
  },
  "k1da42c9af86b": {
    "zh-HK": "右邊角色",
    "en": "Right actor"
  },
  "k14c2f61ad460": {
    "zh-HK": "套用至所有分鏡",
    "en": "Apply to every frame"
  },
  "k8e20446a1d3b": {
    "zh-HK": "我的道具",
    "en": "My prop"
  },
  "k5caca9505341": {
    "zh-HK": "自己畫",
    "en": "Draw one"
  },
  "k808f1fca0484": {
    "zh-HK": "角色名字",
    "en": "Character name"
  },
  "ke83155a740fd": {
    "zh-HK": "建議使用虛構名字。內置題目會跟隨角色和道具更新。",
    "en": "Use fictional names. Guided stories update with your cast and props."
  },
  "k4326314b21b4": {
    "zh-HK": "角色與場景",
    "en": "Cast and design"
  },
  "k0dc98ff94024": {
    "zh-HK": "套用",
    "en": "Apply"
  },
  "k68756e73d85c": {
    "zh-HK": "畫一件自己的道具",
    "en": "Draw your own prop"
  },
  "k27ae3d56f983": {
    "zh-HK": "手繪道具",
    "en": "Prop drawing area"
  },
  "ke1349a58784a": {
    "zh-HK": "復原",
    "en": "Undo"
  },
  "k8a5ed90277a7": {
    "zh-HK": "清除",
    "en": "Clear"
  },
  "k91ca4788778e": {
    "zh-HK": "道具名稱",
    "en": "Prop name"
  },
  "k517a197c71d4": {
    "zh-HK": "例如　小魚",
    "en": "For example, fish"
  },
  "k424bbe58876e": {
    "zh-HK": "返回",
    "en": "Back"
  },
  "k533a904dcc6d": {
    "zh-HK": "變成道具",
    "en": "Use as a prop"
  },
  "k7b1c2283fa91": {
    "zh-HK": "已畫上 80 筆，可復原一筆再畫。",
    "en": "80 strokes used. Undo a stroke to continue."
  },
  "k0ca25b62664d": {
    "zh-HK": "先畫一件物件。",
    "en": "Draw something first."
  },
  "kdcaaa0b6d791": {
    "zh-HK": "圖章",
    "en": "stamp"
  },
  "k60476c089e7d": {
    "zh-HK": "請使用兩個不同的名字。",
    "en": "Choose two different names."
  },
  "ka691a20f3d02": {
    "zh-HK": "每組有多少件？",
    "en": "How many per set?"
  },
  "k0dc530d99ee4": {
    "zh-HK": "移送道具",
    "en": "Pass props"
  },
  "ka8150ad2c89a": {
    "zh-HK": "調整數量",
    "en": "Set a quantity"
  },
  "k4daaa5b16e63": {
    "zh-HK": "調換方向",
    "en": "Reverse direction"
  },
  "k4f9bc3c10a1d": {
    "zh-HK": "按箭嘴可以調換方向。",
    "en": "Tap the arrow to reverse direction."
  },
  "ke4551635c379": {
    "zh-HK": "直接輸入數量，或拖動滑桿。",
    "en": "Enter a number or drag the slider."
  },
  "kf06d5d772a6d": {
    "zh-HK": "減少",
    "en": "Decrease"
  },
  "k4de37d366c87": {
    "zh-HK": "增加",
    "en": "Increase"
  },
  "k92ae1e64ecab": {
    "zh-HK": "數量滑桿",
    "en": "Quantity slider"
  },
  "kc9732d61370f": {
    "zh-HK": "這個方向沒有可移送的道具。",
    "en": "No props can move this way."
  },
  "k8843c96c5bb6": {
    "zh-HK": "請輸入範圍內的整數。",
    "en": "Choose a whole number within the range."
  },
  "k8698be8dd243": {
    "zh-HK": "這一格的字幕",
    "en": "Frame caption"
  },
  "kf8f7279d6a0d": {
    "zh-HK": "編輯分鏡",
    "en": "Edit frame"
  },
  "k23a7774aaf62": {
    "zh-HK": "字幕",
    "en": "Caption"
  },
  "k5f148ae81236": {
    "zh-HK": "例如　我先讓兩人有同樣多的貼紙。",
    "en": "For example, I started with the same number on each side."
  },
  "k7e1b8fe3c756": {
    "zh-HK": "停留",
    "en": "Hold"
  },
  "kb390b234a38e": {
    "zh-HK": "停留時間",
    "en": "Hold time"
  },
  "kb2ee252f96d8": {
    "zh-HK": "前移",
    "en": "Earlier"
  },
  "ka395662f2022": {
    "zh-HK": "後移",
    "en": "Later"
  },
  "k20f1b0212e0f": {
    "zh-HK": "複製",
    "en": "Copy"
  },
  "k8efacac87e47": {
    "zh-HK": "刪除",
    "en": "Delete"
  },
  "k5d1b70d599f3": {
    "zh-HK": "刪除一個字",
    "en": "Backspace"
  },
  "kbd03759a1d28": {
    "zh-HK": "故事與數量吻合",
    "en": "Your model fits"
  },
  "k29171c1e2142": {
    "zh-HK": "說明我的想法",
    "en": "My reasoning"
  },
  "k0bf52961122a": {
    "zh-HK": "請寫出等式",
    "en": "Write an equation"
  },
  "k5787f8572699": {
    "zh-HK": "輸入算式或選擇下方數字",
    "en": "Type or choose below"
  },
  "k1f258ca21fde": {
    "zh-HK": "我這樣做，因為……",
    "en": "My reason"
  },
  "k36b0f66ca8cf": {
    "zh-HK": "試說明每個數字在故事中代表甚麼。",
    "en": "What does each number represent?"
  },
  "k337a2cca4891": {
    "zh-HK": "核對算式",
    "en": "Check equation"
  },
  "k5c1a88294c51": {
    "zh-HK": "放進片尾",
    "en": "Add to film"
  },
  "k2f25c0fd7339": {
    "zh-HK": "同樣是「多」或「少」，誰的數量不同？",
    "en": "Same comparison. Different speakers."
  },
  "k88c90e900044": {
    "zh-HK": "編輯",
    "en": "Edit"
  },
  "kdfa6d42f9754": {
    "zh-HK": "切換",
    "en": "Switch"
  },
  "kcc322c952e85": {
    "zh-HK": "同步重播",
    "en": "Play together"
  },
  "k190949548df9": {
    "zh-HK": "兩段影片的共同進度",
    "en": "Both films"
  },
  "kb2b3855d813b": {
    "zh-HK": "兩段影片按分鏡次序同步播放。哪一格開始不同？請指出多出的部分屬於誰。",
    "en": "The two films run in frame order. When do they diverge? Point to who has the extra objects."
  },
  "k0e636e4e434e": {
    "zh-HK": "先為兩題分別編排動作，然後回來同步重播。",
    "en": "Build both stories, then return here to replay them together."
  },
  "k5c985344f451": {
    "zh-HK": "還未開始",
    "en": "Not started"
  },
  "k100c1a8a02ad": {
    "zh-HK": "嘗試寫出算式",
    "en": "Try writing your equation"
  },
  "k8bb42f58d426": {
    "zh-HK": "第 ",
    "en": "Frame "
  },
  "kefafaca0d4f0": {
    "zh-HK": " 格",
    "en": ""
  },
  "k0734d2773dcb": {
    "zh-HK": "回到故事的轉折",
    "en": "Revisit the change"
  },
  "k646f543f7c6f": {
    "zh-HK": "合共 ",
    "en": "Total "
  },
  "k0b68b77f4577": {
    "zh-HK": "重播這一步",
    "en": "Replay step"
  },
  "k5590ac37bbdf": {
    "zh-HK": "修改",
    "en": "Edit "
  },
  "kbd27e13f1e80": {
    "zh-HK": "看看這一幕",
    "en": "Look again"
  },
  "kcdc8113e0f67": {
    "zh-HK": "逐格查看",
    "en": "Replay"
  },
  "k9da03d397ecc": {
    "zh-HK": "回到配對",
    "en": "Show pairs"
  },
  "k75940cb4e21f": {
    "zh-HK": "繼續編排",
    "en": "Keep editing"
  },
  "k6e270c1aec09": {
    "zh-HK": "匯出作品",
    "en": "Share your story"
  },
  "k9b6c8df1e715": {
    "zh-HK": "動畫短片",
    "en": "Animated film"
  },
  "kd86ac4a86a7d": {
    "zh-HK": "包括字幕與片尾算式，依裝置輸出 MP4 或 WebM",
    "en": "Captions and equation · MP4 or WebM by device"
  },
  "k42c195f15eb9": {
    "zh-HK": "下載 PNG、列印或分享給同伴",
    "en": "PNG, print or share with a partner"
  },
  "k274bf77037c8": {
    "zh-HK": "可再編輯的工作檔",
    "en": "Editable project"
  },
  "k9560da649cbc": {
    "zh-HK": "保留分鏡、筆畫及兩個版本的故事",
    "en": "Keep frames, drawings and both versions"
  },
  "k6d6de252b60d": {
    "zh-HK": "請勿在作品中填寫個人資料。下載後可以在選單重新開啟工作檔。",
    "en": "Avoid personal information. Reopen project files from the menu."
  },
  "kde09371660c4": {
    "zh-HK": "恢復數字",
    "en": "Show counts"
  },
  "kbf8a1bddc7c1": {
    "zh-HK": "隱藏數字讓同伴預測",
    "en": "Hide counts for a partner"
  },
  "ke721914552f4": {
    "zh-HK": "片中仍有題目、物件和自訂字幕，請先檢查內容。",
    "en": "Questions, objects and custom captions remain visible. Check them before sharing."
  },
  "kd6a8f48c9450": {
    "zh-HK": "這件道具要去哪裏？",
    "en": "Where should this go?"
  },
  "k74b90ea8ee0d": {
    "zh-HK": "交給",
    "en": "Give to "
  },
  "k105bb7d46b15": {
    "zh-HK": "移走",
    "en": "Remove"
  },
  "kc378058a0f06": {
    "zh-HK": "也可以直接拖曳，畫出自己的移動路線。",
    "en": "You can also drag the prop to trace its path."
  },
  "kede56fb95d26": {
    "zh-HK": "重新開始這一題？",
    "en": "Restart this story?"
  },
  "k09039445f764": {
    "zh-HK": "只會重設目前這一題的分鏡和算式。可按復原返回。",
    "en": "Only the current storyboard and equation will reset. You can undo this change."
  },
  "k03337429f657": {
    "zh-HK": "重新開始",
    "en": "Restart"
  },
  "ke3d8f6152112": {
    "zh-HK": "切換顯示",
    "en": "Change view"
  },
  "kc12fef1e2b75": {
    "zh-HK": "故事庫",
    "en": "Stories"
  },
  "k92eaec985d64": {
    "zh-HK": "自由創作",
    "en": "Create"
  },
  "ka35bdf21af43": {
    "zh-HK": "重做",
    "en": "Redo"
  },
  "k2f71a90246f9": {
    "zh-HK": "匯出作品",
    "en": "Export"
  },
  "kff120e6ecfaf": {
    "zh-HK": "選單、語言及工作檔",
    "en": "Menu, language and files"
  },
  "kc1d4e61c6833": {
    "zh-HK": "我的動畫片場",
    "en": "My animation stage"
  },
  "k986401f2e55c": {
    "zh-HK": "放大片場",
    "en": "Enlarge stage"
  },
  "keac1a53b30fb": {
    "zh-HK": "畫筆",
    "en": "Draw"
  },
  "k2fde70e1794c": {
    "zh-HK": "算式",
    "en": "Equation"
  },
  "k841c334dcaf0": {
    "zh-HK": "重新開始這一題",
    "en": "Restart this story"
  },
  "k204bfab858bd": {
    "zh-HK": "核對故事",
    "en": "Check story"
  },
  "k596de666804f": {
    "zh-HK": "分鏡台",
    "en": "Storyboard editor"
  },
  "k40172e55540d": {
    "zh-HK": "我的分鏡",
    "en": "Storyboard"
  },
  "k16650ddd2296": {
    "zh-HK": "動作自動分鏡",
    "en": "Auto frames"
  },
  "k34bc766a2ba9": {
    "zh-HK": "播放整個故事",
    "en": "Play the whole story"
  },
  "kd18a81547017": {
    "zh-HK": "分鏡次序",
    "en": "Frames in order"
  },
  "k72607692be80": {
    "zh-HK": "加一格",
    "en": "Add frame"
  },
  "kc8c406a558e6": {
    "zh-HK": "看看怎樣拍",
    "en": "See how it works"
  },
  "kfab6db90e4e8": {
    "zh-HK": "兩段可改編的示範",
    "en": "Two editable films"
  },
  "kb31360acf391": {
    "zh-HK": "自編題目",
    "en": "My story"
  },
  "k79b76861f0f8": {
    "zh-HK": "對調主角",
    "en": "Swap roles"
  },
  "kc8a1a9bee44d": {
    "zh-HK": "改寫題目",
    "en": "Edit problem"
  },
  "k72fdc440ac99": {
    "zh-HK": "調整",
    "en": "Edit "
  },
  "k74d8bd22db24": {
    "zh-HK": "移走一件",
    "en": " remove one"
  },
  "kfe73134a0247": {
    "zh-HK": "加上一件",
    "en": " add one"
  },
  "kf38f8c6292cf": {
    "zh-HK": "先放同樣多",
    "en": "Make equal"
  },
  "k26991024c198": {
    "zh-HK": "移送道具",
    "en": "Pass objects"
  },
  "kc684520ffffb": {
    "zh-HK": "顯示數量",
    "en": "Show counts"
  },
  "k971cf1fe7cbb": {
    "zh-HK": " 秒",
    "en": "s"
  },
  "kea147de40361": {
    "zh-HK": "兩題對照",
    "en": "Compare both"
  },
  "k54c3f13aeb1f": {
    "zh-HK": "編輯分鏡次序和時間",
    "en": "Edit frame order and timing"
  },
  "k6098ade29959": {
    "zh-HK": "作品只留在本頁，離開前請另存工作檔。",
    "en": "Save a project before leaving. Work stays on this page."
  },
  "kaed55caf1b5b": {
    "zh-HK": "請直接在畫面上繪畫，完成後即可重播。",
    "en": "Draw on the stage, then press Done to replay."
  },
  "k3e14267d6e09": {
    "zh-HK": "說明想法",
    "en": "Explain"
  },
  "k1b6a86b52096": {
    "zh-HK": "分鏡已滿。請刪去一格，或點選已有分鏡修改。",
    "en": "All frames are filled. Delete or edit an existing frame."
  },
  "kd94286c7ba4e": {
    "zh-HK": "每盤可放 0 至 24 件道具。",
    "en": "A tray can hold 0 to 24 props."
  },
  "k2a3367d371e4": {
    "zh-HK": "內容超出容量。請減少筆畫或文字。",
    "en": "This project is full. Shorten the text or remove a drawing."
  },
  "kee386d95384b": {
    "zh-HK": "已錄下移動路線。播放故事，看看道具如何移動。",
    "en": "Path recorded. Play your story to see the movement."
  },
  "k67551e7a3ada": {
    "zh-HK": "清除這一格的筆畫",
    "en": "Clear this drawing"
  },
  "k5b7f739bb18b": {
    "zh-HK": "這格可自由編排。再按「加一格」可接續動畫。",
    "en": "Arrange this frame freely. Add another frame for the next movement."
  },
  "keae824f3170c": {
    "zh-HK": "題目中兩個名字的位置已對調。原來的分鏡仍然保留。",
    "en": "The names have switched. Your first storyboard is still here."
  },
  "k1543c612f544": {
    "zh-HK": "縮小片場",
    "en": "Exit large stage"
  },
  "k5bab47e595d3": {
    "zh-HK": "未能開啟圖像，請重新載入。",
    "en": "Images unavailable. Reload to try again."
  },
  "kf99fb44f707b": {
    "zh-HK": "分鏡圖與列印",
    "en": "Storyboard and print"
  }
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '備課',
    send: '派題',
    review: '看回應',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「在本頁投影」。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '選擇開場步驟',
    handout: '下載任務紙',
    print: '列印或另存 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '這個版本只在本機使用。請投影題目或下載任務紙交給學生。',
    noState: '連結只包含預設步驟，不會傳送目前作品、姓名或答案。學生仍須有權使用學校入口。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '活動後，在「檔案」開啟「學習卡」，寫下自己的發現。',
    filesTitle: '作品與學習卡',
    work: '目前作品',
    continue: '繼續編輯',
    save: '下載工作檔',
    open: '開啟工作檔',
    solo: '課堂紀錄',
    card: '學習卡',
    cardHint: '寫下觀察，下載後交給老師。',
    fileHint: '工作檔和學習卡用途不同。離開前請另存所需檔案。',
    noFile: '目前畫面可另存學習卡。',
    tip: '只保留在這個分頁，不會自動交給老師。',
    safe: '毋須填寫姓名。請避免寫入個人資料。',
    a0: '我的想法',
    a1: '我做了甚麼',
    a2: '我的證據',
    ph0: '我原先認為……',
    ph1: '我改動了……',
    ph2: '我觀察到……因此……',
    openCard: '開啟學習卡',
    downloadCard: '下載學習卡',
    printCard: '列印學習卡',
    workCard: '交給老師的檔案為 .dd365card。原有作品請另存工作檔。',
    nothing: '請先寫下一項觀察。',
    wrong: '這份學習卡不適用。請核對作品編號、活動和檔案內容。',
    replace: '用檔案取代現有學習卡？',
    replaceHint: '目前這張學習卡的內容將會被取代，課堂作品維持不變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟本作品的學習卡。',
    reviewTitle: '比較同一題的回應',
    collect: '開啟學生學習卡',
    moreCards: '加入學習卡',
    how: '請學生從「檔案」下載學習卡，經學校原有渠道交回。可一次選取多份檔案，在本機並排閱讀。',
    accepts: '只讀取本活動的 .dd365card，每次課堂最多 50 份。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '只接受本活動的有效學習卡。請核對檔案、大小和數量。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '學習卡',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '學習卡摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present here.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save task sheet',
    print: 'Print or save PDF',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'This version is local. Present the prompt or give students the task sheet.',
    noState:
      'Links contain a preset step only. No session, names or answers are sent. Students need access to the site.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'After the activity, open Response card in Files to record a finding.',
    filesTitle: 'Work and responses',
    work: 'Current work',
    continue: 'Keep editing',
    save: 'Save project',
    open: 'Open project',
    solo: 'Class record',
    card: 'Response card',
    cardHint: 'Record a finding and give the file to your teacher.',
    fileHint: 'Projects and response cards are separate. Save what you need before leaving.',
    noFile: 'Save a response card for this activity.',
    tip: 'Kept in this tab only. Nothing is sent automatically.',
    safe: 'No name needed. Leave out personal details.',
    a0: 'My prediction',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'At first I thought…',
    ph1: 'I changed…',
    ph2: 'I noticed… so…',
    openCard: 'Open response',
    downloadCard: 'Save response',
    printCard: 'Print response',
    workCard: 'Give the .dd365card file to your teacher. Save the project separately.',
    nothing: 'Add one observation first.',
    wrong: 'This card cannot be used here. Check the activity and the file.',
    replace: 'Replace this response with the selected file?',
    replaceHint: 'Only the response card will be replaced. Your activity stays intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response card opened.',
    reviewTitle: 'Compare responses',
    collect: 'Open student cards',
    moreCards: 'Add cards',
    how: 'Students save a card in Files and hand it in through your existing channel. Select several files to compare them here.',
    accepts: 'Only .dd365card files for this activity. Up to 50 in this tab. Closing the tab clears the list.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check the activity, file size and the 50-card limit.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
export const dd365Lessons = {
  main: {
    id: '022',
    view: 'main',
    slug: 'first-misstep',
    area: 'create',
    subject: {
      'zh-HK': '小學數學',
      en: 'Primary maths',
    },
    team: 2,
    doIt: {
      'zh-HK': '擺好兩組道具，用線連起配對。隱藏數字，先讓同伴預測，再播放動畫。',
      en: 'Place two sets of objects and draw the pairs. Hide the numbers, invite a prediction and play.',
    },
    explain: {
      'zh-HK': '對調題目中已知和未知的數量，哪一段動畫要改？用算式解釋。',
      en: 'Swap the known and unknown amounts. Which part of your animation must change? Explain with an equation.',
    },
    expect: {
      'zh-HK': '一段有配對圖和算式的分鏡',
      en: 'A storyboard with pairs and an equation',
    },
    limit: {
      'zh-HK': '同一題可以有不同表達方法。請教師檢視自編題、算式和替代解法。',
      en: 'Accept different representations. A teacher should review original problems and alternative methods.',
    },
    title: {
      'zh-HK': '數學故事導演室',
      en: 'Math Story Studio',
    },
    ask: {
      'zh-HK': '同樣是「多 3 張」，為甚麼一次要減，一次要加？',
      en: 'How can “3 more” mean subtract in one story and add in another?',
    },
    start: '',
    dark: false,
    accent: '#98410c',
    feature: true,
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '動畫短片與分鏡圖',
    en: 'Animation and storyboard',
  },
}

export const keepPanel = {
  title: { 'zh-HK': '保留作品', en: 'Keep work' },
  cancel: { 'zh-HK': '取消', en: 'Cancel' },
  restored: { 'zh-HK': '已取回上次保留的作品。', en: 'Restored your work from last time.' },
  scope: { 'zh-HK': "保留數學故事、分鏡和算式。匯出的影片請另存。", en: "Keeps your maths story, storyboard and equation. Save exported videos separately." },
}
