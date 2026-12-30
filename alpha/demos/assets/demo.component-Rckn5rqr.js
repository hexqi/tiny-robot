/* empty css              */import{I as m,b as i,c,d as s}from"./opentiny-tiny-robot-angular-ykKWEdug.js";import{s as p,ɵ as u,a as t,b as _,d as n,c as g,i as a,g as b,o as f,k as v,l as x,m as h}from"./debug_node-C1BF9RsL.js";import"./core-SPo7tfyu.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-DywcAgZG.js";import"./index-TogVP7db.js";import"./chunk-JI3KAIOA-sYMOzJBZ.js";import"./chunk-NMJSP5HC-CuOaJKKU.js";import"./common_module-CmkyQmHm.js";class e{model=p("general-model",...ngDevMode?[{debugName:"model"}]:[]);models=[{id:"general-model",label:"通用模型",icon:m},{id:"reasoning-model",label:"推理模型",icon:i},{id:"lightweight-model",label:"轻量模型",icon:c}];static ɵfac=function(o){return new(o||e)};static ɵcmp=u({type:e,selectors:[["demo-model-selector-basic"]],decls:4,vars:3,consts:[[1,"model-selector-basic-demo"],[3,"modelValueChange","modelValue","models"],["aria-live","polite",1,"model-selector-basic-demo__status"]],template:function(o,l){o&1&&(t(0,"div",0)(1,"tr-model-selector",1),_("modelValueChange",function(r){return l.model.set(r)}),n(),t(2,"span",2),g(3),n()()),o&2&&(a(),b("modelValue",l.model())("models",l.models),a(2),f("当前模型：",l.model()))},dependencies:[s],styles:[`.model-selector-basic-demo[_ngcontent-%COMP%] {
      display: flex;
      min-height: 96px;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      padding: 20px;
      border: 1px solid var(--tr-border-color-default);
      border-radius: 12px;
      background: var(--tr-container-bg-default);
    }

    .model-selector-basic-demo__status[_ngcontent-%COMP%] {
      color: var(--tr-text-secondary);
      font-size: 13px;
    }`]})}(typeof ngDevMode>"u"||ngDevMode)&&v(e,[{type:x,args:[{selector:"demo-model-selector-basic",standalone:!0,imports:[s],template:`
    <div class="model-selector-basic-demo">
      <tr-model-selector [modelValue]="model()" [models]="models" (modelValueChange)="model.set($event)" />
      <span class="model-selector-basic-demo__status" aria-live="polite">当前模型：{{ model() }}</span>
    </div>
  `,styles:[`
    .model-selector-basic-demo {
      display: flex;
      min-height: 96px;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      padding: 20px;
      border: 1px solid var(--tr-border-color-default);
      border-radius: 12px;
      background: var(--tr-container-bg-default);
    }

    .model-selector-basic-demo__status {
      color: var(--tr-text-secondary);
      font-size: 13px;
    }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&h(e,{className:"Demo",filePath:"model-selector/basic/demo.component.ts",lineNumber:35});export{e as Demo};
