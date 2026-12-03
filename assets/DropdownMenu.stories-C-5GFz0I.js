import{at as d,j as n,au as c,B as i,av as D,aw as M,ax as t,ay as w,az as e,aA as r}from"./iframe-BOCghXLP.js";import{T as l}from"./trash-2-DZHuAk1d.js";import"./preload-helper-Dp1pzeXC.js";const j={title:"Primitives/DropdownMenu",component:d,tags:["autodocs"]},o={render:p=>n.jsxs(d,{...p,children:[n.jsx(c,{asChild:!0,children:n.jsx(i,{variant:"outline",children:"Open Menu"})}),n.jsxs(D,{className:"w-56",children:[n.jsx(M,{children:"My Account"}),n.jsx(t,{}),n.jsxs(w,{children:[n.jsxs(e,{children:["Profile",n.jsx(r,{children:"⇧⌘P"})]}),n.jsxs(e,{children:["Settings",n.jsx(r,{children:"⌘S"})]})]}),n.jsx(t,{}),n.jsxs(e,{variant:"destructive",children:[n.jsx(l,{}),"Delete Account",n.jsx(r,{children:"⌘⌫"})]})]})]})},S=["Default"];var u,s,a;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: args => <DropdownMenu {...args}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Settings
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2Icon />
          Delete Account
          <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
}`,...(a=(s=o.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{o as Default,S as __namedExportsOrder,j as default};
