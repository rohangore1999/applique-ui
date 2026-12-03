import{b0 as i,j as e,b1 as a,b2 as t,b3 as u,b4 as n,b5 as s,b6 as d}from"./iframe-BOCghXLP.js";import{T as l}from"./trash-2-DZHuAk1d.js";import"./preload-helper-Dp1pzeXC.js";const j={title:"Primitives/Menubar",component:i,tags:["autodocs"]},r={render:c=>e.jsxs(i,{...c,children:[e.jsxs(a,{children:[e.jsx(t,{children:"File"}),e.jsxs(u,{children:[e.jsxs(n,{children:["New Tab ",e.jsx(s,{children:"⌘T"})]}),e.jsx(d,{}),e.jsxs(n,{variant:"destructive",children:[e.jsx(l,{}),"Delete File",e.jsx(s,{children:"⌘⌫"})]})]})]}),e.jsxs(a,{children:[e.jsx(t,{children:"Edit"}),e.jsxs(u,{children:[e.jsx(n,{children:"Undo"}),e.jsx(n,{children:"Redo"})]})]})]})},g=["Default"];var b,M,o;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New Tab <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">
            <Trash2Icon />
            Delete File
            <MenubarShortcut>⌘⌫</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Undo</MenubarItem>
          <MenubarItem>Redo</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
}`,...(o=(M=r.parameters)==null?void 0:M.docs)==null?void 0:o.source}}};export{r as Default,g as __namedExportsOrder,j as default};
