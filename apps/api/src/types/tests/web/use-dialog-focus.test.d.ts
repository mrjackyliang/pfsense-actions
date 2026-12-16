/// <reference lib="dom" />

import type { Window } from 'happy-dom';
import type {
  ReactElement,
  RefObject,
} from 'react';
import type { Root } from 'react-dom/client';

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_ButtonNamed_Label = string;

export type Tests_Web_UseDialogFocus_ButtonNamed_Returns = HTMLButtonElement;

export type Tests_Web_UseDialogFocus_ButtonNamed_Button = HTMLButtonElement | undefined;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_DisabledSelectDialog_Returns = ReactElement;

export type Tests_Web_UseDialogFocus_DisabledSelectDialog_DialogRef = RefObject<HTMLElement | null>;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_EmptyDialog_Returns = ReactElement;

export type Tests_Web_UseDialogFocus_EmptyDialog_DialogRef = RefObject<HTMLElement | null>;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_FocusedLabel_Returns = string;

export type Tests_Web_UseDialogFocus_FocusedLabel_Active = Element | null;

export type Tests_Web_UseDialogFocus_FocusedLabel_Name = string | null;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_HappyDom = typeof import('happy-dom');

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_HappyWindow = Window;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_MountedRoots = Root[];

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_MoveFocusToPage_Returns = void;

export type Tests_Web_UseDialogFocus_MoveFocusToPage_Active = Element | null;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_NestedDialogs_Props_InnerOpen = boolean;

export type Tests_Web_UseDialogFocus_NestedDialogs_Props = {
  innerOpen: Tests_Web_UseDialogFocus_NestedDialogs_Props_InnerOpen;
};

export type Tests_Web_UseDialogFocus_NestedDialogs_Returns = ReactElement;

export type Tests_Web_UseDialogFocus_NestedDialogs_InnerOpen = boolean;

export type Tests_Web_UseDialogFocus_NestedDialogs_OuterRef = RefObject<HTMLElement | null>;

export type Tests_Web_UseDialogFocus_NestedDialogs_InnerRef = RefObject<HTMLElement | null>;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_NonTabbableBoundaryDialog_Returns = ReactElement;

export type Tests_Web_UseDialogFocus_NonTabbableBoundaryDialog_DialogRef = RefObject<HTMLElement | null>;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_OpenerPage_Props_Open = boolean;

export type Tests_Web_UseDialogFocus_OpenerPage_Props_OpenerDisabled = boolean;

export type Tests_Web_UseDialogFocus_OpenerPage_Props_OpenerRemoved = boolean;

export type Tests_Web_UseDialogFocus_OpenerPage_Props = {
  open: Tests_Web_UseDialogFocus_OpenerPage_Props_Open;
  openerDisabled?: Tests_Web_UseDialogFocus_OpenerPage_Props_OpenerDisabled;
  openerRemoved?: Tests_Web_UseDialogFocus_OpenerPage_Props_OpenerRemoved;
};

export type Tests_Web_UseDialogFocus_OpenerPage_Returns = ReactElement;

export type Tests_Web_UseDialogFocus_OpenerPage_Open = boolean;

export type Tests_Web_UseDialogFocus_OpenerPage_OpenerDisabled = boolean;

export type Tests_Web_UseDialogFocus_OpenerPage_OpenerRemoved = boolean;

export type Tests_Web_UseDialogFocus_OpenerPage_DialogRef = RefObject<HTMLElement | null>;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_PageWindow = Window;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_PressTab_Backwards = boolean;

export type Tests_Web_UseDialogFocus_PressTab_Returns = void;

export type Tests_Web_UseDialogFocus_PressTab_Target = Element;

export type Tests_Web_UseDialogFocus_PressTab_Event = KeyboardEvent;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_RenderDialogs_Dialog_Label = string;

export type Tests_Web_UseDialogFocus_RenderDialogs_Dialog_Modal = boolean;

export type Tests_Web_UseDialogFocus_RenderDialogs_Dialog = {
  label: Tests_Web_UseDialogFocus_RenderDialogs_Dialog_Label;
  modal: Tests_Web_UseDialogFocus_RenderDialogs_Dialog_Modal;
};

export type Tests_Web_UseDialogFocus_RenderDialogs_Dialogs = Tests_Web_UseDialogFocus_RenderDialogs_Dialog[];

export type Tests_Web_UseDialogFocus_RenderDialogs_Returns = void;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_RenderPage_Element = ReactElement;

export type Tests_Web_UseDialogFocus_RenderPage_Returns = void;

export type Tests_Web_UseDialogFocus_RenderPage_Host = HTMLDivElement;

export type Tests_Web_UseDialogFocus_RenderPage_Root = Root | undefined;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_StrictModeSheet_Returns = ReactElement;

export type Tests_Web_UseDialogFocus_StrictModeSheet_DialogRef = RefObject<HTMLElement | null>;

export type Tests_Web_UseDialogFocus_StrictModeSheet_HeadingRef = RefObject<HTMLHeadingElement | null>;

export type Tests_Web_UseDialogFocus_StrictModeSheet_Heading = HTMLHeadingElement | null;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_StrictModeSheetPage_Props_Open = boolean;

export type Tests_Web_UseDialogFocus_StrictModeSheetPage_Props = {
  open: Tests_Web_UseDialogFocus_StrictModeSheetPage_Props_Open;
};

export type Tests_Web_UseDialogFocus_StrictModeSheetPage_Returns = ReactElement;

export type Tests_Web_UseDialogFocus_StrictModeSheetPage_Open = boolean;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_TestDialog_Props_Label = string;

export type Tests_Web_UseDialogFocus_TestDialog_Props_Modal = boolean;

export type Tests_Web_UseDialogFocus_TestDialog_Props = {
  label: Tests_Web_UseDialogFocus_TestDialog_Props_Label;
  modal: Tests_Web_UseDialogFocus_TestDialog_Props_Modal;
};

export type Tests_Web_UseDialogFocus_TestDialog_Returns = ReactElement;

export type Tests_Web_UseDialogFocus_TestDialog_Label = string;

export type Tests_Web_UseDialogFocus_TestDialog_Modal = boolean;

export type Tests_Web_UseDialogFocus_TestDialog_DialogRef = RefObject<HTMLElement | null>;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_TrapOwnsFocus_LetsOnlyTheDialogHoldingFocusOrTheTopmostOneMoveIt_Lower = object;

export type Tests_Web_UseDialogFocus_TrapOwnsFocus_LetsOnlyTheDialogHoldingFocusOrTheTopmostOneMoveIt_Upper = object;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_UseDialogFocus_RestoresFocusToTheOpenerOnCloseUnderStrictModeWhenAnInnerHeadingTakesFocus_OpenerButton = HTMLButtonElement;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_UseDialogFocus_ReturnsFocusToTheOpenerOrFallsBackToThePageHeadingWhenUnavailable_Heading = HTMLElement | null;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_UseDialogFocus_WrapsShiftTabToTheLastControlWhenFocusStartsOnANonTabbableHeadingBeforeTheFirstControl_Heading = HTMLElement | null;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_UseDialogFocus_WrapsTabToTheFirstControlWhenFocusIsOnANonTabbableElementAfterTheLastControl_FooterNote = HTMLElement | null;

/**
 * Tests - Web - Use Dialog Focus.
 *
 * @since 2.2.6
 */
export type Tests_Web_UseDialogFocus_WizardDialog_Props_NextDisabled = boolean;

export type Tests_Web_UseDialogFocus_WizardDialog_Props = {
  nextDisabled: Tests_Web_UseDialogFocus_WizardDialog_Props_NextDisabled;
};

export type Tests_Web_UseDialogFocus_WizardDialog_Returns = ReactElement;

export type Tests_Web_UseDialogFocus_WizardDialog_NextDisabled = boolean;

export type Tests_Web_UseDialogFocus_WizardDialog_DialogRef = RefObject<HTMLElement | null>;
