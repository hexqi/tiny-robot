import{T as u,a as v}from"./opentiny-tiny-robot-angular-ykKWEdug.js";/* empty css              */import{s as g,ɵ as f,a as d,b as h,c as p,d as s,e as C,f as l,g as _,h as y,i as o,j as m,k as x,C as z,l as T,m as b,n as D,o as j,p as E}from"./debug_node-C1BF9RsL.js";import"./core-SPo7tfyu.js";import"./chunk-I5WZNAQ6-BfvpKzWo.js";import"./index-DywcAgZG.js";import"./index-TogVP7db.js";import"./chunk-JI3KAIOA-sYMOzJBZ.js";import"./chunk-NMJSP5HC-CuOaJKKU.js";import"./common_module-CmkyQmHm.js";const M=()=>({accept:".txt"});function F(n,t){if(n&1&&(d(0,"div"),p(1),s()),n&2){const e=D();o(),j("已接收 ",e.accepted())}}function N(n,t){if(n&1&&(d(0,"div"),p(1),s()),n&2){const e=D();o(),E(e.rejected())}}class i{target=g(null,...ngDevMode?[{debugName:"target"}]:[]);accepted=g("",...ngDevMode?[{debugName:"accepted"}]:[]);rejected=g("",...ngDevMode?[{debugName:"rejected"}]:[]);receive(t){this.accepted.set(t.map(e=>e.name).join("、"))}draggingChanged({dragging:t,element:e}){this.target.set(e),t&&(this.accepted.set(""),this.rejected.set(""))}static ɵfac=function(e){return new(e||i)};static ɵcmp=f({type:i,selectors:[["demo-drag-overlay"]],decls:6,vars:6,consts:[[1,"file-drop-target",3,"dropzoneDrop","dropzoneError","dropzoneDraggingChange","trDropzone"],["overlayTitle","松开以接收文件",3,"isDragging","dragTarget"],["role","status"]],template:function(e,r){e&1&&(d(0,"div",0),h("dropzoneDrop",function(a){return r.receive(a)})("dropzoneError",function(a){return r.rejected.set(a.message)})("dropzoneDraggingChange",function(a){return r.draggingChanged(a)}),p(1," 将 .txt 文件拖到此处 "),s(),C(2,"tr-drag-overlay",1),d(3,"div",2),l(4,F,2,1,"div"),l(5,N,2,1,"div"),s()),e&2&&(_("trDropzone",y(5,M)),o(2),_("isDragging",r.target()!==null)("dragTarget",r.target()),o(2),m(r.accepted()?4:-1),o(),m(r.rejected()?5:-1))},dependencies:[u,v],styles:[`.file-drop-target[_ngcontent-%COMP%] {
      display: grid;
      min-height: 180px;
      place-items: center;
      border: 1px dashed var(--vp-c-text-2);
      border-radius: 8px;
    }`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&x(i,[{type:T,args:[{selector:"demo-drag-overlay",imports:[u,v],changeDetection:z.OnPush,template:`
    <div
      class="file-drop-target"
      [trDropzone]="{ accept: '.txt' }"
      (dropzoneDrop)="receive($event)"
      (dropzoneError)="rejected.set($event.message)"
      (dropzoneDraggingChange)="draggingChanged($event)"
    >
      将 .txt 文件拖到此处
    </div>
    <tr-drag-overlay [isDragging]="target() !== null" [dragTarget]="target()" overlayTitle="松开以接收文件" />
    <div role="status">
      @if (accepted()) {
        <div>已接收 {{ accepted() }}</div>
      }
      @if (rejected()) {
        <div>{{ rejected() }}</div>
      }
    </div>
  `,styles:[`
    .file-drop-target {
      display: grid;
      min-height: 180px;
      place-items: center;
      border: 1px dashed var(--vp-c-text-2);
      border-radius: 8px;
    }
  `]}]}],null,null);(typeof ngDevMode>"u"||ngDevMode)&&b(i,{className:"Demo",filePath:"drag-overlay/basic/demo.component.ts",lineNumber:39});export{i as Demo};
