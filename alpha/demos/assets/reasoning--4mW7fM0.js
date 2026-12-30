import{v as f}from"./runtime-dom.esm-bundler-BUNvske1.js";import{x as g}from"./index6-DVG3uH7L.js";import{t as d}from"./tiny-robot-svgs-Mrtc-1rs.js";import{L as h,a1 as x,aD as k,u as _,v as a,br as y,G as C,H as w,ba as r,aL as i}from"./index-DywcAgZG.js";import"./index-1miy6hto.js";import"./index-DpEgt2Wf.js";import"./vue.runtime.esm-bundler-ChaoUNFg.js";import"./loading-shadow-8SXEpfuH.js";import"./useStableId-CKTEaV6p.js";import"./_plugin-vue_export-helper-lGy7RumW.js";import"./utils-CgieNMlG.js";import"./index5-BbymacpZ.js";const b={style:{display:"flex","flex-direction":"column",gap:"16px"}},S={style:{display:"flex",gap:"8px","align-items":"center"}},l="二进制中1+1的结果是10。",u=`首先，用户的问题是：“二进制中1+1的结果是多少，请给出简要回答”。这是一个关于二进制加法的问题。

在二进制系统中，只有两个数字：0和1。当我们将1和1相加时，根据二进制加法规则，1 + 1等于10。这是因为在二进制中，1 + 1产生一个进位，所以结果为0，并进位1，因此写作10。

所以，二进制中1+1的结果是10。

用户要求简要回答，所以我应该直接给出答案，不需要过多解释。

最终回答：二进制中1+1的结果是10。`,R=h({__name:"reasoning",setup(T){const c=x(d,{style:{fontSize:"32px"}}),o=i(l),s=i(u),t=i({thinking:!1,open:!0}),p=async()=>{if(!t.value.thinking){t.value.thinking=!0,s.value="",o.value="";for(const n of u)await new Promise(e=>setTimeout(e,10)),s.value+=n;t.value.thinking=!1;for(const n of l)await new Promise(e=>setTimeout(e,10)),o.value+=n}},m=n=>{t.value[n.key]=n.value};return(n,e)=>(k(),_("div",b,[a("div",S,[a("label",null,[y(a("input",{type:"checkbox","onUpdate:modelValue":e[0]||(e[0]=v=>t.value.open=v)},null,512),[[f,t.value.open]]),e[1]||(e[1]=C(" 展开推理过程 ",-1))]),a("button",{onClick:p},"重放推理")]),w(r(g),{content:o.value,reasoning_content:s.value,avatar:r(c),state:t.value,onStateChange:m},null,8,["content","reasoning_content","avatar","state"])]))}});export{R as default};
