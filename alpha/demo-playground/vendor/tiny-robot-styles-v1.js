var r=`:root {
  /* ===== \u5C42\u7EA7\u7BA1\u7406 ===== */
  /* \u{1F9F1} \u57FA\u7840\u5C42\u7EA7\uFF1A\u7528\u4E8E\u9ED8\u8BA4\u6216\u80CC\u666F\u5143\u7D20\uFF0C\u786E\u4FDD\u4E0D\u906E\u6321\u4E3B\u8981\u5185\u5BB9 */
  --tr-z-index-base: 0;

  /* \u{1F4CC} \u56FA\u5B9A\u5B9A\u4F4D\u5C42\uFF1A\u5BFC\u822A\u680F\u3001\u4FA7\u8FB9\u680F\u7B49\u59CB\u7EC8\u505C\u7559\u5728\u89C6\u53E3\u4E2D\u7684\u5143\u7D20 */
  --tr-z-index-fixed: 100;

  /* \u{1FA82} \u6D6E\u52A8\u5F39\u5C42\uFF1A\u5982\u4E0B\u62C9\u83DC\u5355\u3001\u63D0\u793A\u6846\u3001\u6C14\u6CE1\u786E\u8BA4\u6846\u7B49\uFF0C\u901A\u5E38\u4F1A\u8986\u76D6\u5185\u5BB9\u4F46\u5C42\u7EA7\u4F4E\u4E8E\u6A21\u6001\u6846 */
  --tr-z-index-dropdown: 1000; /* \u4E0B\u62C9\u83DC\u5355 */
  --tr-z-index-popover-backdrop: 1490; /* \u6C14\u6CE1\u6846\u80CC\u666F\u906E\u7F69 */
  --tr-z-index-popover: 1500; /* \u6C14\u6CE1\u786E\u8BA4\u6846 */
  --tr-z-index-tooltip: 1800; /* \u6587\u5B57\u63D0\u793A */

  /* \u{1F9F1} \u6A21\u6001\u5F39\u7A97\u5C42\uFF1A\u6A21\u6001\u6846\u3001\u62BD\u5C49\u3001\u5168\u5C4F\u8986\u76D6\u5C42\u7B49\uFF0C\u901A\u5E38\u4F1A\u7981\u7528\u9875\u9762\u6EDA\u52A8 */
  --tr-z-index-modal-backdrop: 1990; /* \u6A21\u6001\u6846\u80CC\u666F\u906E\u7F69 */
  --tr-z-index-modal: 2000; /* \u6A21\u6001\u5BF9\u8BDD\u6846 */
  --tr-z-index-drawer: 2100; /* \u62BD\u5C49\u5BFC\u822A/\u9762\u677F */
  --tr-z-index-overlay: 2200; /* \u5168\u5C4F\u8986\u76D6\u5C42\uFF0C\u5982\u52A0\u8F7D\u4E2D\u6216\u7981\u7528\u9875\u9762\u4EA4\u4E92\u65F6\u4F7F\u7528 */

  /* \u{1F9C3} \u6D88\u606F\u63D0\u793A\u5C42\uFF1AToast\u3001Message \u7B49\u975E\u963B\u65AD\u5F0F\u63D0\u793A\u4FE1\u606F\uFF0C\u901A\u5E38\u77ED\u6682\u51FA\u73B0\u540E\u6D88\u5931 */
  --tr-z-index-toast: 3000; /* Toast \u63D0\u793A */
  --tr-z-index-message: 3100; /* Message \u901A\u77E5 */

  /* \u{1F6A8} \u6700\u9AD8\u4F18\u5148\u7EA7\uFF1A\u4F8B\u5982\u5168\u5C40\u52A0\u8F7D\u52A8\u753B\u3001\u5F3A\u5236\u66F4\u65B0\u63D0\u793A\u7B49\uFF0C\u786E\u4FDD\u59CB\u7EC8\u663E\u793A\u5728\u6700\u9876\u5C42 */
  --tr-z-index-loading: 9999; /* \u5168\u5C40\u52A0\u8F7D\u6307\u793A\u5668 */

  /* ===== \u95F4\u8DDD\u7CFB\u7EDF ===== */
  --tr-spacing-2xs: 2px;
  --tr-spacing-xs: 4px;
  --tr-spacing-sm: 8px;
  --tr-spacing-md: 12px;
  --tr-spacing-lg: 16px;
  --tr-spacing-xl: 20px;
  --tr-spacing-2xl: 24px;
  --tr-spacing-3xl: 28px;

  /* ===== \u5706\u89D2\u7CFB\u7EDF ===== */
  --tr-radius-xs: 2px;
  --tr-radius-sm: 4px;
  --tr-radius-md: 8px;
  --tr-radius-lg: 12px;
  --tr-radius-xl: 16px;
  --tr-radius-full: 9999px;

  /* ===== \u5B57\u4F53\u7CFB\u7EDF ===== */
  --tr-font-size-xs: 12px;
  --tr-font-size-sm: 14px;
  --tr-font-size-md: 16px;
  --tr-font-size-lg: 18px;
  --tr-font-size-xl: 20px;
  --tr-font-size-2xl: 22px;
  --tr-font-size-3xl: 24px;

  /* ===== \u5B57\u4F53\u7C97\u7EC6 ===== */
  --tr-font-weight-thin: 100;
  --tr-font-weight-extralight: 200;
  --tr-font-weight-light: 300;
  --tr-font-weight-regular: 400;
  --tr-font-weight-medium: 500;
  --tr-font-weight-semibold: 600;
  --tr-font-weight-bold: 700;
  --tr-font-weight-extrabold: 800;
  --tr-font-weight-black: 900;

  /* ===== Template Block \u5E03\u5C40\u5C3A\u5BF8 ===== */
  --tr-sender-template-border-radius: 6px;
  --tr-sender-template-padding: 2px 4px;
  --tr-sender-template-margin: 0 4px;
  --tr-sender-template-min-width: 32px;
}

:root,
[data-tr-color-mode='light'] {
  /* \u57FA\u7840\u989C\u8272 */
  --tr-color-primary: #1476ff;
  --tr-color-primary-light: #deecff;
  --tr-color-success: #5cb300;
  --tr-color-success-light: #e6f2d5;
  --tr-color-error: #f23030;
  --tr-color-error-light: #fce3e1;
  --tr-color-warning: #ff8800;
  --tr-color-warning-light: #ffebd1;
  --tr-color-info: var(--tr-color-primary);
  --tr-color-info-light: var(--tr-color-primary-light);

  /* ===== \u6587\u672C\u8272\u7CFB ===== */
  --tr-text-primary: #191919;
  --tr-text-secondary: #595959;
  --tr-text-tertiary: #808080;
  --tr-text-disabled: #c2c2c2;
  --tr-text-highlight: var(--tr-color-primary);
  --tr-text-link: var(--tr-color-primary);

  /* ===== \u56FE\u6807\u8272\u7CFB ===== */
  --tr-icon-color-default: var(--tr-text-secondary);
  --tr-icon-color-hover: var(--tr-text-primary);
  --tr-icon-color-active: var(--tr-text-primary);
  --tr-icon-color-disabled: var(--tr-text-disabled);
  --tr-icon-color-link: var(--tr-color-primary);

  /* ===== \u8FB9\u6846\u8272\u7CFB ===== */
  --tr-border-color-default: var(--tr-text-disabled);
  --tr-border-color-hover: var(--tr-color-primary);
  --tr-border-color-active: var(--tr-color-primary);
  --tr-border-color-disabled: var(--tr-text-disabled);

  /* ===== \u9875\u9762\u80CC\u666F ===== */
  --tr-page-bg-default: #f5f5f5;

  /* ===== \u5BB9\u5668\u80CC\u666F ===== */
  --tr-container-bg-default: #ffffff;
  --tr-container-bg-default-2: #fafafa;
  --tr-container-bg-hover: rgba(0, 0, 0, 0.04);
  --tr-container-bg-active: rgba(0, 0, 0, 0.15);
  --tr-container-bg-disabled: rgba(0, 0, 0, 0.04);

  /* ===== QuickAssist decoration tokens ===== */
  --tr-assist-border-color: #e6e6e6;
  --tr-assist-trigger-border-color: #dbdbdb;
  --tr-assist-suggestion-bg-hover: #f5f5f5;
  --tr-assist-icon-gradient-start: #7d00ff;
  --tr-assist-icon-gradient-middle: #b927ff;
  --tr-assist-icon-gradient-end: #ff6bb5;
  --tr-assist-box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.16);


  /* ===== MCP Server Picker ===== */
  --tr-mcp-server-picker-bg-default: #ffffff;
  --tr-mcp-server-picker-tabs-border-color-active: #191919;
  --tr-mcp-server-picker-tabs-divider-color: rgba(0, 0, 0, 0.1);
  --tr-mcp-server-picker-field-bg-color: var(--tr-mcp-server-picker-bg-default);
  --tr-mcp-server-picker-field-border-color: #dbdbdb;
  --tr-mcp-server-picker-muted-icon-color: #808080;
  --tr-mcp-server-picker-field-icon-color: var(--tr-mcp-server-picker-muted-icon-color);
  --tr-mcp-server-picker-card-bg-color: #f8f8f8;
  --tr-mcp-server-picker-bg-hover: rgba(0, 0, 0, 0.04);
  --tr-mcp-server-picker-header-button-border-color: var(--tr-border-color-default);
  --tr-mcp-server-picker-header-button-border-color-hover: var(--tr-border-color-default);
  --tr-mcp-server-picker-header-button-text-color: var(--tr-text-primary);
  --tr-mcp-server-picker-header-button-icon-color: var(--tr-mcp-server-picker-muted-icon-color);
  --tr-mcp-server-picker-market-button-border-color: var(--tr-border-color-default);
  --tr-mcp-server-picker-market-button-added-bg-color: #f0f0f0;
  --tr-mcp-server-picker-divider-color: rgba(0, 0, 0, 0.1);
  --tr-mcp-server-picker-tool-count-color: #e6e6e6;
  --tr-mcp-server-picker-shadow: 0px 4px 16px 0px rgba(0, 0, 0, 0.08);
  --tr-mcp-server-picker-border-color-default: #dbdbdb;

  /* ===== Dropdown Menu ===== */
  --tr-dropdown-menu-bg-color: #ffffff;
  --tr-dropdown-menu-box-shadow: 0 0 20px rgba(0, 0, 0, 0.08);
  --tr-dropdown-menu-item-color: var(--tr-text-primary);
  --tr-dropdown-menu-item-hover-bg-color: #f5f5f5;
  --tr-dropdown-menu-scrollbar-thumb-color: rgba(0, 0, 0, 0.2);

  /* ===== Flow Layout Buttons ===== */
  --tr-flow-layout-item-bg-color: rgba(0, 0, 0, 0.04);
  --tr-flow-layout-item-border-color: transparent;
  --tr-flow-layout-item-color: var(--tr-text-primary);
  --tr-flow-layout-item-hover-bg-color: rgba(0, 0, 0, 0.08);
  --tr-flow-layout-item-selected-bg-color: #ffffff;
  --tr-flow-layout-item-selected-border-color: #191919;
  --tr-flow-layout-dropdown-bg-color: #ffffff;
  --tr-flow-layout-dropdown-box-shadow: 0 0 16px rgba(0, 0, 0, 0.08);
  --tr-flow-layout-dropdown-item-color: var(--tr-text-primary);
  --tr-flow-layout-dropdown-selected-bg-color: #ffffff;
  --tr-flow-layout-dropdown-selected-border-color: #191919;
  --tr-flow-layout-dropdown-item-hover-bg-color: rgba(0, 0, 0, 0.04);

  /* ===== Suggestion Popover ===== */
  --tr-suggestion-popover-bg-color: #ffffff;
  --tr-suggestion-popover-box-shadow: 0 0 20px rgba(0, 0, 0, 0.08);
  --tr-suggestion-popover-color: var(--tr-text-primary);
  --tr-suggestion-popover-backdrop-color: rgba(0, 0, 0, 0.15);
  --tr-suggestion-popover-scrollbar-color: #dbdbdb;
  --tr-suggestion-popover-item-hover-box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  --tr-suggestion-popover-item-border-color: #f0f0f0;
  --tr-suggestion-popover-close-bg-color: var(--tr-icon-button-bg);
  --tr-suggestion-popover-close-hover-bg-color: var(--tr-container-bg-hover);
  --tr-suggestion-popover-close-color: var(--tr-text-secondary);
  --tr-suggestion-popover-loading-color: var(--tr-text-tertiary);
  --tr-suggestion-popover-no-data-color: var(--tr-text-primary);
  --tr-suggestion-popover-header-icon-color: var(--tr-color-primary);

  /* ===== Tooltip ===== */
  --tr-tooltip-bg-color: #ffffff;
  --tr-tooltip-color: var(--tr-text-primary);
  --tr-tooltip-shadow: 0 2px 12px rgba(0, 0, 0, 0.16);

  /* ===== Suggestion Pills ===== */
  --tr-suggestion-pill-button-bg-color: #ffffff;
  --tr-suggestion-pill-button-hover-bg-color: #ebebeb;
  --tr-suggestion-pill-button-box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  --tr-suggestion-pill-button-color: var(--tr-text-primary);
  --tr-suggestion-pills-expand-color: var(--tr-text-secondary);
  --tr-suggestion-pills-expand-bg-color: #ffffff;
  --tr-suggestion-pills-expand-hover-bg-color: #ebebeb;
  --tr-suggestion-pills-expand-box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);

  /* ===== \u9634\u5F71\u7CFB\u7EDF ===== */
  --tr-shadow-sm: 0 2px 12px rgba(0, 0, 0, 0.04);
  --tr-shadow-md: none;

  /* ===== Sender \u8F93\u5165\u6846 ===== */
  --tr-sender-bg-color-disabled: #f0f0f0;
  --tr-sender-text-color-disabled: #a0a0a0;
  --tr-sender-placeholder-color-disabled: #c0c0c0;
  --tr-sender-box-shadow: 0 4px 16px 0px rgba(0, 0, 0, 0.08);
  --tr-sender-header-border-bottom: 1px solid #e0e0e0;
  --tr-sender-button-active-bg: rgba(0, 0, 0, 0.12);
  --tr-sender-word-limit-color: #808080;
  --tr-sender-word-limit-error-color: #f23030;

  /* ===== Suggestion \u8054\u60F3\u5217\u8868 ===== */
  --tr-suggestion-bg-color: #ffffff;
  --tr-suggestion-box-shadow-color: rgba(0, 0, 0, 0.08);
  --tr-suggestion-text-color: #191919;
  --tr-suggestion-hover-bg-color: #f5f5f5;
  --tr-suggestion-scrollbar-thumb-color: rgba(0, 0, 0, 0.2);
  --tr-suggestion-scrollbar-thumb-hover-color: rgba(0, 0, 0, 0.3);
  --tr-suggestion-item-font-size: 14px;
  --tr-suggestion-item-icon-size: 16px;
  --tr-suggestion-autocomplete-color: #999999;
  --tr-suggestion-tab-hint-border: #999999;
  --tr-suggestion-tab-hint-color: #666666;
  --tr-suggestion-tab-hint-bg: rgba(255, 255, 255, 0.8);

  /* ===== Mention \u63D0\u53CA\u5217\u8868 ===== */
  --tr-sender-mention-color: #1476ff;
  --tr-sender-mention-bg: rgba(20, 118, 255, 0.1);
  --tr-sender-mention-hover-bg: rgba(20, 118, 255, 0.15);
  --tr-sender-mention-list-bg: #ffffff;
  --tr-sender-mention-list-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  --tr-sender-mention-text-primary: #191919;
  --tr-sender-mention-text-secondary: #666666;
  --tr-sender-mention-text-tertiary: #808080;
  --tr-sender-mention-item-hover-bg: #f5f5f5;
  --tr-sender-mention-item-selected-bg: #f5f5f5;
  --tr-sender-mention-scrollbar-thumb: rgba(0, 0, 0, 0.2);
  --tr-sender-mention-scrollbar-thumb-hover: rgba(0, 0, 0, 0.3);
  --tr-sender-mention-trigger-bg: rgba(20, 118, 255, 0.05);

  /* ===== Template Block \u6A21\u677F\u5757 ===== */
  --tr-sender-template-color: #1476ff;
  --tr-sender-template-bg: rgba(20, 118, 255, 0.1);

  /* ===== Template Select \u6A21\u677F\u9009\u62E9\u5668 ===== */
  --tr-sender-template-select-color: #1476ff;
  --tr-sender-template-select-placeholder-color: rgba(82, 145, 255, 0.5);
  --tr-sender-template-select-bg: rgba(20, 118, 255, 0.1);
  --tr-sender-template-select-bg-hover: rgba(20, 118, 255, 0.15);
  --tr-sender-template-select-bg-active: rgba(20, 118, 255, 0.2);
  --tr-sender-template-select-dropdown-bg: #ffffff;
  --tr-sender-template-select-dropdown-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  --tr-sender-template-select-text-primary: #191919;
  --tr-sender-template-select-text-secondary: #666666;
  --tr-sender-template-select-option-hover-bg: #f5f5f5;
  --tr-sender-template-select-option-selected-bg: #f5f5f5;
  --tr-sender-template-select-scrollbar-thumb: rgba(0, 0, 0, 0.2);
  --tr-sender-template-select-scrollbar-thumb-hover: rgba(0, 0, 0, 0.3);
}

/* ===== \u6DF1\u8272\u4E3B\u9898 ===== */
[data-tr-color-mode='dark'] {
  /* ===== \u57FA\u7840\u989C\u8272 ===== */
  --tr-color-primary: #5291ff;
  --tr-color-primary-light: #2e4364;
  --tr-color-success: #5ba854;
  --tr-color-success-light: #394e3b;
  --tr-color-error: #d94838;
  --tr-color-error-light: #583634;
  --tr-color-warning: #ff8800;
  --tr-color-warning-light: #624626;
  --tr-color-info: var(--tr-color-primary);
  --tr-color-info-light: var(--tr-color-primary-light);

  /* ===== \u6587\u672C\u8272\u7CFB ===== */
  --tr-text-primary: #e6e6e6;
  --tr-text-secondary: #b3b3b3;
  --tr-text-tertiary: #808080;
  --tr-text-disabled: #808080;
  --tr-text-highlight: var(--tr-color-primary);
  --tr-text-link: var(--tr-color-primary);

  /* ===== \u56FE\u6807\u8272\u7CFB ===== */
  --tr-icon-color-default: var(--tr-text-secondary);
  --tr-icon-color-hover: var(--tr-text-primary);
  --tr-icon-color-active: var(--tr-text-primary);
  --tr-icon-color-disabled: var(--tr-text-disabled);
  --tr-icon-color-link: var(--tr-color-primary);

  /* ===== \u8FB9\u6846\u8272\u7CFB ===== */
  --tr-border-color-default: var(--tr-text-disabled);
  --tr-border-color-hover: var(--tr-color-primary);
  --tr-border-color-active: var(--tr-color-primary);
  --tr-border-color-disabled: var(--tr-text-disabled);

  /* ===== \u9875\u9762\u80CC\u666F ===== */
  --tr-page-bg-default: #191919;

  /* ===== \u5BB9\u5668\u80CC\u666F ===== */
  /* TODO \u548C\u5BB9\u5668\u7EC4\u4EF6\u547D\u540D\u51B2\u7A81\uFF0C\u540E\u7EED\u7EDF\u4E00\u6539\u4E3A--tr-bg-x */
  --tr-container-bg-default: #262626;
  --tr-container-bg-default-2: rgba(255, 255, 255, 0.05);
  --tr-container-bg-hover: rgba(255, 255, 255, 0.1);
  --tr-container-bg-active: rgba(255, 255, 255, 0.15);
  --tr-container-bg-disabled: rgba(255, 255, 255, 0.06);

  /* ===== QuickAssist decoration tokens ===== */
  --tr-assist-border-color: rgba(255, 255, 255, 0.2);
  --tr-assist-trigger-border-color: rgba(255, 255, 255, 0.2);
  --tr-assist-suggestion-bg-hover: #262626;
  --tr-assist-icon-gradient-start: #b47aff;
  --tr-assist-icon-gradient-middle: #d580ff;
  --tr-assist-icon-gradient-end: #ff95cc;
  --tr-assist-box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.48);


  /* ===== \u9634\u5F71\u7CFB\u7EDF ===== */
  --tr-shadow-sm: 0 2px 12px rgba(0, 0, 0, 0.48);
  --tr-shadow-md: 0 4px 12px 0 rgba(0, 0, 0, 0.02);

  /* ===== MCP Server Picker ===== */
  --tr-mcp-server-picker-bg-default: #191919;
  --tr-mcp-server-picker-tabs-border-color-active: #E6E6E6;
  --tr-mcp-server-picker-tabs-divider-color: rgba(255, 255, 255, 0.1);
  --tr-mcp-server-picker-field-bg-color: var(--tr-mcp-server-picker-bg-default);
  --tr-mcp-server-picker-field-border-color: #4d4d4d;
  --tr-mcp-server-picker-muted-icon-color: #808080;
  --tr-mcp-server-picker-field-icon-color: var(--tr-mcp-server-picker-muted-icon-color);
  --tr-mcp-server-picker-card-bg-color: rgba(255, 255, 255, 0.05);
  --tr-mcp-server-picker-bg-hover: rgba(255, 255, 255, 0.1);
  --tr-mcp-server-picker-header-button-border-color: var(--tr-border-color-default);
  --tr-mcp-server-picker-header-button-border-color-hover: var(--tr-border-color-default);
  --tr-mcp-server-picker-header-button-text-color: var(--tr-text-primary);
  --tr-mcp-server-picker-header-button-icon-color: var(--tr-mcp-server-picker-muted-icon-color);
  --tr-mcp-server-picker-tool-count-color: #333333;
  --tr-mcp-server-picker-market-button-border-color: var(--tr-border-color-default);
  --tr-mcp-server-picker-market-button-added-bg-color: rgba(255, 255, 255, 0.1);
  --tr-mcp-server-picker-divider-color: rgba(255, 255, 255, 0.1);
  --tr-mcp-server-picker-shadow: 0px 4px 16px 0px rgba(255, 255, 255, 0.08);
  --tr-mcp-server-picker-border-color-default: rgba(255, 255, 255, 0.15);

  /* ===== Dropdown Menu ===== */
  --tr-dropdown-menu-bg-color: #333333;
  --tr-dropdown-menu-box-shadow: 0 0 20px rgba(0, 0, 0, 0.48);
  --tr-dropdown-menu-item-color: var(--tr-text-primary);
  --tr-dropdown-menu-item-hover-bg-color: #262626;
  --tr-dropdown-menu-scrollbar-thumb-color: rgba(255, 255, 255, 0.2);

  /* ===== Flow Layout Buttons ===== */
  --tr-flow-layout-item-bg-color: rgba(255, 255, 255, 0.08);
  --tr-flow-layout-item-border-color: transparent;
  --tr-flow-layout-item-color: var(--tr-text-primary);
  --tr-flow-layout-item-hover-bg-color: rgba(255, 255, 255, 0.12);
  --tr-flow-layout-item-selected-bg-color: #262626;
  --tr-flow-layout-item-selected-border-color: rgba(255, 255, 255, 0.15);
  --tr-flow-layout-dropdown-bg-color: #333333;
  --tr-flow-layout-dropdown-box-shadow: 0 0 16px rgba(0, 0, 0, 0.48);
  --tr-flow-layout-dropdown-item-color: var(--tr-text-primary);
  --tr-flow-layout-dropdown-selected-bg-color: #262626;
  --tr-flow-layout-dropdown-selected-border-color: rgba(255, 255, 255, 0.15);
  --tr-flow-layout-dropdown-item-hover-bg-color: #262626;

  /* ===== Suggestion Popover ===== */
  --tr-suggestion-popover-bg-color: #333333;
  --tr-suggestion-popover-box-shadow: 0 0 20px rgba(0, 0, 0, 0.48);
  --tr-suggestion-popover-color: var(--tr-text-primary);
  --tr-suggestion-popover-backdrop-color: rgba(0, 0, 0, 0.4);
  --tr-suggestion-popover-scrollbar-color: rgba(255, 255, 255, 0.2);
  --tr-suggestion-popover-item-hover-box-shadow: 0 4px 16px rgba(0, 0, 0, 0.48);
  --tr-suggestion-popover-item-border-color: rgba(255, 255, 255, 0.08);
  --tr-suggestion-popover-close-bg-color: var(--tr-icon-button-bg);
  --tr-suggestion-popover-close-hover-bg-color: var(--tr-container-bg-hover);
  --tr-suggestion-popover-close-color: var(--tr-text-secondary);
  --tr-suggestion-popover-loading-color: var(--tr-text-tertiary);
  --tr-suggestion-popover-no-data-color: var(--tr-text-primary);
  --tr-suggestion-popover-header-icon-color: var(--tr-color-primary);

  /* ===== Tooltip ===== */
  --tr-tooltip-bg-color: #262626;
  --tr-tooltip-color: var(--tr-text-primary);
  --tr-tooltip-shadow: 0 2px 12px rgba(0, 0, 0, 0.48);

  /* ===== Suggestion Pills ===== */
  --tr-suggestion-pill-button-bg-color: #262626;
  --tr-suggestion-pill-button-hover-bg-color: #333333;
  --tr-suggestion-pill-button-box-shadow: 0 4px 16px rgba(0, 0, 0, 0.48);
  --tr-suggestion-pill-button-color: var(--tr-text-primary);
  --tr-suggestion-pills-expand-color: var(--tr-text-secondary);
  --tr-suggestion-pills-expand-bg-color: rgba(255, 255, 255, 0.08);
  --tr-suggestion-pills-expand-hover-bg-color: rgba(255, 255, 255, 0.12);
  --tr-suggestion-pills-expand-box-shadow: 0 4px 16px rgba(0, 0, 0, 0.48);

  /* ===== Sender \u8F93\u5165\u6846 ===== */
  --tr-sender-bg-color-disabled: rgba(255, 255, 255, 0.06);
  --tr-sender-text-color-disabled: #808080;
  --tr-sender-placeholder-color-disabled: #666666;
  --tr-sender-box-shadow: 0 4px 16px 0px rgba(0, 0, 0, 0.48);
  --tr-sender-header-border-bottom: 1px solid #4a4a4a;
  --tr-sender-button-active-bg: rgba(255, 255, 255, 0.15);
  --tr-sender-word-limit-color: #808080;
  --tr-sender-word-limit-error-color: #d94838;

  /* ===== Suggestion \u8054\u60F3\u5217\u8868 ===== */
  --tr-suggestion-bg-color: #333333;
  --tr-suggestion-box-shadow-color: rgba(0, 0, 0, 0.48);
  --tr-suggestion-text-color: #e6e6e6;
  --tr-suggestion-hover-bg-color: #262626;
  --tr-suggestion-scrollbar-thumb-color: rgba(255, 255, 255, 0.2);
  --tr-suggestion-scrollbar-thumb-hover-color: rgba(255, 255, 255, 0.3);
  --tr-suggestion-item-font-size: 14px;
  --tr-suggestion-item-icon-size: 16px;
  --tr-suggestion-autocomplete-color: #808080;
  --tr-suggestion-tab-hint-border: #808080;
  --tr-suggestion-tab-hint-color: #b3b3b3;
  --tr-suggestion-tab-hint-bg: rgba(0, 0, 0, 0.3);

  /* ===== Mention \u63D0\u53CA\u5217\u8868 ===== */
  --tr-sender-mention-color: #5291ff;
  --tr-sender-mention-bg: rgba(82, 145, 255, 0.15);
  --tr-sender-mention-hover-bg: rgba(82, 145, 255, 0.2);
  --tr-sender-mention-list-bg: #333333;
  --tr-sender-mention-list-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.48);
  --tr-sender-mention-text-primary: #e6e6e6;
  --tr-sender-mention-text-secondary: #b3b3b3;
  --tr-sender-mention-text-tertiary: #808080;
  --tr-sender-mention-item-hover-bg: #262626;
  --tr-sender-mention-item-selected-bg: #262626;
  --tr-sender-mention-scrollbar-thumb: rgba(255, 255, 255, 0.2);
  --tr-sender-mention-scrollbar-thumb-hover: rgba(255, 255, 255, 0.3);
  --tr-sender-mention-trigger-bg: rgba(82, 145, 255, 0.1);

  /* ===== Template Block \u6A21\u677F\u5757 ===== */
  --tr-sender-template-color: #5291ff;
  --tr-sender-template-bg: rgba(82, 145, 255, 0.15);

  /* ===== Template Select \u6A21\u677F\u9009\u62E9\u5668 ===== */
  --tr-sender-template-select-color: #5291ff;
  --tr-sender-template-select-placeholder-color: rgba(82, 145, 255, 0.5);
  --tr-sender-template-select-bg: rgba(82, 145, 255, 0.15);
  --tr-sender-template-select-bg-hover: rgba(82, 145, 255, 0.2);
  --tr-sender-template-select-bg-active: rgba(82, 145, 255, 0.25);
  --tr-sender-template-select-dropdown-bg: #333333;
  --tr-sender-template-select-dropdown-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.48);
  --tr-sender-template-select-text-primary: #e6e6e6;
  --tr-sender-template-select-text-secondary: #b3b3b3;
  --tr-sender-template-select-option-hover-bg: #262626;
  --tr-sender-template-select-option-selected-bg: #262626;
  --tr-sender-template-select-scrollbar-thumb: rgba(255, 255, 255, 0.2);
  --tr-sender-template-select-scrollbar-thumb-hover: rgba(255, 255, 255, 0.3);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes ping {
  75%,
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

@keyframes pulse {
  50% {
    opacity: 0.5;
  }
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(-25%);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: none;
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}

button[class^='tr-'] {
  border: none;
}

[data-tr-color-mode='light'] {
  color-scheme: light;
}

[data-tr-color-mode='dark'] {
  color-scheme: dark;
}

:root,
[data-tr-theme],
[data-tr-color-mode] {
  --tr-anchor-width-collapsed: 32px;
  --tr-anchor-width-expanded: 240px;
  --tr-anchor-item-height: 32px;
  --tr-anchor-transition-duration: 200ms;
  --tr-anchor-surface-radius: 12px;
  --tr-anchor-item-radius: 6px;
  --tr-anchor-marker-width: 10px;
  --tr-anchor-marker-height: 4px;
  --tr-anchor-marker-radius: 64px;
  --tr-anchor-marker-track-size: 8px;
  --tr-anchor-item-color-active: var(--tr-color-primary);
  --tr-anchor-item-bg-hover: var(--tr-container-bg-hover);
  --tr-anchor-item-label-font-size: var(--tr-font-size-sm);
  --tr-anchor-item-label-font-weight: var(--tr-font-weight-regular);
  --tr-anchor-item-label-line-height: 24px;
  --tr-anchor-item-label-letter-spacing: 0px;
  --tr-anchor-marker-color-active: var(--tr-color-primary);
  --tr-anchor-search-bg: var(--tr-container-bg-default);
  --tr-anchor-search-color: var(--tr-text-primary);
  --tr-anchor-search-border: color-mix(in srgb, var(--tr-border-color-default) 42%, transparent);
  --tr-anchor-search-border-focus: color-mix(in srgb, var(--tr-color-primary) 52%, transparent);
  --tr-anchor-search-focus-ring: color-mix(in srgb, var(--tr-color-primary) 16%, transparent);
  --tr-anchor-search-radius: var(--tr-radius-md);
  --tr-anchor-empty-color: var(--tr-text-tertiary);
  --tr-anchor-focus-ring: color-mix(in srgb, var(--tr-color-primary) 58%, transparent);
  --tr-anchor-highlight-color: var(--tr-color-primary);
}
:root,
[data-tr-color-mode='light'] {
  --tr-anchor-bg: #ffffff;
  --tr-anchor-border: transparent;
  --tr-anchor-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  --tr-anchor-item-color: var(--tr-text-primary);
  --tr-anchor-marker-color: var(--tr-text-disabled);
  --tr-anchor-tooltip-bg: #ffffff;
  --tr-anchor-tooltip-color: var(--tr-text-primary);
  --tr-anchor-tooltip-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}
[data-tr-color-mode='dark'] {
  --tr-anchor-bg: #333333;
  --tr-anchor-border: transparent;
  --tr-anchor-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  --tr-anchor-item-color: var(--tr-text-primary);
  --tr-anchor-marker-color: var(--tr-text-secondary);
  --tr-anchor-tooltip-bg: #484848;
  --tr-anchor-tooltip-color: var(--tr-text-primary);
  --tr-anchor-tooltip-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

:root,
[data-tr-color-mode='light'] {
  /* ===== Attachments ===== */
  --tr-attachments-card-bg: #ffffff;
  --tr-attachments-card-border-color: #f0f0f0;
  --tr-attachments-card-hover-bg: #ffffff;
  --tr-attachments-card-hover-border-color: #f0f0f0;
  --tr-attachments-card-hover-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  --tr-attachments-title-color: var(--tr-text-primary);
  --tr-attachments-meta-color: var(--tr-text-tertiary);
  --tr-attachments-action-color: var(--tr-color-primary);
  --tr-attachments-action-hover-color: var(--tr-color-primary);
  --tr-attachments-action-hover-bg: transparent;
  --tr-attachments-retry-color: var(--tr-color-primary);
  --tr-attachments-retry-hover-bg: rgba(20, 118, 255, 0.05);
  --tr-attachments-close-icon-color: #c2c2c2;
  --tr-attachments-close-icon-hover-color: var(--tr-text-primary);
  --tr-attachments-status-overlay-bg: rgba(0, 0, 0, 0.4);
  --tr-attachments-picture-overlay-color: #ffffff;
  --tr-attachments-error-color: var(--tr-color-error);
  --tr-attachments-loading-text-color: #ffffff;
}
[data-tr-theme],
[data-tr-color-mode] {
  --tr-attachments-title-color: var(--tr-text-primary);
  --tr-attachments-meta-color: var(--tr-text-tertiary);
  --tr-attachments-action-color: var(--tr-color-primary);
  --tr-attachments-action-hover-color: var(--tr-color-primary);
  --tr-attachments-retry-color: var(--tr-color-primary);
  --tr-attachments-close-icon-hover-color: var(--tr-text-primary);
  --tr-attachments-error-color: var(--tr-color-error);
}
[data-tr-color-mode='dark'] {
  /* ===== Attachments ===== */
  --tr-attachments-card-bg: transparent;
  --tr-attachments-card-border-color: rgba(255, 255, 255, 0.15);
  --tr-attachments-card-hover-bg: rgba(255, 255, 255, 0.05);
  --tr-attachments-card-hover-border-color: transparent;
  --tr-attachments-card-hover-shadow: none;
  --tr-attachments-title-color: var(--tr-text-primary);
  --tr-attachments-meta-color: var(--tr-text-tertiary);
  --tr-attachments-action-color: var(--tr-color-primary);
  --tr-attachments-action-hover-color: var(--tr-color-primary);
  --tr-attachments-action-hover-bg: transparent;
  --tr-attachments-retry-color: var(--tr-color-primary);
  --tr-attachments-retry-hover-bg: rgba(82, 145, 255, 0.12);
  --tr-attachments-close-icon-color: #4d4d4d;
  --tr-attachments-close-icon-hover-color: var(--tr-text-primary);
  --tr-attachments-status-overlay-bg: rgba(0, 0, 0, 0.4);
  --tr-attachments-picture-overlay-color: #ffffff;
  --tr-attachments-error-color: var(--tr-color-error);
  --tr-attachments-loading-text-color: #ffffff;
}

:root {
  --tr-drag-overlay-bg-color: rgba(255, 255, 255, 0.8);
  --tr-drag-overlay-border-color: #808080;
  --tr-drag-overlay-title-color: #000000;
  --tr-drag-overlay-title-font-weight: 600;
  --tr-drag-overlay-description-color: #808080;
  --tr-drag-overlay-description-font-weight: 400;
  --tr-drag-overlay-content-padding: 40px;
  --tr-drag-overlay-content-border-width: 0;
  --tr-drag-overlay-content-border-radius: 40px;
  --tr-drag-overlay-icon-font-size: 80px;
  --tr-drag-overlay-icon-margin: 12px;
  --tr-drag-overlay-text-gap: 12px;
  --tr-drag-overlay-title-font-size: 16px;
  --tr-drag-overlay-title-line-height: 24px;
  --tr-drag-overlay-description-font-size: 14px;
  --tr-drag-overlay-description-line-height: 24px;
  --tr-drag-overlay-content-padding-fullscreen: 60px 420px;
  --tr-drag-overlay-content-border-width-fullscreen: 1px;
}

:root {
  --tr-icon-button-bg: transparent;
}
:root,
[data-tr-theme],
[data-tr-color-mode] {
  --tr-icon-button-default-hover-bg: var(--tr-container-bg-hover);
}

:root,
[data-tr-theme],
[data-tr-color-mode] {
  --tr-model-selector-trigger-text-color: var(--tr-text-primary);
  --tr-model-selector-trigger-icon-color: var(--tr-text-secondary);
  --tr-model-selector-trigger-outline-bg: var(--tr-container-bg-default);
  --tr-model-selector-trigger-outline-border: var(--tr-border-color-default);
  --tr-model-selector-trigger-ghost-bg: transparent;
  --tr-model-selector-trigger-ghost-border: transparent;
  --tr-model-selector-trigger-muted-bg: var(--tr-container-bg-default-2);
  --tr-model-selector-trigger-muted-border: transparent;
  --tr-model-selector-trigger-hover-bg: var(--tr-container-bg-hover);
  --tr-model-selector-trigger-hover-border: var(--tr-border-color-hover);
  --tr-model-selector-trigger-disabled-color: var(--tr-text-disabled);
  --tr-model-selector-panel-bg: var(--tr-dropdown-menu-bg-color);
  --tr-model-selector-panel-border: var(--tr-border-color-default);
  --tr-model-selector-panel-shadow: var(--tr-dropdown-menu-box-shadow);
  --tr-model-selector-divider-color: var(--tr-border-color-default);
  --tr-model-selector-item-color: var(--tr-dropdown-menu-item-color);
  --tr-model-selector-item-description-color: var(--tr-text-tertiary);
  --tr-model-selector-option-text-max-width: 320px;
  --tr-model-selector-item-hover-bg: var(--tr-dropdown-menu-item-hover-bg-color);
  --tr-model-selector-item-selected-color: var(--tr-color-primary);
  --tr-model-selector-item-disabled-color: var(--tr-text-disabled);
  --tr-model-selector-group-title-color: var(--tr-text-tertiary);
  --tr-model-selector-empty-color: var(--tr-text-secondary);
  --tr-model-selector-scrollbar-color: var(--tr-dropdown-menu-scrollbar-thumb-color);
  --tr-model-selector-field-label-color: var(--tr-text-secondary);
  --tr-model-selector-field-option-color: var(--tr-text-secondary);
  --tr-model-selector-field-option-border: var(--tr-border-color-default);
  --tr-model-selector-field-option-bg: transparent;
  --tr-model-selector-field-option-hover-bg: var(--tr-container-bg-hover);
  --tr-model-selector-field-option-active-color: var(--tr-color-primary);
  --tr-model-selector-field-option-active-border: var(--tr-color-primary);
  --tr-model-selector-field-option-active-bg: color-mix(in srgb, var(--tr-color-primary) 12%, transparent);
  --tr-model-selector-field-option-disabled-color: var(--tr-text-disabled);
}

.tr-anchor {
  --tr-anchor-surface-padding-inline: 8px;
  --tr-anchor-item-padding-inline: 11px;
  --tr-anchor-tooltip-gap: 10px;
  pointer-events: none;
  z-index: var(--tr-z-index-fixed);
  inline-size: var(--tr-anchor-width-collapsed);
  min-inline-size: var(--tr-anchor-width-collapsed);
  position: absolute;
  top: 0;
  bottom: 0;
}
.tr-anchor.is-right {
  right: var(--tr-chat-anchor-inset-inline-end, 0px);
}
.tr-anchor.is-left {
  left: 0;
}
.tr-anchor__overlay {
  position: absolute;
  top: 0;
  inline-size: var(--tr-anchor-width-collapsed);
  width: var(--tr-anchor-width-collapsed);
  overflow: visible;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  border-radius: var(--tr-anchor-surface-radius);
  pointer-events: auto;
  transition: width var(--tr-anchor-transition-duration) ease, inline-size var(--tr-anchor-transition-duration) ease, background-color var(--tr-anchor-transition-duration) ease, box-shadow var(--tr-anchor-transition-duration) ease;
}
.tr-anchor__overlay.is-scrollable {
  overflow-y: auto;
  overscroll-behavior: contain;
}
.tr-anchor__overlay.is-scrollable .tr-anchor__surface {
  flex-shrink: 0;
}
.tr-anchor.is-right .tr-anchor__overlay {
  right: 0;
}
.tr-anchor.is-left .tr-anchor__overlay {
  left: 0;
}
.tr-anchor.is-expanded .tr-anchor__overlay {
  inline-size: var(--tr-anchor-width-expanded);
  width: var(--tr-anchor-width-expanded);
  background: var(--tr-anchor-bg);
  box-shadow: inset 0 0 0 1px var(--tr-anchor-border), var(--tr-anchor-shadow);
}
.tr-anchor__surface {
  width: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  padding: 8px 0;
}
.tr-anchor__search-cap {
  flex-shrink: 0;
  padding: 10px 10px 4px;
}
.tr-anchor__search-cap.is-below {
  order: 1;
  padding: 4px 10px 10px;
}
.tr-anchor__panel {
  position: relative;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  overflow-anchor: none;
  scrollbar-width: none;
}
.tr-anchor__panel::-webkit-scrollbar {
  display: none;
}
@media (prefers-reduced-motion: reduce) {
  .tr-anchor__overlay {
    transition: none;
  }
}
.tr-anchor__list {
  position: relative;
  z-index: 1;
  list-style: none;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  width: 100%;
}
.tr-anchor__empty {
  padding: 20px 12px;
  color: var(--tr-anchor-empty-color);
  font-size: var(--tr-font-size-sm);
  text-align: center;
}
.tr-anchor__list-item {
  position: relative;
}
.tr-anchor__list-item.is-active .tr-anchor__marker {
  background: var(--tr-anchor-marker-color-active);
  transform: scale(1.25);
}
.tr-anchor__list-item.is-active .tr-anchor__item-label {
  color: var(--tr-anchor-item-color-active);
}
.tr-anchor__tooltip {
  position: absolute;
  transform: translateY(clamp(calc(8px - var(--tr-anchor-tooltip-y, 50vh)), var(--tr-anchor-tooltip-shift, -50%), calc(100vh - var(--tr-anchor-tooltip-y, 50vh) - 100% - 8px)));
  z-index: var(--tr-z-index-tooltip);
  box-sizing: border-box;
  width: min(280px, 55vw);
  max-width: calc(var(--tr-anchor-tooltip-space, 100vw) - var(--tr-anchor-tooltip-gap) - 8px);
  pointer-events: none;
  padding: 6px 12px;
  border-radius: var(--tr-radius-md);
  background: var(--tr-anchor-tooltip-bg);
  color: var(--tr-anchor-tooltip-color);
  box-shadow: var(--tr-anchor-tooltip-shadow);
  font-size: var(--tr-font-size-sm);
  line-height: 1.5;
  text-align: left;
  white-space: normal;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
  word-break: break-word;
}
.tr-anchor__tooltip.is-right {
  right: calc(var(--tr-anchor-tooltip-panel-width, var(--tr-anchor-width-expanded)) + var(--tr-anchor-tooltip-gap));
}
.tr-anchor__tooltip.is-left {
  left: calc(var(--tr-anchor-tooltip-panel-width, var(--tr-anchor-width-expanded)) + var(--tr-anchor-tooltip-gap));
}
.tr-anchor[data-tooltip-stacked] .tr-anchor__tooltip {
  --tr-anchor-stacked-width: min(calc(var(--tr-anchor-tooltip-panel-width, var(--tr-anchor-width-expanded)) - 16px), calc(100vw - 16px));
  --tr-anchor-stacked-offset: clamp(calc(8px - var(--tr-anchor-tooltip-inset, 0px)), 8px, calc(100vw - var(--tr-anchor-tooltip-inset, 0px) - var(--tr-anchor-stacked-width) - 8px));
  width: var(--tr-anchor-stacked-width);
  max-width: none;
}
.tr-anchor[data-tooltip-stacked] .tr-anchor__tooltip.is-right {
  right: var(--tr-anchor-stacked-offset);
}
.tr-anchor[data-tooltip-stacked] .tr-anchor__tooltip.is-left {
  left: var(--tr-anchor-stacked-offset);
}
.tr-anchor__item {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  display: grid;
  align-items: center;
  column-gap: 0;
  height: var(--tr-anchor-item-height);
  padding: 0 var(--tr-anchor-item-padding-inline);
  border: 0;
  border-radius: var(--tr-anchor-item-radius);
  background: transparent;
  color: var(--tr-anchor-item-color);
  cursor: pointer;
  text-align: left;
  transition: background-color 0.18s ease, color 0.18s ease;
}
.tr-anchor__item:focus-visible {
  background: var(--tr-anchor-item-bg-hover);
  outline: 2px solid var(--tr-anchor-focus-ring);
  outline-offset: -2px;
}
.tr-anchor__list-item:not(.is-expanded) .tr-anchor__item {
  padding-inline: 0;
}
.tr-anchor__list-item.is-right .tr-anchor__item {
  grid-template-columns: minmax(0, 1fr) var(--tr-anchor-marker-track-size);
  grid-template-areas: 'content marker';
  text-align: left;
}
.tr-anchor__list-item.is-left .tr-anchor__item {
  grid-template-columns: var(--tr-anchor-marker-track-size) minmax(0, 1fr);
  grid-template-areas: 'marker content';
  text-align: left;
}
.tr-anchor__list-item.is-expanded.is-hovered .tr-anchor__item {
  background: var(--tr-anchor-item-bg-hover);
}
.tr-anchor__list-item.is-expanded .tr-anchor__item {
  padding-inline: calc(var(--tr-anchor-surface-padding-inline) + var(--tr-anchor-item-padding-inline));
  column-gap: 8px;
}
.tr-anchor__marker-slot {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--tr-anchor-marker-track-size);
  min-inline-size: var(--tr-anchor-marker-track-size);
  block-size: var(--tr-anchor-marker-track-size);
}
.tr-anchor__list-item.is-right .tr-anchor__marker-slot {
  right: var(--tr-anchor-item-padding-inline);
}
.tr-anchor__list-item.is-left .tr-anchor__marker-slot {
  left: var(--tr-anchor-item-padding-inline);
}
.tr-anchor__marker {
  width: var(--tr-anchor-marker-width);
  height: var(--tr-anchor-marker-height);
  border-radius: var(--tr-anchor-marker-radius);
  background: var(--tr-anchor-marker-color);
  transition: background-color 0.18s ease, transform 0.18s ease;
}
.tr-anchor__item-content {
  grid-area: content;
  min-width: 0;
  display: flex;
  max-height: 100%;
  overflow: hidden;
}
.tr-anchor__list-item.is-right .tr-anchor__item-content,
.tr-anchor__list-item.is-left .tr-anchor__item-content {
  justify-content: flex-start;
}
.tr-anchor__item-label {
  flex: 1;
  font-size: var(--tr-anchor-item-label-font-size);
  font-weight: var(--tr-anchor-item-label-font-weight);
  line-height: var(--tr-anchor-item-label-line-height);
  letter-spacing: var(--tr-anchor-item-label-letter-spacing);
  overflow: hidden;
  max-width: 0;
  opacity: 0;
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: max-width var(--tr-anchor-transition-duration) ease, opacity var(--tr-anchor-transition-duration) ease, color 0.18s ease;
}
.tr-anchor__list-item.is-expanded .tr-anchor__item-label {
  max-width: calc(var(--tr-anchor-width-expanded) - 48px);
  opacity: 1;
}
.tr-anchor__highlight {
  color: var(--tr-anchor-highlight-color);
  background: transparent;
  font-weight: var(--tr-font-weight-semibold);
}
@media (prefers-reduced-motion: reduce) {
  .tr-anchor__item,
  .tr-anchor__item-label {
    transition: none;
  }
}
.tr-anchor__search {
  width: 100%;
  box-sizing: border-box;
  height: 32px;
  border: 1px solid var(--tr-anchor-search-border);
  border-radius: var(--tr-anchor-search-radius);
  background: var(--tr-anchor-search-bg);
  color: var(--tr-anchor-search-color);
  padding: 0 10px;
  outline: none;
}
.tr-anchor__search:focus {
  border-color: var(--tr-anchor-search-border-focus);
  box-shadow: 0 0 0 3px var(--tr-anchor-search-focus-ring);
}
.tr-anchor-target--flash {
  animation: tr-anchor-target-flash 0.7s ease-out;
}
.tr-anchor-target--outline {
  animation: tr-anchor-target-outline 0.9s ease-out;
}
@keyframes tr-anchor-target-flash {
  0% {
    background-color: color-mix(in srgb, var(--tr-color-primary) 12%, transparent);
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--tr-color-primary) 20%, transparent);
  }
  100% {
    background-color: transparent;
    box-shadow: none;
  }
}
@keyframes tr-anchor-target-outline {
  0% {
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--tr-color-primary) 42%, transparent);
  }
  100% {
    box-shadow: none;
  }
}

.tr-attachments {
  position: relative;
  border-radius: 8px;
  color: var(--tr-attachments-title-color);
}
.tr-attachments__file-list {
  display: flex;
  flex-direction: column;
  width: 100%;
  cursor: default;
}
.tr-attachments__file-list.no-wrap {
  flex-direction: row;
  overflow-x: auto;
  padding: 8px 0;
}
.tr-attachments__file-list.no-wrap .tr-file-card,
.tr-attachments__file-list.no-wrap .tr-file-card--picture {
  margin-bottom: 0;
  flex: 0 0 auto;
}
.tr-attachments__file-list.wrap {
  flex-direction: row;
  flex-wrap: wrap;
}
:where(.tr-attachments) .tr-file-card {
  display: flex;
  align-items: center;
  width: 192px;
  height: 56px;
  padding: 8px 12px 8px 8px;
}
:where(.tr-attachments) .tr-file-card,
:where(.tr-attachments) .tr-file-card--picture {
  position: relative;
  border-radius: 8px;
  margin-right: 8px;
  margin-bottom: 8px;
  transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  box-sizing: border-box;
  background: var(--tr-attachments-card-bg);
  border: 1px solid var(--tr-attachments-card-border-color);
}
:where(.tr-attachments) .tr-file-card:hover {
  background: var(--tr-attachments-card-hover-bg);
  border-color: var(--tr-attachments-card-hover-border-color);
  box-shadow: var(--tr-attachments-card-hover-shadow);
}
:where(.tr-attachments) .tr-file-card--picture {
  width: 60px;
  height: 60px;
  overflow: visible;
  cursor: pointer;
}
:where(.tr-attachments) .tr-file-card--uploading .tr-file-card__status {
  color: var(--tr-attachments-meta-color);
}
:where(.tr-attachments) .tr-file-card__close-btn {
  position: absolute;
  top: -8px;
  right: -8px;
  z-index: 20;
  border: none;
  background: transparent;
  color: var(--tr-attachments-close-icon-color);
  cursor: pointer;
  border-radius: 50%;
  transition: opacity 0.2s ease, color 0.2s ease;
  opacity: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
:where(.tr-attachments) .tr-file-card__close-btn:hover {
  color: var(--tr-attachments-close-icon-hover-color);
}
:where(.tr-attachments) .tr-file-card__close-btn:is(:where(.tr-file-card:hover, .tr-file-card--picture:hover) *) {
  opacity: 1;
}
:where(.tr-attachments) .tr-file-card__close-btn:is(:where(.tr-file-card, .tr-file-card--picture):has(:focus-visible) *) {
  opacity: 1;
}
:where(.tr-attachments) .tr-file-card__close-btn:is(:where(.tr-file-card--success) *) {
  opacity: 1;
}
:where(.tr-attachments) .tr-file-card__close-btn:focus-visible,
:where(.tr-attachments) .tr-file-card__picture-overlay:focus-visible,
:where(.tr-attachments) .tr-file-card__icon:focus-visible,
:where(.tr-attachments) .tr-file-card__retry-btn:focus-visible,
:where(.tr-attachments) .tr-file-card__action-btn > :is(a, button):focus-visible {
  outline: 2px solid var(--tr-color-primary);
  outline-offset: 2px;
}
:where(.tr-attachments) .tr-file-card__picture-container {
  width: 100%;
  height: 100%;
  position: relative;
  border-radius: inherit;
}
:where(.tr-attachments) .tr-file-card__picture-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
  transition: transform 0.3s ease;
}
:where(.tr-attachments) .tr-file-card__picture-overlay {
  padding: 0;
  border: none;
  cursor: pointer;
  font-family: inherit;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background-color: var(--tr-attachments-status-overlay-bg);
  color: var(--tr-attachments-picture-overlay-color);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  font-size: 12px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
:where(.tr-attachments) .tr-file-card__picture-overlay-text {
  font-weight: 500;
}
:where(.tr-attachments) .tr-file-card__picture-overlay:is(:where(.tr-file-card--picture.tr-file-card--success:hover, .tr-file-card--picture:has(:focus-visible)) *) {
  opacity: 1;
}
:where(.tr-attachments) .tr-file-card__default-container {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
}
:where(.tr-attachments) .tr-file-card__icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  margin-right: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
:where(.tr-attachments) .tr-file-card__icon:is(button) {
  color: inherit;
  background: transparent;
  border: none;
  padding: 0;
}
:where(.tr-attachments) .tr-file-card__icon-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
:where(.tr-attachments) .tr-file-card__icon--clickable {
  cursor: pointer;
  transition: transform 0.2s;
}
:where(.tr-attachments) .tr-file-card__icon--clickable:hover {
  transform: scale(1.05);
}
:where(.tr-attachments) .tr-file-card__icon--clickable:active {
  transform: scale(0.95);
}
:where(.tr-attachments) .tr-file-card__file-icon {
  display: inline-flex;
  font-size: 40px;
  color: currentColor;
}
:where(.tr-attachments) .tr-file-card__status-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  z-index: 10;
}
:where(.tr-attachments) .tr-file-card__status-overlay--icon {
  background-color: var(--tr-attachments-status-overlay-bg);
}
:where(.tr-attachments) .tr-file-card__status-overlay--picture {
  background-color: var(--tr-attachments-status-overlay-bg);
  z-index: 2;
}
:where(.tr-attachments) .tr-file-card__status-icon {
  font-size: 16px;
}
:where(.tr-attachments) .tr-file-card__status-icon--loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;
}
:where(.tr-attachments) .tr-file-card__status-icon--loading-text {
  width: 60px;
  height: 17px;
  text-align: center;
  font-size: 12px;
  color: var(--tr-attachments-loading-text-color);
}
:where(.tr-attachments) .tr-file-card__status-icon--error {
  color: #fff;
}
:where(.tr-attachments) .tr-file-card__content {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
:where(.tr-attachments) .tr-file-card__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
:where(.tr-attachments) .tr-file-card__name {
  text-align: left;
  width: 100%;
  height: 18px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--tr-attachments-title-color);
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
:where(.tr-attachments) .tr-file-card__status {
  display: flex;
  align-items: center;
  width: 100%;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--tr-attachments-meta-color);
}
:where(.tr-attachments) .tr-file-card__status-success {
  display: flex;
  align-items: center;
  width: 100%;
}
:where(.tr-attachments) .tr-file-card__status-success .tr-file-card__status-info {
  display: flex;
  align-items: center;
  gap: 10px;
}
:where(.tr-attachments) .tr-file-card__status-success .tr-file-card__actions {
  display: none;
  align-items: center;
  gap: 12px;
}
:where(.tr-attachments) .tr-file-card__status-success:is(.tr-attachments--keyboard *) {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}
:where(.tr-attachments) .tr-file-card__status-success:is(.tr-attachments--keyboard *) .tr-file-card__status-info,
:where(.tr-attachments) .tr-file-card__status-success:is(.tr-attachments--keyboard *) .tr-file-card__actions {
  grid-area: 1 / 1;
}
:where(.tr-attachments) .tr-file-card__status-success:is(.tr-attachments--keyboard *) .tr-file-card__actions {
  display: flex;
  opacity: 0;
  pointer-events: none;
}
:where(.tr-attachments) .tr-file-card__status-success:is( .tr-file-card:hover *, .tr-file-card:has(:focus-visible) *, :has(.tr-file-card__actions :is([data-tr-dialog-trigger], :focus-within))) .tr-file-card__status-info {
  display: none;
}
:where(.tr-attachments) .tr-file-card__status-success:is( .tr-file-card:hover *, .tr-file-card:has(:focus-visible) *, :has(.tr-file-card__actions :is([data-tr-dialog-trigger], :focus-within))) .tr-file-card__actions {
  display: flex;
  opacity: 1;
  pointer-events: auto;
}
:where(.tr-attachments) .tr-file-card__status-info {
  display: flex;
  align-items: center;
  gap: 10px;
}
:where(.tr-attachments) .tr-file-card__status-uploading {
  display: flex;
  align-items: center;
  width: 100%;
}
:where(.tr-attachments) .tr-file-card__status-error {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
}
:where(.tr-attachments) .tr-file-card__status-message {
  width: 100%;
}
:where(.tr-attachments) .tr-file-card__file-type {
  color: var(--tr-attachments-meta-color);
}
:where(.tr-attachments) .tr-file-card__file-size {
  color: var(--tr-attachments-meta-color);
}
:where(.tr-attachments) .tr-file-card__uploading-text {
  color: var(--tr-attachments-meta-color);
  font-size: 12px;
}
:where(.tr-attachments) .tr-file-card__error-text {
  color: var(--tr-attachments-error-color);
  font-size: 12px;
}
:where(.tr-attachments) .tr-file-card__retry-btn {
  background: transparent;
  border: none;
  color: var(--tr-attachments-retry-color);
  cursor: pointer;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
  transition: all 0.2s ease;
}
:where(.tr-attachments) .tr-file-card__retry-btn:hover {
  background-color: var(--tr-attachments-retry-hover-bg);
}
:where(.tr-attachments) .tr-file-card__action-btn {
  display: flex;
  align-items: center;
}
:where(.tr-attachments) .tr-file-card__action-btn > a,
:where(.tr-attachments) .tr-file-card__action-btn > button {
  height: 18px;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--tr-attachments-action-color);
  cursor: pointer;
  border-radius: 4px;
  transition: color 0.2s ease, background-color 0.2s ease;
  white-space: nowrap;
  font-size: 12px;
  line-height: 18px;
  text-decoration: none;
}
:where(.tr-attachments) .tr-file-card__action-btn--preview:hover,
:where(.tr-attachments) .tr-file-card__action-btn--download:hover {
  color: var(--tr-attachments-action-hover-color);
  background-color: var(--tr-attachments-action-hover-bg);
}
:where(.tr-attachments) .tr-file-card__error-retry {
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
}
:where(.tr-attachments) .tr-image-preview {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}
:where(.tr-attachments) .tr-image-preview:not([open]) {
  display: none;
}
:where(.tr-attachments) .tr-image-preview::backdrop {
  background: transparent;
}
:where(.tr-attachments) .tr-image-preview__main {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}
:where(.tr-attachments) .tr-image-preview__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: #898989;
  color: white;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}
:where(.tr-attachments) .tr-image-preview__nav:disabled {
  display: none;
}
:where(.tr-attachments) .tr-image-preview__nav--left {
  font-size: 16px;
  left: 100px;
}
:where(.tr-attachments) .tr-image-preview__nav--right {
  font-size: 16px;
  right: 100px;
}
:where(.tr-attachments) .tr-image-preview__content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 80%;
  max-height: 80vh;
}
:where(.tr-attachments) .tr-image-preview__image {
  max-width: 100%;
  max-height: calc(80vh - 120px);
  object-fit: contain;
  transition: transform 0.2s ease;
}
:where(.tr-attachments) .tr-image-preview__footer {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
:where(.tr-attachments) .tr-image-preview__thumbnails {
  display: flex;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  max-width: 80vw;
  overflow-x: auto;
}
:where(.tr-attachments) .tr-image-preview__thumbnail {
  width: 60px;
  height: 60px;
  cursor: pointer;
  border-radius: 8px;
  overflow: hidden;
  transition: border-color 0.2s;
  position: relative;
}
:where(.tr-attachments) .tr-image-preview__thumbnail::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.2);
  transition: background-color 0.2s;
}
:where(.tr-attachments) .tr-image-preview__thumbnail--active {
  background-color: transparent;
}
:where(.tr-attachments) .tr-image-preview__thumbnail--active::after {
  background-color: transparent;
}
:where(.tr-attachments) .tr-image-preview__thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
:where(.tr-attachments) .tr-image-preview__close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #595959;
  border: none;
  color: white;
  font-size: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tr-drag-overlay {
  /* \u4E0D\u5F71\u54CD\u5E03\u5C40\u7684\u53D8\u91CF */
  --bg-color: var(--tr-drag-overlay-bg-color);
  --border-color: var(--tr-drag-overlay-border-color);
  --title-color: var(--tr-drag-overlay-title-color);
  --title-font-weight: var(--tr-drag-overlay-title-font-weight);
  --description-color: var(--tr-drag-overlay-description-color);
  --description-font-weight: var(--tr-drag-overlay-description-font-weight);
  /* \u5F71\u54CD\u5E03\u5C40\u7684\u53D8\u91CF */
  --content-padding: var(--tr-drag-overlay-content-padding);
  --content-border-width: var(--tr-drag-overlay-content-border-width);
  --content-border-radius: var(--tr-drag-overlay-content-border-radius);
  --icon-font-size: var(--tr-drag-overlay-icon-font-size);
  --icon-margin: var(--tr-drag-overlay-icon-margin);
  --text-gap: var(--tr-drag-overlay-text-gap);
  --title-font-size: var(--tr-drag-overlay-title-font-size);
  --title-line-height: var(--tr-drag-overlay-title-line-height);
  --description-font-size: var(--tr-drag-overlay-description-font-size);
  --description-line-height: var(--tr-drag-overlay-description-line-height);
  /* \u6A21\u5F0F\u72B6\u6001\u8986\u76D6 */
}
.tr-drag-overlay.fullscreen {
  --content-padding: var(--tr-drag-overlay-content-padding-fullscreen, var(--tr-drag-overlay-content-padding));
  --content-border-width: var(--tr-drag-overlay-content-border-width-fullscreen, var(--tr-drag-overlay-content-border-width));
}
.tr-drag-overlay {
  background: var(--bg-color);
  backdrop-filter: blur(15px);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  border-radius: inherit;
  transition: opacity 0.2s ease;
  padding: var(--content-padding);
  z-index: 9999;
}
.tr-drag-overlay__content {
  display: flex;
  width: 100%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: var(--content-border-width) dashed var(--border-color);
  border-radius: var(--content-border-radius);
  text-align: center;
}
.tr-drag-overlay__icon {
  margin-bottom: var(--icon-margin);
  font-size: var(--icon-font-size);
}
.tr-drag-overlay__text {
  display: flex;
  flex-direction: column;
  gap: var(--text-gap);
  justify-content: center;
}
.tr-drag-overlay__title {
  color: var(--title-color);
  font-size: var(--title-font-size);
  font-weight: var(--title-font-weight);
  line-height: var(--title-line-height);
  letter-spacing: 0;
  text-align: center;
}
.tr-drag-overlay__description {
  width: 100%;
  color: var(--description-color);
  font-size: var(--description-font-size);
  font-weight: var(--description-font-weight);
  line-height: var(--description-line-height);
  letter-spacing: 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.tr-drag-overlay-fade-enter-active,
.tr-drag-overlay-fade-leave-active {
  transition: opacity 0.2s ease;
}
.tr-drag-overlay-fade-enter-from,
.tr-drag-overlay-fade-leave-to {
  opacity: 0;
}

button.tr-icon-button {
  --tr-icon-button-border-radius: 8px;
  --tr-icon-button-border-radius-rounded: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: var(--tr-icon-button-border-radius);
  cursor: pointer;
  padding: 0;
  transition: background-color 0.3s;
  background-color: var(--tr-icon-button-bg);
}
button.tr-icon-button:hover {
  background-color: var(--tr-icon-button-hover-bg, var(--tr-icon-button-default-hover-bg));
}
button.tr-icon-button.rounded {
  border-radius: var(--tr-icon-button-border-radius-rounded);
}
button.tr-icon-button.tr-icon-button--sized-icon {
  --tr-icon-button-icon-size: 16px;
}
button.tr-icon-button.tr-icon-button--sized-icon > * {
  width: var(--tr-icon-button-icon-size) !important;
  height: var(--tr-icon-button-icon-size) !important;
  font-size: var(--tr-icon-button-icon-size) !important;
}

.tr-model-selector {
  position: relative;
  display: inline-block;
  min-width: 0;
  vertical-align: middle;
}
.tr-model-selector__anchor {
  display: inline-flex;
  min-width: 0;
}
.tr-model-selector button.tr-model-selector__trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  min-width: 0;
  max-width: 280px;
  gap: 8px;
  border: 1px solid transparent;
  color: var(--tr-model-selector-trigger-text-color);
  cursor: pointer;
  font: inherit;
  line-height: 1;
  transition: border-color 0.18s ease, background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;
}
.tr-model-selector button.tr-model-selector__trigger--outline {
  border-color: var(--tr-model-selector-trigger-outline-border);
  background: var(--tr-model-selector-trigger-outline-bg);
}
.tr-model-selector button.tr-model-selector__trigger--ghost {
  border-color: var(--tr-model-selector-trigger-ghost-border);
  background: var(--tr-model-selector-trigger-ghost-bg);
}
.tr-model-selector button.tr-model-selector__trigger--muted {
  border-color: var(--tr-model-selector-trigger-muted-border);
  background: var(--tr-model-selector-trigger-muted-bg);
}
.tr-model-selector__trigger--small {
  min-height: 28px;
  padding: 4px 8px;
  border-radius: var(--tr-radius-md);
  font-size: var(--tr-font-size-xs);
}
.tr-model-selector__trigger--normal {
  min-height: 34px;
  padding: 6px 12px;
  border-radius: var(--tr-radius-lg);
  font-size: 13px;
}
.tr-model-selector__trigger--large {
  min-height: 40px;
  padding: 8px 14px;
  border-radius: var(--tr-radius-lg);
  font-size: var(--tr-font-size-sm);
}
.tr-model-selector__trigger:hover:not(:disabled),
.tr-model-selector__trigger.is-open:not(:disabled) {
  border-color: var(--tr-model-selector-trigger-hover-border);
  background: var(--tr-model-selector-trigger-hover-bg);
}
.tr-model-selector__trigger:focus-visible {
  outline: none;
  border-color: var(--tr-color-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--tr-color-primary) 16%, transparent);
}
.tr-model-selector__trigger:disabled {
  color: var(--tr-model-selector-trigger-disabled-color);
  cursor: not-allowed;
  opacity: 0.72;
}
.tr-model-selector__trigger-content {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  gap: 8px;
}
.tr-model-selector__trigger-icon,
.tr-model-selector__trigger-chevron,
.tr-model-selector__search-icon,
.tr-model-selector__option-icon,
.tr-model-selector__option-check {
  width: 1em;
  height: 1em;
  flex: 0 0 auto;
  object-fit: contain;
}
.tr-model-selector__trigger-label {
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tr-model-selector__trigger-chevron {
  color: var(--tr-model-selector-trigger-icon-color);
  transition: transform 0.18s ease;
}
.tr-model-selector__trigger.is-open .tr-model-selector__trigger-chevron {
  transform: rotate(180deg);
}
.tr-model-selector__dropdown-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  z-index: var(--tr-z-index-dropdown);
  visibility: hidden;
  pointer-events: none;
}
.tr-model-selector__dropdown-wrapper.is-positioned {
  visibility: visible;
  pointer-events: auto;
}
.tr-model-selector__dropdown-wrapper.is-positioned .tr-model-selector__dropdown-surface {
  animation: tr-model-selector-surface-in 0.16s ease both;
}
.tr-model-selector__panel {
  display: flex;
  width: max-content;
  min-width: max(100%, min(var(--tr-model-selector-open-min-width, 0px), var(--tr-model-selector-available-width, calc(100vw - 16px))));
  max-width: 100%;
  max-height: var(--tr-model-selector-available-height, min(480px, calc(100vh - 16px)));
  flex-direction: column;
  overflow: hidden auto;
  box-sizing: border-box;
  border: 1px solid color-mix(in srgb, var(--tr-model-selector-panel-border) 42%, transparent);
  border-radius: var(--tr-radius-xl);
  background: var(--tr-model-selector-panel-bg);
  box-shadow: var(--tr-model-selector-panel-shadow);
  color: var(--tr-model-selector-item-color);
}
.tr-model-selector__panel--small {
  font-size: var(--tr-font-size-xs);
}
.tr-model-selector__panel--normal {
  font-size: var(--tr-font-size-sm);
}
.tr-model-selector__panel--large {
  font-size: var(--tr-font-size-sm);
}
.tr-model-selector__header,
.tr-model-selector__footer {
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  flex: 0 0 auto;
  padding: 10px 12px;
}
.tr-model-selector__header {
  border-bottom: 1px solid color-mix(in srgb, var(--tr-model-selector-divider-color) 42%, transparent);
}
.tr-model-selector__footer {
  border-top: 1px solid color-mix(in srgb, var(--tr-model-selector-divider-color) 42%, transparent);
}
.tr-model-selector__footer:has(.tr-model-selector__field + .tr-model-selector__field) {
  min-height: 80px;
  flex-shrink: 1;
}
.tr-model-selector__field {
  display: flex;
  min-width: min(216px, calc(100vw - 42px));
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.tr-model-selector__field-label {
  flex: 0 0 auto;
  color: var(--tr-model-selector-field-label-color);
  font-size: var(--tr-font-size-xs);
  line-height: 20px;
}
.tr-model-selector__field-options {
  display: flex;
  min-width: 0;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 4px;
}
.tr-model-selector__field-option {
  min-width: 34px;
  min-height: 26px;
  padding: 3px 8px;
  border: 1px solid var(--tr-model-selector-field-option-border);
  border-radius: var(--tr-radius-md);
  outline: none;
  background: var(--tr-model-selector-field-option-bg);
  color: var(--tr-model-selector-field-option-color);
  cursor: pointer;
  font: inherit;
  font-size: var(--tr-font-size-xs);
  line-height: 18px;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}
.tr-model-selector__field-option:hover:not(:disabled):not(.is-active) {
  background: var(--tr-model-selector-field-option-hover-bg);
}
.tr-model-selector__field-option.is-active {
  border-color: var(--tr-model-selector-field-option-active-border);
  background: var(--tr-model-selector-field-option-active-bg);
  color: var(--tr-model-selector-field-option-active-color);
}
.tr-model-selector__field-option:focus-visible {
  border-color: var(--tr-color-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--tr-color-primary) 16%, transparent);
}
.tr-model-selector__field-option:disabled {
  color: var(--tr-model-selector-field-option-disabled-color);
  cursor: not-allowed;
  opacity: 0.72;
}
.tr-model-selector__search {
  display: flex;
  min-width: min(240px, var(--tr-model-selector-available-width, calc(100vw - 16px)));
  flex: 0 0 auto;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  box-sizing: border-box;
  border-bottom: 1px solid color-mix(in srgb, var(--tr-model-selector-divider-color) 42%, transparent);
}
.tr-model-selector__search-icon {
  color: var(--tr-text-tertiary);
}
.tr-model-selector__search-input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--tr-text-primary);
  font: inherit;
  line-height: 22px;
}
.tr-model-selector__search-input:focus-visible {
  outline-offset: 2px;
}
.tr-model-selector__search-input::placeholder {
  color: var(--tr-text-tertiary);
}
.tr-model-selector__content {
  min-height: 60px;
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 8px;
  outline: none;
  scrollbar-width: thin;
  scrollbar-color: var(--tr-model-selector-scrollbar-color) transparent;
}
.tr-model-selector__content.is-empty {
  min-height: 0;
  flex: 0 0 auto;
  height: 0;
  padding: 0;
  overflow: hidden;
}
.tr-model-selector__content::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
.tr-model-selector__content::-webkit-scrollbar-track {
  background: transparent;
}
.tr-model-selector__content::-webkit-scrollbar-thumb {
  border: 2px solid transparent;
  border-radius: var(--tr-radius-full);
  background: var(--tr-model-selector-scrollbar-color);
  background-clip: content-box;
}
.tr-model-selector__group + .tr-model-selector__group {
  margin-top: 8px;
}
.tr-model-selector__group-title {
  overflow: hidden;
  padding: 4px 8px 6px;
  color: var(--tr-model-selector-group-title-color);
  font-size: var(--tr-font-size-xs);
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tr-model-selector__option {
  display: flex;
  width: 100%;
  min-height: 44px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 10px;
  box-sizing: border-box;
  border-radius: 10px;
  background: transparent;
  color: var(--tr-model-selector-item-color);
  cursor: pointer;
  text-align: left;
  user-select: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.tr-model-selector__option + .tr-model-selector__option {
  margin-top: 2px;
}
.tr-model-selector__option:hover:not(.is-disabled),
.tr-model-selector__option.is-highlighted:not(.is-disabled) {
  background: var(--tr-model-selector-item-hover-bg);
}
.tr-model-selector__option.is-selected {
  color: var(--tr-model-selector-item-selected-color);
  background: color-mix(in srgb, var(--tr-color-primary) 12%, transparent);
}
.tr-model-selector__option.is-selected:hover:not(.is-disabled),
.tr-model-selector__option.is-selected.is-highlighted {
  background: color-mix(in srgb, var(--tr-color-primary) 18%, transparent);
}
.tr-model-selector__option.is-disabled {
  color: var(--tr-model-selector-item-disabled-color);
  cursor: not-allowed;
  opacity: 0.72;
}
.tr-model-selector__option-main {
  display: inline-flex;
  min-width: 0;
  align-items: center;
  gap: 10px;
}
.tr-model-selector__option-text {
  display: flex;
  min-width: 0;
  max-width: var(--tr-model-selector-option-text-max-width);
  flex-direction: column;
  gap: 2px;
}
.tr-model-selector__option-label,
.tr-model-selector__option-description {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tr-model-selector__option-label {
  color: inherit;
  line-height: 20px;
}
.tr-model-selector__option-description {
  color: var(--tr-model-selector-item-description-color);
  font-size: var(--tr-font-size-xs);
  line-height: 18px;
}
.tr-model-selector__option-check {
  color: var(--tr-model-selector-item-selected-color);
  visibility: hidden;
}
.tr-model-selector__option.is-selected .tr-model-selector__option-check {
  visibility: visible;
}
.tr-model-selector__empty {
  display: flex;
  min-width: min(238px, calc(100vw - 18px));
  min-height: 160px;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 16px;
  box-sizing: border-box;
  color: var(--tr-model-selector-empty-color);
  text-align: center;
}
.tr-model-selector__empty-icon {
  width: 72px;
  max-width: 40%;
  height: auto;
}
@keyframes tr-model-selector-surface-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .tr-model-selector__trigger,
  .tr-model-selector__trigger-chevron,
  .tr-model-selector__option,
  .tr-model-selector__field-option {
    transition: none;
  }
  .tr-model-selector__dropdown-wrapper.is-positioned .tr-model-selector__dropdown-surface {
    animation: none;
  }
}
@media (max-width: 480px) {
  .tr-model-selector button.tr-model-selector__trigger {
    max-width: min(240px, calc(100vw - 24px));
  }
}
.tr-model-selector__fields {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.tr-model-selector__field-switch {
  width: 30px;
  height: 18px;
  flex: 0 0 auto;
  padding: 2px;
  border: 0;
  border-radius: 10px;
  background: var(--tr-border-color-default);
  cursor: pointer;
}
.tr-model-selector__field-switch span {
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--tr-container-bg-default);
}
.tr-model-selector__field-switch[aria-checked='true'] {
  background: var(--tr-color-primary);
}
.tr-model-selector__field-switch[aria-checked='true'] span {
  transform: translateX(12px);
}
.tr-model-selector__field-switch:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.tr-model-selector__field-switch:focus-visible {
  outline: 2px solid var(--tr-color-primary);
  outline-offset: 2px;
}
`;var t=document.createElement("style");t.textContent=r;document.head.prepend(t);
