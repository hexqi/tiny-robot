/* empty css              */import{d as l}from"./opentiny-tiny-robot-angular-ykKWEdug.js";import{ɵ as n,a as d,e as a,d as s,i,g as m,k as g,l as p,m as c}from"./debug_node-C1BF9RsL.js";import"./core-SPo7tfyu.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-DywcAgZG.js";import"./index-TogVP7db.js";import"./chunk-JI3KAIOA-sYMOzJBZ.js";import"./chunk-NMJSP5HC-CuOaJKKU.js";import"./common_module-CmkyQmHm.js";const u=[{id:"general-model",label:"通用模型",features:[{key:"search",label:"联网搜索",type:"switch"}]}];class t{models=u;renderTriggerText=({model:r,featureValues:e})=>e.search?`${r.label} · 联网`:r.label;static ɵfac=function(e){return new(e||t)};static ɵcmp=n({type:t,selectors:[["demo-model-selector-trigger-text"]],decls:2,vars:2,consts:[[1,"model-selector-trigger-text-demo"],["defaultValue","general-model",3,"models","renderTriggerText"]],template:function(e,o){e&1&&(d(0,"div",0),a(1,"tr-model-selector",1),s()),e&2&&(i(),m("models",o.models)("renderTriggerText",o.renderTriggerText))},dependencies:[l],styles:[`.model-selector-trigger-text-demo[_ngcontent-%COMP%] {
      display: flex;
      min-height: 96px;
      align-items: center;
      padding: 20px;
      border: 1px solid var(--tr-border-color-default);
      border-radius: 12px;
      background: var(--tr-container-bg-default);
    }`]})}(typeof ngDevMode>"u"||ngDevMode)&&g(t,[{type:p,args:[{selector:"demo-model-selector-trigger-text",standalone:!0,imports:[l],template:`
    <div class="model-selector-trigger-text-demo">
      <tr-model-selector defaultValue="general-model" [models]="models" [renderTriggerText]="renderTriggerText" />
    </div>
  `,styles:[`
    .model-selector-trigger-text-demo {
      display: flex;
      min-height: 96px;
      align-items: center;
      padding: 20px;
      border: 1px solid var(--tr-border-color-default);
      border-radius: 12px;
      background: var(--tr-container-bg-default);
    }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&c(t,{className:"Demo",filePath:"model-selector/trigger-text/demo.component.ts",lineNumber:27});export{t as Demo};
