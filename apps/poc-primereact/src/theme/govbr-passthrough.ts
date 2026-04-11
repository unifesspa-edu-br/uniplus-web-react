/**
 * PassThrough preset para PrimeReact com tokens Gov.br DS.
 * Aplica classes Tailwind + tokens Gov.br sem uso de !important.
 */
import type { PrimeReactPTOptions } from 'primereact/api';

export const govbrPassThrough: PrimeReactPTOptions = {
  button: {
    root: {
      className:
        'inline-flex items-center justify-center h-10 px-[24px] rounded-[100px] text-[16.8px] font-semibold transition-colors cursor-pointer focus-govbr bg-primary text-white hover:bg-primary-hover active:brightness-90 disabled:opacity-50 disabled:cursor-not-allowed',
    },
    label: {
      className: 'font-semibold',
    },
    icon: {
      className: 'mr-2',
    },
  },

  inputtext: {
    root: {
      className:
        'w-full px-[12px] py-[8px] border border-gray-20 rounded-[4px] font-[family-name:var(--font-family-base)] text-[14px] text-gray-80 bg-surface transition-colors focus:border-primary focus:outline-none placeholder:text-gray-40 aria-[invalid=true]:border-danger',
    },
  },

  dropdown: {
    root: {
      className:
        'inline-flex items-center relative w-full border border-gray-20 rounded-[4px] bg-surface cursor-pointer transition-colors focus-within:border-primary focus-within:outline-none',
    },
    input: {
      className: 'flex-1 px-[12px] py-[8px] text-left truncate text-[14px] text-gray-80 data-[p-placeholder=true]:text-gray-40',
    },
    trigger: {
      className: 'flex items-center justify-center px-2 text-gray-60',
    },
    panel: {
      className: 'bg-surface border border-gray-20 rounded-[4px] shadow-md mt-1 z-50',
    },
    item: {
      className:
        'px-[12px] py-[8px] cursor-pointer transition-colors hover:bg-primary-lightest aria-selected:bg-primary aria-selected:text-white text-[14px] text-gray-80 outline-none',
    },
    list: {
      className: 'list-none m-0 p-0',
    },
    wrapper: {
      className: 'max-h-60 overflow-auto',
    },
  },

  radiobutton: {
    root: {
      className: 'govbr-radio-root inline-flex items-center gap-[8px] cursor-pointer',
    },
    input: {
      className: 'govbr-radio-input',
    },
    box: {
      className:
        'govbr-radio-box flex items-center justify-center w-5 h-5 rounded-full border-2 border-gray-20 bg-white transition-colors',
    },
    icon: {
      className:
        'govbr-radio-icon w-2.5 h-2.5 rounded-full bg-transparent transition-colors',
    },
  },

  checkbox: {
    root: {
      className: 'inline-flex items-center cursor-pointer',
    },
    input: {
      className:
        'w-5 h-5 border-2 border-gray-20 rounded appearance-none cursor-pointer transition-colors checked:bg-primary checked:border-primary focus-govbr',
    },
    icon: {
      className: 'hidden',
    },
  },

  dialog: {
    root: {
      className:
        'bg-white rounded-[8px] shadow-lg max-w-[480px] w-[90vw] border border-gray-20',
    },
    mask: {
      className: 'fixed inset-0 bg-black/50 z-40 flex items-center justify-center',
    },
    header: {
      className: 'flex items-center justify-between px-[24px] pt-[24px] pb-[8px]',
    },
    headerTitle: {
      className: 'text-[20px] font-bold text-gray-80',
    },
    content: {
      className: 'px-[24px] pb-[16px] text-[14px] text-gray-60',
    },
    footer: {
      className: 'flex justify-end gap-[12px] px-[24px] pb-[24px]',
    },
    closeButton: {
      className:
        'w-8 h-8 flex items-center justify-center rounded-full transition-colors hover:bg-gray-2 focus-govbr',
    },
  },

  tabview: {
    root: {
      className: 'w-full',
    },
    nav: {
      className: 'flex list-none m-0 p-0 border-b border-gray-10',
    },
    inkbar: {
      className: 'hidden',
    },
    navcontent: {
      className: '',
    },
    navcontainer: {
      className: '',
    },
    panelContainer: {
      className: '',
    },
  },

  datatable: {
    root: {
      className: 'w-full',
    },
    table: {
      className: 'w-full border-collapse border border-gray-10',
    },
    thead: {
      className: '',
    },
    headerRow: {
      className: '',
    },
    headerCell: {
      className:
        'px-[16px] py-[12px] text-left text-[12.8px] font-semibold text-white bg-primary',
    },
    bodyRow: {
      className: 'even:bg-gray-2 hover:bg-primary-lightest border-t border-gray-10 transition-colors',
    },
    bodyCell: {
      className: 'px-[16px] py-[12px] text-[12.8px] text-gray-80',
    },
  },

  message: {
    root: {
      className: 'flex items-center gap-3 px-4 py-3 rounded border',
    },
    icon: {
      className: 'shrink-0',
    },
    text: {
      className: 'text-[12.8px]',
    },
  },
};
