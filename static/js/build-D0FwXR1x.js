import{e as pt,q as w,k as W,u as ut,bH as $t,ag as mt,aE as O,V as N,W as E,Y as h,y as p,a7 as x,a9 as m,a3 as y,bG as D,a8 as J,X as ft,a4 as vt,aa as ht,p as gt,bI as bt,v as L}from"./vendor-CFeeyHPm.js";import{t as R,i as yt,s as wt,l as xt,R as _t,f as Mt}from"./RightPanel-5TTTNWv3.js";import{t as Ct,b as kt}from"./index-CZUA5vYs.js";import{G as It}from"./index-DBqZkntq.js";import{b as St}from"./vendor-element-BrMEest7.js";import zt from"./DraggableItem-CiDUutuy.js";import Ot from"./CodeTypeDialog-CJ2ZDNIU.js";import"./IconsDialog-D_HSa7V9.js";import"./TreeNodeDialog-vFP4oRNn.js";const Nt="/kmqcmp-demo/static/png/logo-BUXgMUMH.png",I=[];function Et(){I.length===0&&I.push({layout:"colFormItem",tagIcon:"input",label:"手机号",vModel:"mobile",formId:6,tag:"el-input",placeholder:"请输入手机号",defaultValue:"",span:24,style:{width:"100%"},clearable:!0,prepend:"",append:"","prefix-icon":"Cellphone","suffix-icon":"",maxlength:11,"show-word-limit":!0,readonly:!1,disabled:!1,required:!0,changeTag:!0,regList:[{pattern:"/^1(3|4|5|7|8|9)\\d{9}$/",message:"手机号格式错误"}]})}function Dt(){I.splice(0,I.length)}let F,A;function Rt(t){return`<el-dialog v-model="dialogVisible"  @open="onOpen" @close="onClose" title="Dialog Titile">
    ${t}
    <template #footer>
      <el-button @click="close">取消</el-button>
	  <el-button type="primary" @click="handelConfirm">确定</el-button>
    </template>
  </el-dialog>`}function Ft(t){return`<template>
    <div class="app-container">
      ${t}
    </div>
  </template>`}function At(t){return`<script setup>
    ${t}
  <\/script>`}function Vt(t){return`<style>
    ${t}
  </style>`}function jt(t,e,o){let i="";t.labelPosition!=="right"&&(i=`label-position="${t.labelPosition}"`);const a=t.disabled?`:disabled="${t.disabled}"`:"";let l=`<el-form ref="${t.formRef}" :model="${t.formModel}" :rules="${t.formRules}" size="${t.size}" ${a} label-width="${t.labelWidth}px" ${i}>
      ${e}
      ${Ut(t,o)}
    </el-form>`;return A&&(l=`<el-row :gutter="${t.gutter}">
        ${l}
      </el-row>`),l}function Ut(t,e){let o="";return t.formBtns&&e==="file"&&(o=`<el-form-item>
          <el-button type="primary" @click="submitForm">提交</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>`,A&&(o=`<el-col :span="24">
          ${o}
        </el-col>`)),o}function q(t,e){return A||t.span!==24?`<el-col :span="${t.span}">
      ${e}
    </el-col>`:e}const X={colFormItem(t){let e="";t.labelWidth&&t.labelWidth!==F.labelWidth&&(e=`label-width="${t.labelWidth}px"`);const o=!R[t.tag]&&t.required?"required":"",i=H[t.tag]?H[t.tag](t):null;let a=`<el-form-item ${e} label="${t.label}" prop="${t.vModel}" ${o}>
        ${i}
      </el-form-item>`;return a=q(t,a),a},rowFormItem(t){const e=t.type==="default"?"":`type="${t.type}"`,o=t.type==="default"?"":`justify="${t.justify}"`,i=t.type==="default"?"":`align="${t.align}"`,a=t.gutter?`gutter="${t.gutter}"`:"",l=t.children.map(r=>X[r.layout](r));let c=`<el-row ${e} ${o} ${i} ${a}>
      ${l.join(`
`)}
    </el-row>`;return c=q(t,c),c}},H={"el-button":t=>{const{disabled:e}=b(t),o=t.type?`type="${t.type}"`:"",i=t.icon?`icon="${t.icon}"`:"",a=t.size?`size="${t.size}"`:"";let l=Bt(t);return l&&(l=`
${l}
`),`<${t.tag} ${o} ${i} ${a} ${e}>${l}</${t.tag}>`},"el-input":t=>{const{disabled:e,vModel:o,clearable:i,placeholder:a,width:l}=b(t),c=t.maxlength?`:maxlength="${t.maxlength}"`:"",r=t["show-word-limit"]?"show-word-limit":"",d=t.readonly?"readonly":"",f=t["prefix-icon"]?`prefix-icon='${t["prefix-icon"]}'`:"",g=t["suffix-icon"]?`suffix-icon='${t["suffix-icon"]}'`:"",u=t["show-password"]?"show-password":"",C=t.type?`type="${t.type}"`:"",S=t.autosize&&t.autosize.minRows?`:autosize="{minRows: ${t.autosize.minRows}, maxRows: ${t.autosize.maxRows}}"`:"";let _=Jt(t);return _&&(_=`
${_}
`),`<${t.tag} ${o} ${C} ${a} ${c} ${r} ${d} ${e} ${i} ${f} ${g} ${u} ${S} ${l}>${_}</${t.tag}>`},"el-input-number":t=>{const{disabled:e,vModel:o,placeholder:i}=b(t),a=t["controls-position"]?`controls-position=${t["controls-position"]}`:"",l=t.min?`:min='${t.min}'`:"",c=t.max?`:max='${t.max}'`:"",r=t.step?`:step='${t.step}'`:"",d=t["step-strictly"]?"step-strictly":"",f=t.precision?`:precision='${t.precision}'`:"";return`<${t.tag} ${o} ${i} ${r} ${d} ${f} ${a} ${l} ${c} ${e}></${t.tag}>`},"el-select":t=>{const{disabled:e,vModel:o,clearable:i,placeholder:a,width:l}=b(t),c=t.filterable?"filterable":"",r=t.multiple?"multiple":"";let d=Pt(t);return d&&(d=`
${d}
`),`<${t.tag} ${o} ${a} ${e} ${r} ${c} ${i} ${l}>${d}</${t.tag}>`},"el-radio-group":t=>{const{disabled:e,vModel:o}=b(t),i=`size="${t.size}"`;let a=Gt(t);return a&&(a=`
${a}
`),`<${t.tag} ${o} ${i} ${e}>${a}</${t.tag}>`},"el-checkbox-group":t=>{const{disabled:e,vModel:o}=b(t),i=`size="${t.size}"`,a=t.min?`:min="${t.min}"`:"",l=t.max?`:max="${t.max}"`:"";let c=Tt(t);return c&&(c=`
${c}
`),`<${t.tag} ${o} ${a} ${l} ${i} ${e}>${c}</${t.tag}>`},"el-switch":t=>{const{disabled:e,vModel:o}=b(t),i=t["active-text"]?`active-text="${t["active-text"]}"`:"",a=t["inactive-text"]?`inactive-text="${t["inactive-text"]}"`:"",l=t["active-color"]?`active-color="${t["active-color"]}"`:"",c=t["inactive-color"]?`inactive-color="${t["inactive-color"]}"`:"",r=t["active-value"]!==!0?`:active-value='${JSON.stringify(t["active-value"])}'`:"",d=t["inactive-value"]!==!1?`:inactive-value='${JSON.stringify(t["inactive-value"])}'`:"";return`<${t.tag} ${o} ${i} ${a} ${l} ${c} ${r} ${d} ${e}></${t.tag}>`},"el-cascader":t=>{const{disabled:e,vModel:o,clearable:i,placeholder:a,width:l}=b(t),c=t.options?`:options="${t.vModel}Options"`:"",r=t.props?`:props="${t.vModel}Props"`:"",d=t["show-all-levels"]?"":':show-all-levels="false"',f=t.filterable?"filterable":"",g=t.separator==="/"?"":`separator="${t.separator}"`;return`<${t.tag} ${o} ${c} ${r} ${l} ${d} ${a} ${g} ${f} ${i} ${e}></${t.tag}>`},"el-slider":t=>{const{disabled:e,vModel:o}=b(t),i=t.min?`:min='${t.min}'`:"",a=t.max?`:max='${t.max}'`:"",l=t.step?`:step='${t.step}'`:"",c=t.range?"range":"",r=t["show-stops"]?`:show-stops="${t["show-stops"]}"`:"";return`<${t.tag} ${i} ${a} ${l} ${o} ${c} ${r} ${e}></${t.tag}>`},"el-time-picker":t=>{const{disabled:e,vModel:o,clearable:i,placeholder:a,width:l}=b(t),c=t["start-placeholder"]?`start-placeholder="${t["start-placeholder"]}"`:"",r=t["end-placeholder"]?`end-placeholder="${t["end-placeholder"]}"`:"",d=t["range-separator"]?`range-separator="${t["range-separator"]}"`:"",f=t["is-range"]?"is-range":"",g=t.format?`format="${t.format}"`:"",u=t["value-format"]?`value-format="${t["value-format"]}"`:"",C=t["picker-options"]?`:picker-options='${JSON.stringify(t["picker-options"])}'`:"";return`<${t.tag} ${o} ${f} ${g} ${u} ${C} ${l} ${a} ${c} ${r} ${d} ${i} ${e}></${t.tag}>`},"el-date-picker":t=>{const{disabled:e,vModel:o,clearable:i,placeholder:a,width:l}=b(t),c=t["start-placeholder"]?`start-placeholder="${t["start-placeholder"]}"`:"",r=t["end-placeholder"]?`end-placeholder="${t["end-placeholder"]}"`:"",d=t["range-separator"]?`range-separator="${t["range-separator"]}"`:"",f=t.format?`format="${t.format}"`:"",g=t["value-format"]?`value-format="${t["value-format"]}"`:"",u=t.type==="date"?"":`type="${t.type}"`,C=t.readonly?"readonly":"";return`<${t.tag} ${u} ${o} ${f} ${g} ${l} ${a} ${c} ${r} ${d} ${i} ${C} ${e}></${t.tag}>`},"el-rate":t=>{const{disabled:e,vModel:o}=b(t);t.max&&`${t.max}`;const i=t["allow-half"]?"allow-half":"",a=t["show-text"]?"show-text":"",l=t["show-score"]?"show-score":"";return`<${t.tag} ${o} ${i} ${a} ${l} ${e}></${t.tag}>`},"el-color-picker":t=>{const{disabled:e,vModel:o}=b(t),i=`size="${t.size}"`,a=t["show-alpha"]?"show-alpha":"",l=t["color-format"]?`color-format="${t["color-format"]}"`:"";return`<${t.tag} ${o} ${i} ${a} ${l} ${e}></${t.tag}>`},"el-upload":t=>{const e=t.disabled?":disabled='true'":"",o=t.action?`:action="${t.vModel}Action"`:"",i=t.multiple?"multiple":"",a=t["list-type"]!=="text"?`list-type="${t["list-type"]}"`:"",l=t.accept?`accept="${t.accept}"`:"",c=t.name!=="file"?`name="${t.name}"`:"",r=t["auto-upload"]===!1?':auto-upload="false"':"",d=`:before-upload="${t.vModel}BeforeUpload"`,f=`:file-list="${t.vModel}fileList"`,g=`ref="${t.vModel}"`;let u=Kt(t);return u&&(u=`
${u}
`),`<${t.tag} ${g} ${f} ${o} ${r} ${i} ${d} ${a} ${l} ${c} ${e}>${u}</${t.tag}>`}};function b(t){return{vModel:`v-model="${F.formModel}.${t.vModel}"`,clearable:t.clearable?"clearable":"",placeholder:t.placeholder?`placeholder="${t.placeholder}"`:"",width:t.style&&t.style.width?`:style="{width: '100%'}"`:"",disabled:t.disabled?":disabled='true'":""}}function Bt(t){const e=[];return t.default&&e.push(t.default),e.join(`
`)}function Jt(t){const e=[];return t.prepend&&e.push(`<template slot="prepend">${t.prepend}</template>`),t.append&&e.push(`<template slot="append">${t.append}</template>`),e.join(`
`)}function Pt(t){const e=[];return t.options&&t.options.length&&e.push(`<el-option v-for="(item, index) in ${t.vModel}Options" :key="index" :label="item.label" :value="item.value" :disabled="item.disabled"></el-option>`),e.join(`
`)}function Gt(t){const e=[];if(t.options&&t.options.length){const o=t.optionType==="button"?"el-radio-button":"el-radio",i=t.border?"border":"";e.push(`<${o} v-for="(item, index) in ${t.vModel}Options" :key="index" :value="item.value" :disabled="item.disabled" ${i}>{{item.label}}</${o}>`)}return e.join(`
`)}function Tt(t){const e=[];if(t.options&&t.options.length){const o=t.optionType==="button"?"el-checkbox-button":"el-checkbox",i=t.border?"border":"";e.push(`<${o} v-for="(item, index) in ${t.vModel}Options" :key="index" :label="item.value" :value="item.label" :disabled="item.disabled" ${i} />`)}return e.join(`
`)}function Kt(t){const e=[];return t["list-type"]==="picture-card"?e.push('<i class="el-icon-plus"></i>'):e.push(`<el-button size="small" type="primary" icon="el-icon-upload">${t.buttonText}</el-button>`),t.showTip&&e.push(`<div slot="tip" class="el-upload__tip">只能上传不超过 ${t.fileSize}${t.sizeUnit} 的${t.accept}文件</div>`),e.join(`
`)}function Wt(t,e){const o=[];F=t,A=t.fields.some(l=>l.span!==24),t.fields.forEach(l=>{o.push(X[l.layout](l))});const i=o.join(`
`);let a=jt(t,i,e);return e==="dialog"&&(a=Rt(a)),F=null,a}const Lt={KB:"1024",MB:"1024 / 1024",GB:"1024 / 1024 / 1024"};function qt(t,e){t=JSON.parse(JSON.stringify(t));const o=[],i=[],a=[],l=[],c=[],r=[];return t.fields.forEach(f=>{Y(f,o,i,a,c,l,r)}),oe(t,e,o.join(`
`),i.join(`
`),a.join(`
`),r.join(`
`),l.join(`
`),c.join(`
`))}function Y(t,e,o,i,a,l,c){if(Ht(t,e),Xt(t,o),t.options&&t.options.length&&(Yt(t,i),t.dataType==="dynamic")){const r=`${t.vModel}Options`,d=Ct(r);Qt(`get${d}`,r,a)}t.props&&t.props.props&&Zt(t,l),t.action&&t.tag==="el-upload"&&(c.push(`
      // 上传请求路径
      const ${t.vModel}Action = ref('${t.action}')
      // 上传文件列表
      const ${t.vModel}fileList =  ref([])`),a.push(te(t)),t["auto-upload"]||a.push(ee(t))),t.children&&t.children.forEach(r=>{Y(r,e,o,i,a,l,c)})}function Ht(t,e){if(t.vModel===void 0)return;let o;typeof t.defaultValue=="string"&&!t.multiple?o=`'${t.defaultValue}'`:o=`${JSON.stringify(t.defaultValue)}`,e.push(`${t.vModel}: ${o},`)}function Xt(t,e){if(t.vModel===void 0)return;const o=[];if(R[t.tag]){if(t.required){const i=Array.isArray(t.defaultValue)?"type: 'array',":"";let a=Array.isArray(t.defaultValue)?`请至少选择一个${t.vModel}`:t.placeholder;a===void 0&&(a=`${t.label}不能为空`),o.push(`{ required: true, ${i} message: '${a}', trigger: '${R[t.tag]}' }`)}t.regList&&Array.isArray(t.regList)&&t.regList.forEach(i=>{i.pattern&&o.push(`{ pattern: new RegExp(${i.pattern}), message: '${i.message}', trigger: '${R[t.tag]}' }`)}),e.push(`${t.vModel}: [${o.join(",")}],`)}}function Yt(t,e){if(t.vModel===void 0)return;t.dataType==="dynamic"&&(t.options=[]);const o=`const ${t.vModel}Options = ref(${JSON.stringify(t.options)})`;e.push(o)}function Qt(t,e,o){const i=`function ${t}() {
    // TODO 发起请求获取数据
    ${e}.value
  }`;o.push(i)}function Zt(t,e){t.dataType==="dynamic"&&(t.valueKey!=="value"&&(t.props.props.value=t.valueKey),t.labelKey!=="label"&&(t.props.props.label=t.labelKey),t.childrenKey!=="children"&&(t.props.props.children=t.childrenKey));const o=`
  // props设置
  const ${t.vModel}Props = ref(${JSON.stringify(t.props.props)})`;e.push(o)}function te(t){const e=Lt[t.sizeUnit];let o="",i="";const a=[];t.fileSize&&(o=`let isRightSize = file.size / ${e} < ${t.fileSize}
    if(!isRightSize){
      proxy.$modal.msgError('文件大小超过 ${t.fileSize}${t.sizeUnit}')
    }`,a.push("isRightSize")),t.accept&&(i=`let isAccept = new RegExp('${t.accept}').test(file.type)
    if(!isAccept){
      proxy.$modal.msgError('应该选择${t.accept}类型的文件')
    }`,a.push("isAccept"));const l=`
  /**
   * @name: 上传之前的文件判断
   * @description: 上传之前的文件判断，判断文件大小文件类型等
   * @param {*} file
   * @return {*}
   */  
  function ${t.vModel}BeforeUpload(file) {
    ${o}
    ${i}
    return ${a.join("&&")}
  }`;return a.length?l:""}function ee(t){return`function submitUpload() {
    this.$refs['${t.vModel}'].submit()
  }`}function oe(t,e,o,i,a,l,c,r){let d=`
    const { proxy } = getCurrentInstance()
    const ${t.formRef} = ref()
    const data = reactive({
      ${t.formModel}: {
        ${o}
      },
      ${t.formRules}: {
        ${i}
      }
    })

    const {${t.formModel}, ${t.formRules}} = toRefs(data)

    ${a}

    ${l}

    ${c}

    ${r}
  `;return e==="dialog"?d+=`
      // 弹窗设置
      const dialogVisible = defineModel()
      // 弹窗确认回调
      const emit = defineEmits(['confirm'])
      /**
       * @name: 弹窗打开后执行
       * @description: 弹窗打开后执行方法
       * @return {*}
       */
      function onOpen(){

      }
      /**
       * @name: 弹窗关闭时执行
       * @description: 弹窗关闭方法，重置表单
       * @return {*}
       */
      function onClose(){
        ${t.formRef}.value.resetFields()
      }
      /**
       * @name: 弹窗取消
       * @description: 弹窗取消方法
       * @return {*}
       */
      function close(){
        dialogVisible.value = false
      }
      /**
       * @name: 弹窗表单提交
       * @description: 弹窗表单提交方法
       * @return {*}
       */
      function handelConfirm(){
        ${t.formRef}.value.validate((valid) => {
          if (!valid) return
          // TODO 提交表单

          close()
          // 回调父级组件
          emit('confirm')
        })
      }
    `:d+=`
    /**
     * @name: 表单提交
     * @description: 表单提交方法
     * @return {*}
     */
    function submitForm() {
      ${t.formRef}.value.validate((valid) => {
        if (!valid) return
        // TODO 提交表单
      })
    }
    /**
     * @name: 表单重置
     * @description: 表单重置方法
     * @return {*}
     */
    function resetForm() {
      ${t.formRef}.value.resetFields()
    }
    `,d}const ie={"el-rate":".el-rate{display: inline-block; vertical-align: text-top;}","el-upload":".el-upload__tip{line-height: 1.2;}"};function Q(t,e){const o=ie[e.tag];o&&t.indexOf(o)===-1&&t.push(o),e.children&&e.children.forEach(i=>Q(t,i))}function ae(t){const e=[];return t.fields.forEach(o=>Q(e,o)),e.join(`
`)}const ne={class:"container"},se={class:"left-board"},le={class:"logo-wrapper"},re={class:"logo"},ce=["src"],de={class:"components-list"},pe={class:"components-title"},ue=["onClick"],$e={class:"components-body"},me={class:"components-title"},fe=["onClick"],ve={class:"components-body"},he={class:"components-title"},ge=["onClick"],be={class:"components-body"},ye={class:"center-board"},we={class:"action-bar"},xe={class:"empty-info"},Ee={__name:"index",setup(t){Et();const e=w(I),{proxy:o}=pt(),i=w(!1),a=w(!1),l=w(""),c=w(100),r=w(I[0]),d=w(I[0].formId),f=w(null),g=w({}),u=w(Mt);let C,S;function _(s){r.value=s,d.value=s.formId}function Z(){i.value=!0,a.value=!1,l.value="copy"}function tt(){i.value=!0,a.value=!0,l.value="download"}function et(){o.$modal.confirm("确定要清空所有组件吗？","提示",{type:"warning"}).then(()=>{c.value=100,e.value=[],Dt()})}function V(s,n){s.from!==s.to&&(r.value=S,d.value=c.value)}function j(s){const n=z(s);e.value.push(n),_(n)}function z(s){const n=JSON.parse(JSON.stringify(s));return n.formId=++c.value,n.span=u.value.span,n.renderKey=+new Date,n.layout||(n.layout="colFormItem"),n.layout==="colFormItem"?(n.vModel=`field${c.value}`,n.placeholder!==void 0&&(n.placeholder+=n.label),S=n):n.layout==="rowFormItem"&&(delete n.label,n.componentName=`row${c.value}`,n.gutter=u.value.gutter,S=n),S}function ot(s,n){let $=JSON.parse(JSON.stringify(s));$=P($),n.push($),_($)}function P(s){return s.formId=++c.value,s.renderKey=+new Date,s.layout==="colFormItem"?s.vModel=`field${c.value}`:s.layout==="rowFormItem"&&(s.componentName=`row${c.value}`),Array.isArray(s.children)&&(s.children=s.children.map(n=>P(n))),s}function it(s,n){n.splice(s,1),L(()=>{const $=e.value.length;$&&_(e.value[$-1])})}function at(s){s=z(s),s.vModel=r.value.vModel,s.formId=d.value,s.span=r.value.span,delete r.value.tag,delete r.value.tagIcon,delete r.value.document,Object.keys(s).forEach(n=>{r.value[n]!==void 0&&typeof r.value[n]==typeof s[n]&&(s[n]=r.value[n])}),r.value=s,G(s,e.value)}function G(s,n){const $=n.findIndex(M=>M.formId===d.value);$>-1?n.splice($,1,s):n.forEach(M=>{Array.isArray(M.children)&&G(s,M.children)})}function nt(s){f.value=s,L(()=>{switch(l.value){case"copy":lt();break;case"download":st(s);break}})}function st(s){const n=T(),$=new Blob([n],{type:"text/plain;charset=utf-8"});It.saveAs($,s.fileName)}function lt(s){document.getElementById("copyNode").click()}function rt(){g.value={fields:JSON.parse(JSON.stringify(e.value)),...u.value}}function T(){const{type:s}=f.value;rt();const n=At(qt(g.value,s)),$=Ft(Wt(g.value,s)),M=Vt(ae(g.value));return bt.html($+n+M,kt.html)}W(()=>r.value.label,(s,n)=>{r.value.placeholder===void 0||!r.value.tag||C!==d.value||(r.value.placeholder=r.value.placeholder.replace(n,"")+s)}),W(d,s=>{C=s},{immediate:!0});let U=null;return ut(()=>{U=new $t("#copyNode",{text:s=>{const n=T();return St({title:"成功",message:"代码已复制到剪切板，可粘贴。",type:"success"}),n}}),U.on("error",s=>{o.$modal.msgError("代码复制失败")})}),mt(()=>{U.destroy()}),(s,n)=>{const $=O("svg-icon"),M=O("el-scrollbar"),B=O("el-button"),ct=O("el-form"),dt=O("el-row");return N(),E("div",ne,[h("div",se,[h("div",le,[h("div",re,[h("img",{src:p(Nt),alt:"logo"},null,8,ce),n[1]||(n[1]=x(" Form Generator ",-1))])]),m(M,{class:"left-scrollbar"},{default:y(()=>[h("div",de,[h("div",pe,[m($,{"icon-class":"component"}),n[2]||(n[2]=x("输入型组件 ",-1))]),m(p(D),{class:"components-draggable",list:p(yt),group:{name:"componentsGroup",pull:"clone",put:!1},clone:z,draggable:".components-item",sort:!1,onEnd:V,"item-key":"label"},{item:y(({element:v,index:k})=>[(N(),E("div",{key:k,class:"components-item",onClick:K=>j(v)},[h("div",$e,[m($,{"icon-class":v.tagIcon},null,8,["icon-class"]),x(" "+J(v.label),1)])],8,ue))]),_:1},8,["list"]),h("div",me,[m($,{"icon-class":"component"}),n[3]||(n[3]=x("选择型组件 ",-1))]),m(p(D),{class:"components-draggable",list:p(wt),group:{name:"componentsGroup",pull:"clone",put:!1},clone:z,draggable:".components-item",sort:!1,onEnd:V,"item-key":"label"},{item:y(({element:v,index:k})=>[(N(),E("div",{key:k,class:"components-item",onClick:K=>j(v)},[h("div",ve,[m($,{"icon-class":v.tagIcon},null,8,["icon-class"]),x(" "+J(v.label),1)])],8,fe))]),_:1},8,["list"]),h("div",he,[m($,{"icon-class":"component"}),n[4]||(n[4]=x(" 布局型组件 ",-1))]),m(p(D),{class:"components-draggable",list:p(xt),group:{name:"componentsGroup",pull:"clone",put:!1},clone:z,draggable:".components-item",sort:!1,onEnd:V,"item-key":"label"},{item:y(({element:v,index:k})=>[(N(),E("div",{key:k,class:"components-item",onClick:K=>j(v)},[h("div",be,[m($,{"icon-class":v.tagIcon},null,8,["icon-class"]),x(" "+J(v.label),1)])],8,ge))]),_:1},8,["list"])])]),_:1})]),h("div",ye,[h("div",we,[m(B,{icon:"Download",type:"primary",text:"",onClick:tt},{default:y(()=>[...n[5]||(n[5]=[x(" 导出vue文件 ",-1)])]),_:1}),m(B,{class:"copy-btn-main",icon:"DocumentCopy",type:"primary",text:"",onClick:Z},{default:y(()=>[...n[6]||(n[6]=[x(" 复制代码 ",-1)])]),_:1}),m(B,{class:"delete-btn",icon:"Delete",text:"",onClick:et,type:"danger"},{default:y(()=>[...n[7]||(n[7]=[x(" 清空 ",-1)])]),_:1})]),m(M,{class:"center-scrollbar"},{default:y(()=>[m(dt,{class:"center-board-row",gutter:p(u).gutter},{default:y(()=>[m(ct,{size:p(u).size,"label-position":p(u).labelPosition,disabled:p(u).disabled,"label-width":p(u).labelWidth+"px"},{default:y(()=>[m(p(D),{class:"drawing-board",list:p(e),animation:340,group:"componentsGroup","item-key":"label"},{item:y(({element:v,index:k})=>[(N(),ft(p(zt),{key:v.renderKey,"drawing-list":p(e),element:v,index:k,"active-id":p(d),"form-conf":p(u),onActiveItem:_,onCopyItem:ot,onDeleteItem:it},null,8,["drawing-list","element","index","active-id","form-conf"]))]),_:1},8,["list"]),vt(h("div",xe," 从左侧拖入或点选组件进行表单设计 ",512),[[ht,!p(e).length]])]),_:1},8,["size","label-position","disabled","label-width"])]),_:1},8,["gutter"])]),_:1})]),m(p(_t),{"active-data":p(r),"form-conf":p(u),"show-field":!!p(e).length,onTagChange:at},null,8,["active-data","form-conf","show-field"]),m(p(Ot),{modelValue:p(i),"onUpdate:modelValue":n[0]||(n[0]=v=>gt(i)?i.value=v:null),title:"选择生成类型",showFileName:p(a),onConfirm:nt},null,8,["modelValue","showFileName"]),n[8]||(n[8]=h("input",{id:"copyNode",type:"hidden"},null,-1))])}}};export{Ee as default};
