import{a6 as u,j as e,a7 as c,a8 as d,a9 as n,aa as r,ab as i}from"./iframe-BOCghXLP.js";import{T as m}from"./trash-2-DZHuAk1d.js";import"./preload-helper-Dp1pzeXC.js";const M={title:"Primitives/ContextMenu",component:u,tags:["autodocs"]},t={render:x=>e.jsxs(u,{...x,children:[e.jsx(c,{className:"flex h-32 w-72 items-center justify-center rounded-md border border-dashed text-sm",children:"Right click here"}),e.jsxs(d,{className:"w-52",children:[e.jsxs(n,{children:["Back",e.jsx(r,{children:"⌘["})]}),e.jsxs(n,{children:["Reload",e.jsx(r,{children:"⌘R"})]}),e.jsx(i,{}),e.jsxs(n,{variant:"destructive",children:[e.jsx(m,{}),"Delete",e.jsx(r,{children:"⌘⌫"})]})]})]})},j=["Default"];var o,s,a;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: args => <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-32 w-72 items-center justify-center rounded-md border border-dashed text-sm">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <ContextMenuItem>
          Back
          <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Reload
          <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <Trash2Icon />
          Delete
          <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
}`,...(a=(s=t.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as Default,j as __namedExportsOrder,M as default};
