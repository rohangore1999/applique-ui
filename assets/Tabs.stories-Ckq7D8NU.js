import{cc as C,j as e,cd as m,ce as n,cf as t,K as s,L as r,M as c,N as i,O as d}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const h={title:"Primitives/Tabs",component:C,tags:["autodocs"]},a={render:T=>e.jsxs(C,{defaultValue:"account",className:"max-w-md",...T,children:[e.jsxs(m,{children:[e.jsx(n,{value:"account",children:"Account"}),e.jsx(n,{value:"security",children:"Security"})]}),e.jsx(t,{value:"account",children:e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(c,{children:"Account"}),e.jsx(i,{children:"Manage your account preferences."})]}),e.jsx(d,{className:"text-sm",children:"Connected to @applique-ui/primitives."})]})}),e.jsx(t,{value:"security",children:e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(c,{children:"Security"}),e.jsx(i,{children:"Review authentication settings."})]}),e.jsx(d,{className:"text-sm",children:"Two-factor authentication is enabled."})]})})]})},b=["Default"];var o,u,l;a.parameters={...a.parameters,docs:{...(o=a.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: args => <Tabs defaultValue="account" className="max-w-md" {...args}>
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Manage your account preferences.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm">
            Connected to @applique-ui/primitives.
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="security">
        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>Review authentication settings.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm">
            Two-factor authentication is enabled.
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
}`,...(l=(u=a.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};export{a as Default,b as __namedExportsOrder,h as default};
