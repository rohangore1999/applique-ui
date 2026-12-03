import{bE as l,j as e,bF as a,P as r}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const f={title:"Primitives/RadioGroup",component:l,tags:["autodocs"]},t={args:{defaultValue:"comfortable"},render:p=>e.jsxs(l,{...p,children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(a,{value:"default",id:"r-default"}),e.jsx(r,{htmlFor:"r-default",children:"Default"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(a,{value:"comfortable",id:"r-comfortable"}),e.jsx(r,{htmlFor:"r-comfortable",children:"Comfortable"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(a,{value:"compact",id:"r-compact"}),e.jsx(r,{htmlFor:"r-compact",children:"Compact"})]})]})},o={render:()=>e.jsxs(l,{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(a,{"aria-invalid":!0,value:"opt-1",id:"r-inv-1"}),e.jsx(r,{htmlFor:"r-inv-1",children:"Option 1"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(a,{"aria-invalid":!0,value:"opt-2",id:"r-inv-2"}),e.jsx(r,{htmlFor:"r-inv-2",children:"Option 2"})]})]})},x=["Default","Invalid"];var i,s,n;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    defaultValue: "comfortable"
  },
  render: args => <RadioGroup {...args}>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="default" id="r-default" />
        <Label htmlFor="r-default">Default</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="comfortable" id="r-comfortable" />
        <Label htmlFor="r-comfortable">Comfortable</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="compact" id="r-compact" />
        <Label htmlFor="r-compact">Compact</Label>
      </div>
    </RadioGroup>
}`,...(n=(s=t.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};var d,c,m;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <RadioGroup>
      <div className="flex items-center gap-2">
        <RadioGroupItem aria-invalid value="opt-1" id="r-inv-1" />
        <Label htmlFor="r-inv-1">Option 1</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem aria-invalid value="opt-2" id="r-inv-2" />
        <Label htmlFor="r-inv-2">Option 2</Label>
      </div>
    </RadioGroup>
}`,...(m=(c=o.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};export{t as Default,o as Invalid,x as __namedExportsOrder,f as default};
