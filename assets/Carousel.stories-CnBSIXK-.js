import{S as o,j as e,T as u,U as m,K as x,O as c,V as d,W as i}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const j={title:"Primitives/Carousel",component:o,tags:["autodocs"]},s={render:l=>e.jsx("div",{className:"mx-auto w-full max-w-xs px-12",children:e.jsxs(o,{...l,children:[e.jsx(u,{children:[1,2,3,4].map(a=>e.jsx(m,{children:e.jsx(x,{children:e.jsx(c,{className:"flex aspect-square items-center justify-center p-6",children:e.jsx("span",{className:"text-3xl font-semibold",children:a})})})},a))}),e.jsx(d,{}),e.jsx(i,{})]})})},f=["Default"];var r,t,n;s.parameters={...s.parameters,docs:{...(r=s.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: args => <div className="mx-auto w-full max-w-xs px-12">
      <Carousel {...args}>
        <CarouselContent>
          {[1, 2, 3, 4].map(index => <CarouselItem key={index}>
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{index}</span>
                </CardContent>
              </Card>
            </CarouselItem>)}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
}`,...(n=(t=s.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};export{s as Default,f as __namedExportsOrder,j as default};
