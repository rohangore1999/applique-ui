import{ac as t,j as a,ad as g,B as i,ae as c,af as m,ag as u,ah as h,P as n,Q as o,ai as p,aj as D}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const v={title:"Primitives/Dialog",component:t,tags:["autodocs"],args:{modal:!0}},e={render:d=>a.jsxs(t,{...d,children:[a.jsx(g,{asChild:!0,children:a.jsx(i,{variant:"outline",children:"Edit Profile"})}),a.jsxs(c,{className:"sm:max-w-md",children:[a.jsxs(m,{children:[a.jsx(u,{children:"Edit profile"}),a.jsx(h,{children:"Make changes to your profile here. Click save when you are done."})]}),a.jsxs("div",{className:"grid gap-4 py-2",children:[a.jsxs("div",{className:"grid gap-2",children:[a.jsx(n,{htmlFor:"dialog-name",children:"Name"}),a.jsx(o,{id:"dialog-name",defaultValue:"Rohan Gore"})]}),a.jsxs("div",{className:"grid gap-2",children:[a.jsx(n,{htmlFor:"dialog-username",children:"Username"}),a.jsx(o,{id:"dialog-username",defaultValue:"@rohan"})]})]}),a.jsxs(p,{children:[a.jsx(D,{asChild:!0,children:a.jsx(i,{variant:"outline",children:"Cancel"})}),a.jsx(i,{type:"button",children:"Save changes"})]})]})]})},f=["Default"];var l,s,r;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: args => <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you are done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="dialog-name">Name</Label>
            <Input id="dialog-name" defaultValue="Rohan Gore" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="dialog-username">Username</Label>
            <Input id="dialog-username" defaultValue="@rohan" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="button">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...(r=(s=e.parameters)==null?void 0:s.docs)==null?void 0:r.source}}};export{e as Default,f as __namedExportsOrder,v as default};
