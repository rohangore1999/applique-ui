import{aB as i,j as e,aC as c,aD as p,Q as u,aE as F,aF as h}from"./iframe-BOCghXLP.js";import"./preload-helper-Dp1pzeXC.js";const f={title:"Primitives/Field",component:i,tags:["autodocs"]},a={render:m=>e.jsx(c,{className:"max-w-sm",children:e.jsxs(i,{...m,children:[e.jsx(p,{htmlFor:"field-handle",children:"Workspace Slug"}),e.jsx(u,{id:"field-handle",placeholder:"applique-ui"}),e.jsx(F,{children:"This appears in your package URL."})]})})},l={render:()=>e.jsx(c,{className:"max-w-sm",children:e.jsxs(i,{"data-invalid":"true",children:[e.jsx(p,{htmlFor:"field-invalid",children:"Workspace Slug"}),e.jsx(u,{id:"field-invalid","aria-invalid":!0,defaultValue:"invalid slug!"}),e.jsx(h,{children:"Slug may only contain lowercase letters and hyphens."})]})})},v=["Default","Invalid"];var r,s,d;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: args => <FieldGroup className="max-w-sm">
      <Field {...args}>
        <FieldLabel htmlFor="field-handle">Workspace Slug</FieldLabel>
        <Input id="field-handle" placeholder="applique-ui" />
        <FieldDescription>This appears in your package URL.</FieldDescription>
      </Field>
    </FieldGroup>
}`,...(d=(s=a.parameters)==null?void 0:s.docs)==null?void 0:d.source}}};var n,o,t;l.parameters={...l.parameters,docs:{...(n=l.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => <FieldGroup className="max-w-sm">
      <Field data-invalid="true">
        <FieldLabel htmlFor="field-invalid">Workspace Slug</FieldLabel>
        <Input id="field-invalid" aria-invalid defaultValue="invalid slug!" />
        <FieldError>Slug may only contain lowercase letters and hyphens.</FieldError>
      </Field>
    </FieldGroup>
}`,...(t=(o=l.parameters)==null?void 0:o.docs)==null?void 0:t.source}}};export{a as Default,l as Invalid,v as __namedExportsOrder,f as default};
