import{o as u,ct as t,j as e,cu as d,cv as m}from"./iframe-BOCghXLP.js";import{C as x}from"./circle-alert-BZYi3Rmx.js";import"./preload-helper-Dp1pzeXC.js";/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]],g=u("Terminal",A),D={title:"Primitives/Alert",component:t,tags:["autodocs"]},r={render:p=>e.jsxs(t,{...p,className:"max-w-md",children:[e.jsx(g,{}),e.jsx(d,{children:"Heads up!"}),e.jsx(m,{children:"You can add components to @applique-ui/primitives using the shadcn CLI."})]})},s={render:()=>e.jsxs(t,{variant:"destructive",className:"max-w-md",children:[e.jsx(x,{}),e.jsx(d,{children:"Error"}),e.jsx(m,{children:"Your session has expired. Please sign in again."})]})},T=["Default","Destructive"];var a,n,i;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: args => <Alert {...args} className="max-w-md">
      <TerminalIcon />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to @applique-ui/primitives using the shadcn CLI.
      </AlertDescription>
    </Alert>
}`,...(i=(n=r.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var o,c,l;s.parameters={...s.parameters,docs:{...(o=s.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => <Alert variant="destructive" className="max-w-md">
      <AlertCircleIcon />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please sign in again.
      </AlertDescription>
    </Alert>
}`,...(l=(c=s.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};export{r as Default,s as Destructive,T as __namedExportsOrder,D as default};
