import{X as s,j as e,P as l}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const p={title:"Primitives/Checkbox",component:s,tags:["autodocs"]},r={render:m=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(s,{id:"terms-checkbox",defaultChecked:!0,...m}),e.jsx(l,{htmlFor:"terms-checkbox",children:"Accept terms and conditions"})]})},a={render:()=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(s,{id:"invalid-checkbox","aria-invalid":!0}),e.jsx(l,{htmlFor:"invalid-checkbox",children:"Required agreement"})]})},b=["Default","Invalid"];var c,t,i;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: args => <div className="flex items-center gap-2">
      <Checkbox id="terms-checkbox" defaultChecked {...args} />
      <Label htmlFor="terms-checkbox">Accept terms and conditions</Label>
    </div>
}`,...(i=(t=r.parameters)==null?void 0:t.docs)==null?void 0:i.source}}};var n,o,d;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2">
      <Checkbox id="invalid-checkbox" aria-invalid />
      <Label htmlFor="invalid-checkbox">Required agreement</Label>
    </div>
}`,...(d=(o=a.parameters)==null?void 0:o.docs)==null?void 0:d.source}}};export{r as Default,a as Invalid,b as __namedExportsOrder,p as default};
