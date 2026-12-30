import"./core-SPo7tfyu.js";import{e as s,u as _}from"./opentiny-tiny-robot-angular-ykKWEdug.js";/* empty css              */import{ɵ as i,a as b,e as g,d as f,q as r,c as n,r as l,t as m,i as C,u as M,k as p,C as u,l as h,m as v,V as x}from"./debug_node-C1BF9RsL.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-DywcAgZG.js";import"./index-TogVP7db.js";import"./chunk-JI3KAIOA-sYMOzJBZ.js";import"./chunk-NMJSP5HC-CuOaJKKU.js";import"./common_module-CmkyQmHm.js";class t{theme=_();static ɵfac=function(e){return new(e||t)};static ɵcmp=i({type:t,selectors:[["demo-color-mode-controls"]],decls:11,vars:2,consts:[[1,"theme-provider-demo-controls"],["type","button",3,"click"]],template:function(e,o){e&1&&(r(0,"p"),n(1),l(),r(2,"div",0)(3,"button",1),m("click",function(){return o.theme.toggleColorMode()}),n(4,"切换亮暗配色"),l(),r(5,"button",1),m("click",function(){return o.theme.setColorMode("light")}),n(6,"亮色"),l(),r(7,"button",1),m("click",function(){return o.theme.setColorMode("dark")}),n(8,"暗色"),l(),r(9,"button",1),m("click",function(){return o.theme.setColorMode("auto")}),n(10,"跟随系统"),l()()),e&2&&(C(),M("颜色模式：",o.theme.currentColorMode(),"，实际配色：",o.theme.resolvedColorMode()))},encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&p(t,[{type:h,args:[{selector:"demo-color-mode-controls",changeDetection:u.OnPush,template:`
    <p>颜色模式：{{ theme.currentColorMode() }}，实际配色：{{ theme.resolvedColorMode() }}</p>
    <div class="theme-provider-demo-controls">
      <button type="button" (click)="theme.toggleColorMode()">切换亮暗配色</button>
      <button type="button" (click)="theme.setColorMode('light')">亮色</button>
      <button type="button" (click)="theme.setColorMode('dark')">暗色</button>
      <button type="button" (click)="theme.setColorMode('auto')">跟随系统</button>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&v(t,{className:"ColorModeControls",filePath:"theme-provider/color-mode/demo.component.ts",lineNumber:18});class d{static ɵfac=function(e){return new(e||d)};static ɵcmp=i({type:d,selectors:[["demo-color-mode"]],decls:3,vars:0,consts:[["id","theme-provider-color-mode",1,"theme-provider-demo"],["targetElement","#theme-provider-color-mode"]],template:function(e,o){e&1&&(b(0,"section",0)(1,"tr-theme-provider",1),g(2,"demo-color-mode-controls"),f()())},dependencies:[s,t],styles:[`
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
  `],encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&p(d,[{type:h,args:[{selector:"demo-color-mode",changeDetection:u.OnPush,encapsulation:x.None,imports:[s,t],template:`
    <section id="theme-provider-color-mode" class="theme-provider-demo">
      <tr-theme-provider targetElement="#theme-provider-color-mode">
        <demo-color-mode-controls />
      </tr-theme-provider>
    </section>
  `,styles:[`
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&v(d,{className:"Demo",filePath:"theme-provider/color-mode/demo.component.ts",lineNumber:53});export{d as Demo};
