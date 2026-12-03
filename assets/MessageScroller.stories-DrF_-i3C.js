import{bd as n,j as e,be as d,bf as i,bg as u,D as g,F as m,bh as b}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const S={title:"Primitives/MessageScroller",component:n,tags:["autodocs"]},r={render:c=>e.jsx("div",{className:"h-56 w-full max-w-md rounded-lg border p-3",children:e.jsxs(n,{...c,children:[e.jsx(d,{children:e.jsx(i,{children:["First update","Tokens configured","Storybook connected","Ready for review"].map((o,s)=>e.jsx(u,{scrollAnchor:s===3,children:e.jsx(g,{variant:s%2===0?"muted":"default",align:s%2===0?"start":"end",children:e.jsx(m,{children:o})})},o))})}),e.jsx(b,{})]})})},M=["Default"];var t,a,l;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: args => <div className="h-56 w-full max-w-md rounded-lg border p-3">
      <MessageScroller {...args}>
        <MessageScrollerViewport>
          <MessageScrollerContent>
            {["First update", "Tokens configured", "Storybook connected", "Ready for review"].map((text, idx) => <MessageScrollerItem key={text} scrollAnchor={idx === 3}>
                  <Bubble variant={idx % 2 === 0 ? "muted" : "default"} align={idx % 2 === 0 ? "start" : "end"}>
                    <BubbleContent>{text}</BubbleContent>
                  </Bubble>
                </MessageScrollerItem>)}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </div>
}`,...(l=(a=r.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};export{r as Default,M as __namedExportsOrder,S as default};
