import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as s}from"./index-9JtENZtb.js";import{t as d,s as i}from"./storage-BD1W3ori.js";import{T as n,u as l}from"./chunk-NSEAZDB4-C4-LDwcE.js";/* empty css              */import"./index-yBjzXJbu.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./chunk-BCIFJUDM-DGjWUGrl.js";import"./index-DywcAgZG.js";function c(){const{theme:t,colorMode:o,setTheme:r,toggleColorMode:a,setColorMode:m}=l();return e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:["当前主题：",t||"默认","，颜色模式：",o]}),e.jsxs("div",{className:"theme-provider-demo-controls",children:[e.jsx("button",{type:"button",onClick:()=>r(""),children:"使用默认主题"}),e.jsx("button",{type:"button",onClick:()=>r("custom-theme"),children:"使用自定义主题"}),e.jsx("button",{type:"button",onClick:a,children:"切换亮暗配色"}),e.jsx("button",{type:"button",onClick:()=>m("auto"),children:"跟随系统"})]})]})}function k(){const[t,o]=s.useState(!0);return e.jsxs(e.Fragment,{children:[d&&e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:t,onChange:r=>o(r.target.checked)}),"显示主题卡片"]}),t&&e.jsxs("section",{id:"theme-provider-storage",className:"theme-provider-demo",children:[e.jsx(n,{targetElement:"#theme-provider-storage",storage:i,storageKey:"custom-theme-data-storage",children:e.jsx(c,{})}),e.jsx("style",{children:`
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

      .theme-provider-demo-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
    `})]})]})}export{k as default};
