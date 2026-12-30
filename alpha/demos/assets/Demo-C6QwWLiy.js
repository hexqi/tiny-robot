import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{T as r,u as d}from"./chunk-NSEAZDB4-C4-LDwcE.js";/* empty css              */import"./index-yBjzXJbu.js";import"./chunk-BCIFJUDM-DGjWUGrl.js";import"./index-9JtENZtb.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-DywcAgZG.js";function o(){const{theme:m,setTheme:t}=d();return e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:["当前主题：",m||"默认"]}),e.jsxs("div",{className:"theme-provider-demo-controls",children:[e.jsx("button",{type:"button",onClick:()=>t(""),children:"使用默认主题"}),e.jsx("button",{type:"button",onClick:()=>t("custom-theme"),children:"使用自定义主题"})]})]})}function x(){return e.jsxs("section",{id:"theme-provider-nested-one",className:"theme-provider-demo","aria-label":"外层主题",children:[e.jsxs(r,{targetElement:"#theme-provider-nested-one",defaultTheme:"custom-theme",children:[e.jsx(o,{}),e.jsx("section",{id:"theme-provider-nested-two",className:"theme-provider-demo","aria-label":"内层主题",children:e.jsx(r,{targetElement:"#theme-provider-nested-two",children:e.jsx(o,{})})})]}),e.jsx("style",{children:`
        .theme-provider-demo {
          --theme-example-background: var(--tr-container-bg-default);
          --theme-example-text: var(--tr-text-primary);

          padding: 12px;
          border: 1px solid var(--tr-border-color-default);
          border-radius: 8px;
          background: var(--theme-example-background);
          color: var(--theme-example-text);
        }

        .theme-provider-demo[data-tr-theme='custom-theme'] {
          --theme-example-background: #fff7ed;
          --theme-example-text: #9a3412;
        }

        .theme-provider-demo[data-tr-theme='custom-theme'][data-tr-color-mode='dark'] {
          --theme-example-background: #431407;
          --theme-example-text: #fed7aa;
        }

        .theme-provider-demo .theme-provider-demo {
          margin-top: 12px;
        }

        .theme-provider-demo-controls {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
      `})]})}export{x as default};
