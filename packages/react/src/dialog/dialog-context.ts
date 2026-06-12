import { createContext, useContext, useMemo } from 'react';
import type { DialogContextValue } from './index.types';

const DialogContext = createContext<DialogContextValue | null>(null);

export function useDialogContext() {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error('Dialog subcomponents must be used inside Dialog');
  }
  return context;
}

export const DialogProvider = DialogContext.Provider;
