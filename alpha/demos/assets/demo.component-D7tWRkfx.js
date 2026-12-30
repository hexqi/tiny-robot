import"./core-SPo7tfyu.js";import{e as l,u as g}from"./opentiny-tiny-robot-angular-ykKWEdug.js";/* empty css              */import{ɵ as c,a as s,e as i,d as b,q as m,c as a,r as d,t as p,i as _,o as k,k as h,C as u,l as v,m as f,V as y}from"./debug_node-C1BF9RsL.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-DywcAgZG.js";import"./index-TogVP7db.js";import"./chunk-JI3KAIOA-sYMOzJBZ.js";import"./chunk-NMJSP5HC-CuOaJKKU.js";import"./common_module-CmkyQmHm.js";class t{theme=g();static ɵfac=function(e){return new(e||t)};static ɵcmp=c({type:t,selectors:[["demo-theme-controls"]],decls:7,vars:1,consts:[[1,"theme-provider-demo-controls"],["type","button",3,"click"]],template:function(e,n){e&1&&(m(0,"p"),a(1),d(),m(2,"div",0)(3,"button",1),p("click",function(){return n.theme.setTheme("")}),a(4,"使用默认主题"),d(),m(5,"button",1),p("click",function(){return n.theme.setTheme("custom-theme")}),a(6,"使用自定义主题"),d()()),e&2&&(_(),k("当前主题：",n.theme.currentTheme()||"默认"))},encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&h(t,[{type:v,args:[{selector:"demo-theme-controls",changeDetection:u.OnPush,template:`
    <p>当前主题：{{ theme.currentTheme() || '默认' }}</p>
    <div class="theme-provider-demo-controls">
      <button type="button" (click)="theme.setTheme('')">使用默认主题</button>
      <button type="button" (click)="theme.setTheme('custom-theme')">使用自定义主题</button>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&f(t,{className:"ThemeControls",filePath:"theme-provider/nested/demo.component.ts",lineNumber:16});class o{static ɵfac=function(e){return new(e||o)};static ɵcmp=c({type:o,selectors:[["demo-nested-theme"]],decls:6,vars:0,consts:[["id","theme-provider-nested-one","aria-label","外层主题",1,"theme-provider-demo"],["targetElement","#theme-provider-nested-one","defaultTheme","custom-theme"],["id","theme-provider-nested-two","aria-label","内层主题",1,"theme-provider-demo"],["targetElement","#theme-provider-nested-two"]],template:function(e,n){e&1&&(s(0,"section",0)(1,"tr-theme-provider",1),i(2,"demo-theme-controls"),s(3,"section",2)(4,"tr-theme-provider",3),i(5,"demo-theme-controls"),b()()()())},dependencies:[l,t],styles:[`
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
  `],encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&h(o,[{type:v,args:[{selector:"demo-nested-theme",changeDetection:u.OnPush,encapsulation:y.None,imports:[l,t],template:`
    <section id="theme-provider-nested-one" class="theme-provider-demo" aria-label="外层主题">
      <tr-theme-provider targetElement="#theme-provider-nested-one" defaultTheme="custom-theme">
        <demo-theme-controls />
        <section id="theme-provider-nested-two" class="theme-provider-demo" aria-label="内层主题">
          <tr-theme-provider targetElement="#theme-provider-nested-two">
            <demo-theme-controls />
          </tr-theme-provider>
        </section>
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

    .theme-provider-demo .theme-provider-demo {
      margin-top: 12px;
    }

    .theme-provider-demo-controls {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&f(o,{className:"Demo",filePath:"theme-provider/nested/demo.component.ts",lineNumber:70});export{o as Demo};
