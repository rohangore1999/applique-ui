import{cg as s,j as e,P as m}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const g={title:"Primitives/Textarea",component:s,tags:["autodocs"],args:{placeholder:"Write a release note..."}},a={render:c=>e.jsxs("div",{className:"grid max-w-sm gap-2",children:[e.jsx(m,{htmlFor:"notes-textarea",children:"Notes"}),e.jsx(s,{id:"notes-textarea",...c})]})},r={render:()=>e.jsxs("div",{className:"grid max-w-sm gap-2",children:[e.jsx(m,{htmlFor:"invalid-textarea",children:"Notes"}),e.jsx(s,{id:"invalid-textarea","aria-invalid":!0,placeholder:"Required field"})]})},v=["Default","Invalid"];var t,i,d;a.parameters={...a.parameters,docs:{...(t=a.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: args => <div className="grid max-w-sm gap-2">
      <Label htmlFor="notes-textarea">Notes</Label>
      <Textarea id="notes-textarea" {...args} />
    </div>
}`,...(d=(i=a.parameters)==null?void 0:i.docs)==null?void 0:d.source}}};var o,n,l;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => <div className="grid max-w-sm gap-2">
      <Label htmlFor="invalid-textarea">Notes</Label>
      <Textarea id="invalid-textarea" aria-invalid placeholder="Required field" />
    </div>
}`,...(l=(n=r.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};export{a as Default,r as Invalid,v as __namedExportsOrder,g as default};
