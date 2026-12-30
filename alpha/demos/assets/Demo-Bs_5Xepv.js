import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{T as l,u as i}from"./chunk-NSEAZDB4-C4-LDwcE.js";/* empty css              */import"./index-yBjzXJbu.js";import"./chunk-BCIFJUDM-DGjWUGrl.js";import"./index-9JtENZtb.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-DywcAgZG.js";function n(){const{colorMode:r,resolvedColorMode:t,toggleColorMode:d,setColorMode:o}=i();return e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:["颜色模式：",r,"，实际配色：",t]}),e.jsxs("div",{className:"theme-provider-demo-controls",children:[e.jsx("button",{type:"button",onClick:d,children:"切换亮暗配色"}),e.jsx("button",{type:"button",onClick:()=>o("light"),children:"亮色"}),e.jsx("button",{type:"button",onClick:()=>o("dark"),children:"暗色"}),e.jsx("button",{type:"button",onClick:()=>o("auto"),children:"跟随系统"})]})]})}function b(){return e.jsxs("section",{id:"theme-provider-color-mode",className:"theme-provider-demo",children:[e.jsx(l,{targetElement:"#theme-provider-color-mode",children:e.jsx(n,{})}),e.jsx("style",{children:`
      .theme-provider-demo {
        --theme-example-background: var(--tr-container-bg-default);
        --theme-example-text: var(--tr-text-primary);

        padding: 12px;
        border: 1px solid var(--tr-border-color-default);
        border-radius: 8px;
        background: var(--theme-example-background);
        color: var(--theme-example-text);
      }

      .theme-provider-demo-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
    `})]})}export{b as default};
