import"./core-SPo7tfyu.js";import{e as l,u as f}from"./opentiny-tiny-robot-angular-ykKWEdug.js";/* empty css              */import{ɵ as p,a as x,e as g,d as b,q as r,c as a,r as d,t as s,i as _,o as k,k as c,C as i,l as h,m as u,V as y}from"./debug_node-C1BF9RsL.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-DywcAgZG.js";import"./index-TogVP7db.js";import"./chunk-JI3KAIOA-sYMOzJBZ.js";import"./chunk-NMJSP5HC-CuOaJKKU.js";import"./common_module-CmkyQmHm.js";class t{theme=f();static ɵfac=function(e){return new(e||t)};static ɵcmp=p({type:t,selectors:[["demo-theme-controls"]],decls:7,vars:1,consts:[[1,"theme-provider-demo-controls"],["type","button",3,"click"]],template:function(e,n){e&1&&(r(0,"p"),a(1),d(),r(2,"div",0)(3,"button",1),s("click",function(){return n.theme.setTheme("")}),a(4,"使用默认主题"),d(),r(5,"button",1),s("click",function(){return n.theme.setTheme("custom-theme")}),a(6,"使用自定义主题"),d()()),e&2&&(_(),k("当前主题：",n.theme.currentTheme()||"默认"))},encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&c(t,[{type:h,args:[{selector:"demo-theme-controls",changeDetection:i.OnPush,template:`
    <p>当前主题：{{ theme.currentTheme() || '默认' }}</p>
    <div class="theme-provider-demo-controls">
      <button type="button" (click)="theme.setTheme('')">使用默认主题</button>
      <button type="button" (click)="theme.setTheme('custom-theme')">使用自定义主题</button>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&u(t,{className:"ThemeControls",filePath:"theme-provider/basic/demo.component.ts",lineNumber:16});class o{static ɵfac=function(e){return new(e||o)};static ɵcmp=p({type:o,selectors:[["demo-theme"]],decls:3,vars:0,consts:[["id","theme-provider-theme",1,"theme-provider-demo"],["targetElement","#theme-provider-theme","defaultTheme","custom-theme"]],template:function(e,n){e&1&&(x(0,"section",0)(1,"tr-theme-provider",1),g(2,"demo-theme-controls"),b()())},dependencies:[l,t],styles:[`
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
  `],encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&c(o,[{type:h,args:[{selector:"demo-theme",changeDetection:i.OnPush,encapsulation:y.None,imports:[l,t],template:`
    <section id="theme-provider-theme" class="theme-provider-demo">
      <tr-theme-provider targetElement="#theme-provider-theme" defaultTheme="custom-theme">
        <demo-theme-controls />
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&u(o,{className:"Demo",filePath:"theme-provider/basic/demo.component.ts",lineNumber:61});export{o as Demo};
