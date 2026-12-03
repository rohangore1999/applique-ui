import{Y as n,j as o,Z as u,_ as C,$ as d,a0 as l,a1 as p,a2 as f,a3 as j,a4 as w,a5 as v}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const h=["React","Next.js","Vite","Remix","Astro"],N={title:"Primitives/Combobox",component:n,tags:["autodocs"]},r={render:()=>o.jsx("div",{className:"max-w-xs",children:o.jsxs(n,{items:h,children:[o.jsx(u,{placeholder:"Select framework...",showClear:!0}),o.jsxs(C,{children:[o.jsx(d,{children:"No framework found."}),o.jsx(l,{children:e=>o.jsx(p,{value:e,children:e},e)})]})]})})},s={render:()=>{const e=f();return o.jsx("div",{className:"max-w-xs",children:o.jsxs(n,{multiple:!0,items:h,defaultValue:["React"],children:[o.jsxs(j,{ref:e,children:[o.jsx(w,{children:"React"}),o.jsx(v,{"aria-invalid":!0,placeholder:"Add framework..."})]}),o.jsxs(C,{anchor:e,children:[o.jsx(d,{children:"No framework found."}),o.jsx(l,{children:a=>o.jsx(p,{value:a,children:a},a)})]})]})})}},y=["Default","InvalidChips"];var m,t,b;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <div className="max-w-xs">
      <Combobox items={frameworks}>
        <ComboboxInput placeholder="Select framework..." showClear />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
}`,...(b=(t=r.parameters)==null?void 0:t.docs)==null?void 0:b.source}}};var i,x,c;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => {
    const anchor = useComboboxAnchor();
    return <div className="max-w-xs">
        <Combobox multiple items={frameworks} defaultValue={["React"]}>
          <ComboboxChips ref={anchor}>
            <ComboboxChip>React</ComboboxChip>
            <ComboboxChipsInput aria-invalid placeholder="Add framework..." />
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>;
  }
}`,...(c=(x=s.parameters)==null?void 0:x.docs)==null?void 0:c.source}}};export{r as Default,s as InvalidChips,y as __namedExportsOrder,N as default};
