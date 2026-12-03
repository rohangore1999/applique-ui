import{o as t,cZ as c,j as n,c_ as p,c$ as h,d0 as l,d1 as m,d2 as e,d3 as C,d4 as o}from"./iframe-BOCghXLP.js";import{S as u}from"./settings-BkIZY2P1.js";import"./preload-helper-Dp1pzeXC.js";/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],g=t("Calendar",x);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],S=t("User",j),k={title:"Primitives/Command",component:c,tags:["autodocs"]},a={render:i=>n.jsxs(c,{...i,className:"max-w-md rounded-lg border shadow-md",children:[n.jsx(p,{placeholder:"Type a command or search..."}),n.jsxs(h,{children:[n.jsx(l,{children:"No results found."}),n.jsx(m,{heading:"Suggestions",children:n.jsxs(e,{children:[n.jsx(g,{}),n.jsx("span",{children:"Calendar"})]})}),n.jsx(C,{}),n.jsxs(m,{heading:"Settings",children:[n.jsxs(e,{children:[n.jsx(S,{}),n.jsx("span",{children:"Profile"}),n.jsx(o,{children:"⌘P"})]}),n.jsxs(e,{children:[n.jsx(u,{}),n.jsx("span",{children:"Settings"}),n.jsx(o,{children:"⌘S"})]})]})]})]})},_=["Default"];var s,d,r;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: args => <Command {...args} className="max-w-md rounded-lg border shadow-md">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon />
            <span>Calendar</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <UserIcon />
            <span>Profile</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
}`,...(r=(d=a.parameters)==null?void 0:d.docs)==null?void 0:r.source}}};export{a as Default,_ as __namedExportsOrder,k as default};
