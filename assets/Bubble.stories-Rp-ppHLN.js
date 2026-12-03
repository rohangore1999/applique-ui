import{D as t,j as e,E as d,F as r}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const B={title:"Primitives/Bubble",component:t,tags:["autodocs"]},n={render:c=>e.jsxs(d,{className:"max-w-md",children:[e.jsx(t,{variant:"muted",align:"start",children:e.jsx(r,{children:"Can we preview primitives in Storybook?"})}),e.jsx(t,{...c,align:"end",children:e.jsx(r,{children:"Yes, imported directly from @applique-ui/primitives."})})]})},a={render:()=>e.jsxs(d,{className:"max-w-md",children:[e.jsx(t,{variant:"destructive",align:"start",children:e.jsx(r,{"data-testid":"bubble-static",children:"Failed to send message. Check your connection."})}),e.jsx(t,{variant:"destructive",align:"start",children:e.jsx(r,{asChild:!0,children:e.jsx("button",{type:"button","data-testid":"bubble-action",children:"Retry failed message"})})})]})},v=["Default","Destructive"];var s,i,b;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: args => <BubbleGroup className="max-w-md">
      <Bubble variant="muted" align="start">
        <BubbleContent>Can we preview primitives in Storybook?</BubbleContent>
      </Bubble>
      <Bubble {...args} align="end">
        <BubbleContent>Yes, imported directly from @applique-ui/primitives.</BubbleContent>
      </Bubble>
    </BubbleGroup>
}`,...(b=(i=n.parameters)==null?void 0:i.docs)==null?void 0:b.source}}};var l,o,u;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <BubbleGroup className="max-w-md">
      <Bubble variant="destructive" align="start">
        <BubbleContent data-testid="bubble-static">
          Failed to send message. Check your connection.
        </BubbleContent>
      </Bubble>
      <Bubble variant="destructive" align="start">
        <BubbleContent asChild>
          <button type="button" data-testid="bubble-action">
            Retry failed message
          </button>
        </BubbleContent>
      </Bubble>
    </BubbleGroup>
}`,...(u=(o=a.parameters)==null?void 0:o.docs)==null?void 0:u.source}}};export{n as Default,a as Destructive,v as __namedExportsOrder,B as default};
