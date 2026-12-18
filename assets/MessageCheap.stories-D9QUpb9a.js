import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-CA-sszD-.js";import{t as r}from"./jsx-runtime-D4cZ444P.js";import{n as i,t as a}from"./MessageCheap-C7N5gVR9.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),i(),o=r(),n(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={id:`1`,from:{name:`John Doe`,avatar:``},subject:`Meeting tomorrow`,createdAt:`10:30 AM`,body:`Hi, just a reminder about our meeting tomorrow at 3pm.`,read:!1},l={title:`Mail/MessageCheap`,component:a,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{active:{control:`boolean`,description:`Whether the message is currently selected/active`}},args:{onClick:s()},decorators:[e=>o.jsx(`div`,{className:`w-[400px]`,children:o.jsx(e,{})})]},u={args:{email:c,active:!1}},d={args:{email:c,active:!0}},f={args:{email:{...c,read:!0},active:!1}},p={args:{email:{...c,read:!1},active:!1}},m={args:{email:{id:`2`,from:{name:`Alexander Maximilian Richardson III`,avatar:``},subject:`Important: Project deadline extension request for Q4 deliverables`,createdAt:`Yesterday`,body:`This is a very long email body that should be truncated when it exceeds the available width of the container.`,read:!1},active:!1}},h={args:{email:{...c,from:{name:`Jane Smith`,avatar:`https://i.pravatar.cc/150?img=5`}},active:!1}},g=[`Default`,`Active`,`Read`,`Unread`,`LongContent`,`WithAvatar`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    email: mockEmail,
    active: false,
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    email: mockEmail,
    active: true,
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    email: {
      ...mockEmail,
      read: true,
    },
    active: false,
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    email: {
      ...mockEmail,
      read: false,
    },
    active: false,
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    email: {
      id: '2',
      from: { name: 'Alexander Maximilian Richardson III', avatar: '' },
      subject: 'Important: Project deadline extension request for Q4 deliverables',
      createdAt: 'Yesterday',
      body: 'This is a very long email body that should be truncated when it exceeds the available width of the container.',
      read: false,
    },
    active: false,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    email: {
      ...mockEmail,
      from: {
        name: 'Jane Smith',
        avatar: 'https://i.pravatar.cc/150?img=5',
      },
    },
    active: false,
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{d as Active,u as Default,m as LongContent,f as Read,p as Unread,h as WithAvatar,g as __namedExportsOrder,l as default};