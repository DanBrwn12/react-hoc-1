import type { ComponentType } from 'react';
import type { ThemeProps } from '../types';

export function withTheme<P extends ThemeProps>(WrappedComponent: ComponentType<P>) {
  function NewComponent(props: P) {
    return <WrappedComponent {...props} />;
  }

  NewComponent.displayName =
    'withTheme(' + (WrappedComponent.displayName || WrappedComponent.name || 'Component') + ')';

  return NewComponent;
}
