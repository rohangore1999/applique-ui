import{Q as a,j as e,B as I,P as f}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const D={title:"Primitives/Input",component:a,tags:["autodocs"],args:{type:"email",placeholder:"name@example.com"}},r={render:y=>e.jsx("div",{className:"max-w-sm",children:e.jsx(a,{...y})})},s={render:()=>e.jsxs("div",{className:"grid max-w-sm items-center gap-2",children:[e.jsx(f,{htmlFor:"email-input",children:"Email"}),e.jsx(a,{id:"email-input",type:"email",placeholder:"name@example.com"})]})},t={render:()=>e.jsx("div",{className:"max-w-sm",children:e.jsx(a,{disabled:!0,type:"email",placeholder:"Disabled input"})})},m={render:()=>e.jsx("div",{className:"max-w-sm",children:e.jsx(a,{"aria-invalid":!0,defaultValue:"invalid-email",placeholder:"name@example.com"})})},i={render:()=>e.jsxs("div",{className:"flex max-w-sm items-center gap-2",children:[e.jsx(a,{type:"email",placeholder:"Email"}),e.jsx(I,{type:"button",children:"Subscribe"})]})},E=["Default","WithLabel","Disabled","Invalid","WithButton"];var l,n,d;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: args => <div className="max-w-sm">
      <Input {...args} />
    </div>
}`,...(d=(n=r.parameters)==null?void 0:n.docs)==null?void 0:d.source}}};var c,o,p;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => <div className="grid max-w-sm items-center gap-2">
      <Label htmlFor="email-input">Email</Label>
      <Input id="email-input" type="email" placeholder="name@example.com" />
    </div>
}`,...(p=(o=s.parameters)==null?void 0:o.docs)==null?void 0:p.source}}};var u,x,h;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <div className="max-w-sm">
      <Input disabled type="email" placeholder="Disabled input" />
    </div>
}`,...(h=(x=t.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var v,b,g;m.parameters={...m.parameters,docs:{...(v=m.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div className="max-w-sm">
      <Input aria-invalid defaultValue="invalid-email" placeholder="name@example.com" />
    </div>
}`,...(g=(b=m.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var j,w,N;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <div className="flex max-w-sm items-center gap-2">
      <Input type="email" placeholder="Email" />
      <Button type="button">Subscribe</Button>
    </div>
}`,...(N=(w=i.parameters)==null?void 0:w.docs)==null?void 0:N.source}}};export{r as Default,t as Disabled,m as Invalid,i as WithButton,s as WithLabel,E as __namedExportsOrder,D as default};
