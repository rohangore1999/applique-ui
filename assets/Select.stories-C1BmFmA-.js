import{bL as n,j as e,bM as c,bN as s,bO as i,bP as I,bQ as g,bR as l,bS as b}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const f={title:"Primitives/Select",component:n,tags:["autodocs"]},a={render:v=>e.jsxs(n,{...v,children:[e.jsx(c,{className:"w-56",children:e.jsx(s,{placeholder:"Select a fruit"})}),e.jsx(i,{children:e.jsxs(I,{children:[e.jsx(g,{children:"Fruits"}),e.jsx(l,{value:"apple",children:"Apple"}),e.jsx(l,{value:"banana",children:"Banana"}),e.jsx(l,{value:"blueberry",children:"Blueberry"}),e.jsx(b,{}),e.jsx(l,{value:"grapes",children:"Grapes"}),e.jsx(l,{value:"pineapple",children:"Pineapple"})]})})]})},t={render:()=>e.jsxs(n,{defaultValue:"ist",children:[e.jsx(c,{size:"sm",className:"w-56",children:e.jsx(s,{placeholder:"Select timezone"})}),e.jsxs(i,{children:[e.jsx(l,{value:"utc",children:"UTC (Coordinated Universal Time)"}),e.jsx(l,{value:"ist",children:"IST (India Standard Time)"}),e.jsx(l,{value:"pst",children:"PST (Pacific Standard Time)"})]})]})},r={render:()=>e.jsxs(n,{children:[e.jsx(c,{"aria-invalid":!0,className:"w-56",children:e.jsx(s,{placeholder:"Required selection"})}),e.jsxs(i,{children:[e.jsx(l,{value:"apple",children:"Apple"}),e.jsx(l,{value:"banana",children:"Banana"})]})]})},P=["Default","SmallTrigger","Invalid"];var S,d,o;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => <Select {...args}>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectSeparator />
          <SelectItem value="grapes">Grapes</SelectItem>
          <SelectItem value="pineapple">Pineapple</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
}`,...(o=(d=a.parameters)==null?void 0:d.docs)==null?void 0:o.source}}};var p,m,u;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <Select defaultValue="ist">
      <SelectTrigger size="sm" className="w-56">
        <SelectValue placeholder="Select timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="utc">UTC (Coordinated Universal Time)</SelectItem>
        <SelectItem value="ist">IST (India Standard Time)</SelectItem>
        <SelectItem value="pst">PST (Pacific Standard Time)</SelectItem>
      </SelectContent>
    </Select>
}`,...(u=(m=t.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var x,h,j;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <Select>
      <SelectTrigger aria-invalid className="w-56">
        <SelectValue placeholder="Required selection" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
      </SelectContent>
    </Select>
}`,...(j=(h=r.parameters)==null?void 0:h.docs)==null?void 0:j.source}}};export{a as Default,r as Invalid,t as SmallTrigger,P as __namedExportsOrder,f as default};
