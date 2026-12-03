import{al as o,j as r,am as l,B as a,an as c,ao as w,ap as D,aq as d,ar as u,as as m}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const h={title:"Primitives/Drawer",component:o,tags:["autodocs"]},e={render:i=>r.jsxs(o,{...i,children:[r.jsx(l,{asChild:!0,children:r.jsx(a,{variant:"outline",children:"Open Drawer"})}),r.jsx(c,{children:r.jsxs("div",{className:"mx-auto w-full max-w-sm",children:[r.jsxs(w,{children:[r.jsx(D,{children:"Quick Action"}),r.jsx(d,{children:"Configure your workspace preferences."})]}),r.jsxs(u,{children:[r.jsx(a,{children:"Confirm"}),r.jsx(m,{asChild:!0,children:r.jsx(a,{variant:"outline",children:"Cancel"})})]})]})})]})},C=["Default"];var n,s,t;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: args => <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button variant="outline">Open Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Quick Action</DrawerTitle>
            <DrawerDescription>Configure your workspace preferences.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <Button>Confirm</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
}`,...(t=(s=e.parameters)==null?void 0:s.docs)==null?void 0:t.source}}};export{e as Default,C as __namedExportsOrder,h as default};
