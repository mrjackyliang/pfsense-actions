import type { ComponentType } from 'react';

import type {
  Web_Components_Button_Props,
  Web_Components_Icon_Props,
} from '@/types/web/components.d.ts';

/**
 * Tests - Web - Primitives - Icon module.
 *
 * @since 2.1.0
 */
export type Tests_Web_Primitives_IconModule_Button = ComponentType<Web_Components_Button_Props>;
export type Tests_Web_Primitives_IconModule_Icon = ComponentType<Web_Components_Icon_Props>;
export type Tests_Web_Primitives_IconModule = {
  Button: Tests_Web_Primitives_IconModule_Button;
  Icon: Tests_Web_Primitives_IconModule_Icon;
};
