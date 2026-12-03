import{o as l,cG as o,J as p,j as e,cH as c,B as d,cI as m}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=[["path",{d:"m7 15 5 5 5-5",key:"1hf1tw"}],["path",{d:"m7 9 5-5 5 5",key:"sgt6xg"}]],u=l("ChevronsUpDown",x),v={title:"Primitives/Collapsible",component:o,tags:["autodocs"]},s={render:()=>{const[i,r]=p.useState(!1);return e.jsxs(o,{open:i,onOpenChange:r,className:"w-72 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between gap-4 px-1",children:[e.jsx("h4",{className:"text-sm font-semibold",children:"@applique-ui/primitives"}),e.jsx(c,{asChild:!0,children:e.jsxs(d,{variant:"ghost",size:"icon-sm",children:[e.jsx(u,{}),e.jsx("span",{className:"sr-only",children:"Toggle"})]})})]}),e.jsx("div",{className:"rounded-md border px-3 py-2 font-mono text-xs",children:"packages/primitives/src/index.ts"}),e.jsx(m,{className:"space-y-2",children:e.jsx("div",{className:"rounded-md border px-3 py-2 font-mono text-xs",children:"packages/primitives/src/theme.css"})})]})}},C=["Default"];var n,a,t;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = React.useState(false);
    return <Collapsible open={open} onOpenChange={setOpen} className="w-72 space-y-2">
        <div className="flex items-center justify-between gap-4 px-1">
          <h4 className="text-sm font-semibold">@applique-ui/primitives</h4>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="icon-sm">
              <ChevronsUpDownIcon />
              <span className="sr-only">Toggle</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <div className="rounded-md border px-3 py-2 font-mono text-xs">
          packages/primitives/src/index.ts
        </div>
        <CollapsibleContent className="space-y-2">
          <div className="rounded-md border px-3 py-2 font-mono text-xs">
            packages/primitives/src/theme.css
          </div>
        </CollapsibleContent>
      </Collapsible>;
  }
}`,...(t=(a=s.parameters)==null?void 0:a.docs)==null?void 0:t.source}}};export{s as Default,C as __namedExportsOrder,v as default};
