import{o as D,cw as a,j as t,cx as h,cy as l,cz as d,cA as A,cB as p,cC as x,cD as j,cE as u}from"./iframe-BOCghXLP.js";import{C as M}from"./circle-alert-BZYi3Rmx.js";import"./preload-helper-Dp1pzeXC.js";/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],T=D("FileText",C),y={title:"Primitives/Attachment",component:a,tags:["autodocs"]},e={render:f=>t.jsx(h,{children:t.jsxs(a,{...f,children:[t.jsx(l,{children:t.jsx(T,{})}),t.jsxs(d,{children:[t.jsx(A,{children:"design-tokens.json"}),t.jsx(p,{children:"24 KB"})]}),t.jsx(x,{children:t.jsx(j,{"aria-label":"Remove attachment",children:t.jsx(u,{})})})]})})},n={render:()=>t.jsx(h,{children:t.jsxs(a,{state:"error",children:[t.jsx(l,{children:t.jsx(M,{})}),t.jsxs(d,{children:[t.jsx(A,{children:"upload-failed.json"}),t.jsx(p,{children:"Upload failed — file exceeds limit"})]}),t.jsx(x,{children:t.jsx(j,{"aria-label":"Dismiss failed attachment",children:t.jsx(u,{})})})]})})},v=["Default","ErrorState"];var c,s,r;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: args => <AttachmentGroup>
      <Attachment {...args}>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>design-tokens.json</AttachmentTitle>
          <AttachmentDescription>24 KB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove attachment">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </AttachmentGroup>
}`,...(r=(s=e.parameters)==null?void 0:s.docs)==null?void 0:r.source}}};var i,o,m;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => <AttachmentGroup>
      <Attachment state="error">
        <AttachmentMedia>
          <AlertCircleIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>upload-failed.json</AttachmentTitle>
          <AttachmentDescription>Upload failed — file exceeds limit</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Dismiss failed attachment">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </AttachmentGroup>
}`,...(m=(o=n.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{e as Default,n as ErrorState,v as __namedExportsOrder,y as default};
