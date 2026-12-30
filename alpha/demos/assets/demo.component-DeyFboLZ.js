import{f as d}from"./opentiny-tiny-robot-angular-ykKWEdug.js";/* empty css              */import{s as _,ɵ as h,v as g,a as n,c,d as a,w as f,b as u,x,i,o as v,y as b,g as C,z as w,p as l,A as M,B as D,k as y,l as O,m as P}from"./debug_node-C1BF9RsL.js";import"./core-SPo7tfyu.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-DywcAgZG.js";import"./index-TogVP7db.js";import"./chunk-JI3KAIOA-sYMOzJBZ.js";import"./chunk-NMJSP5HC-CuOaJKKU.js";import"./common_module-CmkyQmHm.js";const T=[{id:"plan",label:"计划",text:"确认版本范围与负责人。"},{id:"test",label:"验证",text:"检查关键流程，记录测试结果。"},{id:"ship",label:"发布",text:"准备回滚方案，分批上线。"}],z=(r,t)=>t.id;function F(r,t){if(r&1&&(n(0,"section")(1,"strong"),c(2),a(),n(3,"p"),c(4),a()()),r&2){const e=t.$implicit;w("data-anchor-id",e.id),i(2),l(e.label),i(2),l(e.text)}}class o{items=T;selected=_("",...ngDevMode?[{debugName:"selected"}]:[]);static ɵfac=function(e){return new(e||o)};static ɵcmp=h({type:o,selectors:[["demo-anchor"]],decls:8,vars:5,consts:[["container",""],[1,"chapter-frame"],[1,"chapters"],["expandTrigger","manual",3,"selected","items","scrollContainer","activeOffset","expanded"]],template:function(e,s){if(e&1){const p=g();n(0,"output"),c(1),a(),n(2,"div",1)(3,"div",2,0),f(5,F,5,3,"section",null,z),a(),n(7,"tr-anchor",3),u("selected",function(m){return M(p),D(s.selected.set(m.label))}),a()()}if(e&2){const p=x(4);i(),v("最近选择：",s.selected()||"暂无"),i(4),b(s.items),i(2),C("items",s.items)("scrollContainer",p)("activeOffset",0)("expanded",!0)}},dependencies:[d],styles:[`.chapter-frame[_ngcontent-%COMP%] {
      position: relative;
      height: 240px;
      margin-top: 12px;
      --tr-anchor-width-expanded: min(168px, 48vw);
    }

    .chapters[_ngcontent-%COMP%] {
      height: 100%;
      overflow: auto;
    }

    .chapters[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] {
      box-sizing: border-box;
      min-height: 100%;
      padding: 12px min(180px, 51vw) 12px 8px;
    }

    .chapters[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
      font-size: 14px;
      line-height: 1.6;
    }`]})}(typeof ngDevMode>"u"||ngDevMode)&&y(o,[{type:O,args:[{selector:"demo-anchor",imports:[d],template:`
    <output>最近选择：{{ selected() || '暂无' }}</output>
    <div class="chapter-frame">
      <div #container class="chapters">
        @for (item of items; track item.id) {
          <section [attr.data-anchor-id]="item.id">
            <strong>{{ item.label }}</strong>
            <p>{{ item.text }}</p>
          </section>
        }
      </div>
      <tr-anchor
        [items]="items"
        [scrollContainer]="container"
        [activeOffset]="0"
        expandTrigger="manual"
        [expanded]="true"
        (selected)="selected.set($event.label)"
      />
    </div>
  `,styles:[`
    .chapter-frame {
      position: relative;
      height: 240px;
      margin-top: 12px;
      --tr-anchor-width-expanded: min(168px, 48vw);
    }

    .chapters {
      height: 100%;
      overflow: auto;
    }

    .chapters section {
      box-sizing: border-box;
      min-height: 100%;
      padding: 12px min(180px, 51vw) 12px 8px;
    }

    .chapters p {
      font-size: 14px;
      line-height: 1.6;
    }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&P(o,{className:"Demo",filePath:"anchor/basic/demo.component.ts",lineNumber:55});export{o as Demo};
