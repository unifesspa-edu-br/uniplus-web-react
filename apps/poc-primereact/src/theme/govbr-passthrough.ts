/**
 * PassThrough preset para PrimeReact com tokens Gov.br DS.
 * Aplica classes Tailwind + tokens Gov.br sem uso de !important.
 */
import type { PrimeReactPTOptions } from 'primereact/api';

export const govbrPassThrough: PrimeReactPTOptions = {
  button: {
    root: {
      className:
        'inline-flex items-center justify-center rounded-full px-6 h-10 font-semibold text-[length:var(--font-size-scale-up-01)] transition-colors cursor-pointer focus-govbr bg-primary text-white hover:bg-primary-hover active:bg-primary-active disabled:opacity-50 disabled:cursor-not-allowed',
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
        'w-full border border-border rounded px-3 py-2 text-text-primary bg-surface transition-colors focus-govbr placeholder:text-text-disabled aria-[invalid=true]:border-danger',
    },
  },

  dropdown: {
    root: {
      className:
        'w-full border border-border rounded bg-surface transition-colors focus-within:outline-[length:var(--focus-width)] focus-within:outline-[style:var(--focus-style)] focus-within:outline-focus focus-within:outline-offset-[length:var(--focus-offset)]',
    },
    input: {
      className: 'px-3 py-2 text-text-primary w-full',
    },
    trigger: {
      className: 'flex items-center justify-center w-10 text-text-secondary',
    },
    panel: {
      className: 'bg-surface border border-border rounded shadow-md mt-1 z-50',
    },
    item: {
      className:
        'px-3 py-2 cursor-pointer transition-colors hover:bg-surface-alt aria-selected:bg-primary aria-selected:text-white focus-govbr',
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
      className: 'inline-flex items-center cursor-pointer',
    },
    input: {
      className:
        'w-5 h-5 border-2 border-border-strong rounded-full appearance-none cursor-pointer transition-colors checked:bg-primary checked:border-primary focus-govbr',
    },
    icon: {
      className: 'hidden',
    },
  },

  checkbox: {
    root: {
      className: 'inline-flex items-center cursor-pointer',
    },
    input: {
      className:
        'w-5 h-5 border-2 border-border-strong rounded appearance-none cursor-pointer transition-colors checked:bg-primary checked:border-primary focus-govbr',
    },
    icon: {
      className: 'hidden',
    },
  },

  dialog: {
    root: {
      className: 'fixed inset-0 z-50 flex items-center justify-center',
    },
    mask: {
      className: 'fixed inset-0 bg-black/50',
    },
    header: {
      className:
        'flex items-center justify-between px-6 py-4 border-b border-border',
    },
    headerTitle: {
      className: 'text-lg font-semibold text-text-primary',
    },
    content: {
      className: 'px-6 py-4 bg-surface rounded-lg shadow-lg max-w-lg w-full max-h-[80vh] overflow-y-auto',
    },
    footer: {
      className: 'flex justify-end gap-3 px-6 py-4 border-t border-border',
    },
    closeButton: {
      className:
        'w-8 h-8 flex items-center justify-center rounded-full transition-colors hover:bg-surface-alt focus-govbr',
    },
  },

  tabview: {
    root: {
      className: 'w-full',
    },
    nav: {
      className:
        'flex list-none m-0 p-0 border-b border-border',
    },
    tab: {
      header: {
        className:
          'px-4 py-3 cursor-pointer text-[length:var(--font-size-scale-up-02)] font-medium transition-colors border-b-4 border-transparent text-text-secondary hover:text-primary data-[p-highlight=true]:text-primary data-[p-highlight=true]:border-primary focus-govbr -mb-px',
      },
      headerAction: {
        className: 'flex items-center gap-2 no-underline text-inherit',
      },
      content: {
        className: 'py-4',
      },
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
      className: 'w-full border-collapse',
    },
    thead: {
      className: 'bg-surface-alt',
    },
    headerRow: {
      className: '',
    },
    headerCell: {
      className:
        'px-4 py-3 text-left text-sm font-semibold text-text-primary border-b-2 border-border',
    },
    bodyRow: {
      className: 'border-b border-border hover:bg-surface-alt transition-colors',
    },
    bodyCell: {
      className: 'px-4 py-3 text-sm text-text-primary',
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
      className: 'text-sm',
    },
  },
};
