import { dd365Files } from '../../lib/i18n.ts'

export const design = {
  main: {
    head: 'header.studioHead',
    guide: 'a:_menu>a:_help',
    nav: ['.projects [data-act="library"]', '.projects [data-act="create"]'],
    save: 'a:_menu>a:_save',
    open: 'a:_menu>a:_open',
    reset: 'a:_menu>a:_reset',
    lang: 'a:_menu>a:_lang',
    files: [
      {
        action: 'a:exports',
        caption: dd365Files.main_primary_1,
      },
    ],
    undo: 'a:undo',
    redo: 'a:redo',
  },
}
