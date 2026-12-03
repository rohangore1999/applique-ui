import{o as m,cF as a,j as e}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],h=m("BadgeCheck",p),x={title:"Primitives/Badge",component:a,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","secondary","destructive","outline"]}},args:{children:"Badge",variant:"default"}},r={},t={render:()=>e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx(a,{variant:"default",children:"Default"}),e.jsx(a,{variant:"secondary",children:"Secondary"}),e.jsx(a,{variant:"outline",children:"Outline"}),e.jsx(a,{variant:"destructive",children:"Destructive"}),e.jsx(a,{variant:"destructive",asChild:!0,children:e.jsx("a",{href:"#destructive-badge",children:"Destructive Link"})})]})},s={render:()=>e.jsxs(a,{variant:"secondary",children:[e.jsx(h,{}),"Verified"]})},j=["Default","Variants","WithIcon"];var n,d,c;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var i,o,u;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="destructive" asChild>
        <a href="#destructive-badge">Destructive Link</a>
      </Badge>
    </div>
}`,...(u=(o=t.parameters)==null?void 0:o.docs)==null?void 0:u.source}}};var l,v,g;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <Badge variant="secondary">
      <BadgeCheckIcon />
      Verified
    </Badge>
}`,...(g=(v=s.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};export{r as Default,t as Variants,s as WithIcon,j as __namedExportsOrder,x as default};
