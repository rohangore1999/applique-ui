import{o as g,B as t,j as e,cY as f,c3 as j}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],S=g("Mail",z);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],w=g("Plus",y),L={title:"Primitives/Button",component:t,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","destructive","outline","secondary","ghost","link"]},size:{control:"select",options:["default","xs","sm","lg","icon","icon-xs","icon-sm","icon-lg"]},disabled:{control:"boolean"}},args:{children:"Button",variant:"default",size:"default"}},n={},s={render:()=>e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx(t,{variant:"default",children:"Default"}),e.jsx(t,{variant:"secondary",children:"Secondary"}),e.jsx(t,{variant:"outline",children:"Outline"}),e.jsx(t,{variant:"ghost",children:"Ghost"}),e.jsx(t,{variant:"destructive",children:"Destructive"}),e.jsx(t,{variant:"link",children:"Link"})]})},a={render:()=>e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx(t,{size:"xs",children:"Extra Small"}),e.jsx(t,{size:"sm",children:"Small"}),e.jsx(t,{size:"default",children:"Default"}),e.jsx(t,{size:"lg",children:"Large"}),e.jsx(t,{size:"icon","aria-label":"Add item",children:e.jsx(w,{})})]})},r={render:()=>e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs(t,{children:[e.jsx(S,{}),"Login with Email"]}),e.jsxs(t,{variant:"outline",children:["Continue",e.jsx(f,{})]}),e.jsxs(t,{disabled:!0,children:[e.jsx(j,{}),"Processing"]})]})},N=["Default","Variants","Sizes","WithIcon"];var i,o,c;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(c=(o=n.parameters)==null?void 0:o.docs)==null?void 0:c.source}}};var l,d,u;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
}`,...(u=(d=s.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var m,x,p;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add item">
        <PlusIcon />
      </Button>
    </div>
}`,...(p=(x=a.parameters)==null?void 0:x.docs)==null?void 0:p.source}}};var h,v,B;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">
      <Button>
        <MailIcon />
        Login with Email
      </Button>
      <Button variant="outline">
        Continue
        <ArrowRightIcon />
      </Button>
      <Button disabled>
        <Spinner />
        Processing
      </Button>
    </div>
}`,...(B=(v=r.parameters)==null?void 0:v.docs)==null?void 0:B.source}}};export{n as Default,a as Sizes,s as Variants,r as WithIcon,N as __namedExportsOrder,L as default};
