import{bx as t,j as e,by as i,B as p,bz as d,bA as l,bB as v,bC as c,P,Q as m}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const x={title:"Primitives/Popover",component:t,tags:["autodocs"]},o={render:a=>e.jsxs(t,{...a,children:[e.jsx(i,{asChild:!0,children:e.jsx(p,{variant:"outline",children:"Open Popover"})}),e.jsxs(d,{className:"w-72 space-y-3",children:[e.jsxs(l,{children:[e.jsx(v,{children:"Dimensions"}),e.jsx(c,{children:"Set the layer dimensions."})]}),e.jsxs("div",{className:"grid gap-2",children:[e.jsx(P,{htmlFor:"popover-width",children:"Width"}),e.jsx(m,{id:"popover-width",defaultValue:"100%"})]})]})]})},g=["Default"];var r,s,n;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: args => <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 space-y-3">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the layer dimensions.</PopoverDescription>
        </PopoverHeader>
        <div className="grid gap-2">
          <Label htmlFor="popover-width">Width</Label>
          <Input id="popover-width" defaultValue="100%" />
        </div>
      </PopoverContent>
    </Popover>
}`,...(n=(s=o.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};export{o as Default,g as __namedExportsOrder,x as default};
