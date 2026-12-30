import"./core-SPo7tfyu.js";import{e as _,u as D}from"./opentiny-tiny-robot-angular-ykKWEdug.js";/* empty css              */import{s as E,ɵ as b,f as h,j as g,i as u,q as s,c as m,r as i,t as c,u as F,k as v,C as f,l as x,m as y,V as T,v as M,a as k,b as w,A as S,n as d,B as A,d as p,g as C,e as B}from"./debug_node-C1BF9RsL.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-DywcAgZG.js";import"./index-TogVP7db.js";import"./chunk-JI3KAIOA-sYMOzJBZ.js";import"./chunk-NMJSP5HC-CuOaJKKU.js";import"./common_module-CmkyQmHm.js";function N(){try{return{storage:window.localStorage,temporary:!1}}catch{const o=new Map;return{storage:{getItem:e=>o.get(e)??null,setItem:(e,t)=>{o.set(e,t)}},temporary:!0}}}const{storage:P,temporary:V}=N();function I(o,r){if(o&1){const e=M();k(0,"label")(1,"input",1),w("change",function(){S(e);const a=d();return A(a.visible.set(!a.visible()))}),p(),m(2,"显示主题卡片"),p()}if(o&2){const e=d();u(),C("checked",e.visible())}}function K(o,r){if(o&1&&(k(0,"section",0)(1,"tr-theme-provider",2),B(2,"demo-storage-controls"),p()()),o&2){const e=d();u(),C("storage",e.storage)}}class n{theme=D();static ɵfac=function(e){return new(e||n)};static ɵcmp=b({type:n,selectors:[["demo-storage-controls"]],decls:11,vars:2,consts:[[1,"theme-provider-demo-controls"],["type","button",3,"click"]],template:function(e,t){e&1&&(s(0,"p"),m(1),i(),s(2,"div",0)(3,"button",1),c("click",function(){return t.theme.setTheme("")}),m(4,"使用默认主题"),i(),s(5,"button",1),c("click",function(){return t.theme.setTheme("custom-theme")}),m(6,"使用自定义主题"),i(),s(7,"button",1),c("click",function(){return t.theme.toggleColorMode()}),m(8,"切换亮暗配色"),i(),s(9,"button",1),c("click",function(){return t.theme.setColorMode("auto")}),m(10,"跟随系统"),i()()),e&2&&(u(),F("当前主题：",t.theme.currentTheme()||"默认","，颜色模式：",t.theme.currentColorMode()))},encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&v(n,[{type:x,args:[{selector:"demo-storage-controls",changeDetection:f.OnPush,template:`
    <p>当前主题：{{ theme.currentTheme() || '默认' }}，颜色模式：{{ theme.currentColorMode() }}</p>
    <div class="theme-provider-demo-controls">
      <button type="button" (click)="theme.setTheme('')">使用默认主题</button>
      <button type="button" (click)="theme.setTheme('custom-theme')">使用自定义主题</button>
      <button type="button" (click)="theme.toggleColorMode()">切换亮暗配色</button>
      <button type="button" (click)="theme.setColorMode('auto')">跟随系统</button>
    </div>
  `}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(n,{className:"StorageControls",filePath:"theme-provider/storage/demo.component.ts",lineNumber:19});class l{storage=P;temporary=V;visible=E(!0,...ngDevMode?[{debugName:"visible"}]:[]);static ɵfac=function(e){return new(e||l)};static ɵcmp=b({type:l,selectors:[["demo-theme-storage"]],decls:2,vars:2,consts:[["id","theme-provider-storage",1,"theme-provider-demo"],["type","checkbox",3,"change","checked"],["targetElement","#theme-provider-storage","storageKey","custom-theme-data-storage",3,"storage"]],template:function(e,t){e&1&&(h(0,I,3,1,"label"),h(1,K,3,1,"section",0)),e&2&&(g(t.temporary?0:-1),u(),g(t.visible()?1:-1))},dependencies:[_,n],styles:[`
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
  `],encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&v(l,[{type:x,args:[{selector:"demo-theme-storage",changeDetection:f.OnPush,encapsulation:T.None,imports:[_,n],template:`
    @if (temporary) {
      <label><input type="checkbox" [checked]="visible()" (change)="visible.set(!visible())" />显示主题卡片</label>
    }
    @if (visible()) {
      <section id="theme-provider-storage" class="theme-provider-demo">
        <tr-theme-provider
          targetElement="#theme-provider-storage"
          [storage]="storage"
          storageKey="custom-theme-data-storage"
        >
          <demo-storage-controls />
        </tr-theme-provider>
      </section>
    }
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
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&y(l,{className:"Demo",filePath:"theme-provider/storage/demo.component.ts",lineNumber:73});export{l as Demo};
