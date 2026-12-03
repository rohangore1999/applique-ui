import{bT as i,j as e,bU as o,B as s,bV as l,bW as d,bX as p,bY as c,P as S,Q as u,bZ as m,b_ as x}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const b={title:"Primitives/Sheet",component:i,tags:["autodocs"]},t={render:h=>e.jsxs(i,{...h,children:[e.jsx(o,{asChild:!0,children:e.jsx(s,{variant:"outline",children:"Open Sheet"})}),e.jsxs(l,{children:[e.jsxs(d,{children:[e.jsx(p,{children:"Preferences"}),e.jsx(c,{children:"Update workspace settings."})]}),e.jsxs("div",{className:"grid gap-3 px-4",children:[e.jsx(S,{htmlFor:"sheet-name",children:"Display Name"}),e.jsx(u,{id:"sheet-name",defaultValue:"Applique UI"})]}),e.jsx(m,{children:e.jsx(x,{asChild:!0,children:e.jsx(s,{type:"button",children:"Save"})})})]})]})},C=["Default"];var n,a,r;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: args => <Sheet {...args}>
      <SheetTrigger asChild>
        <Button variant="outline">Open Sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Preferences</SheetTitle>
          <SheetDescription>Update workspace settings.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-4">
          <Label htmlFor="sheet-name">Display Name</Label>
          <Input id="sheet-name" defaultValue="Applique UI" />
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button type="button">Save</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...(r=(a=t.parameters)==null?void 0:a.docs)==null?void 0:r.source}}};export{t as Default,C as __namedExportsOrder,b as default};
