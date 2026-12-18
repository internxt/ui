import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-D4cZ444P.js";import{n,t as r}from"./avatar-Bin8kijJ.js";var i,a;function o(){return(o=e((()=>{r(),i=t(),a=({fullName:e,email:t,avatar:r})=>i.jsx(`div`,{className:`flex flex-row gap-2 border max-w-64 bg-surface w-full border-gray-10 shadow-subtle rounded-lg`,children:i.jsxs(`div`,{className:`flex flex-row w-full gap-2 p-4`,children:[i.jsx(n,{src:r,fullName:e,diameter:40}),i.jsxs(`div`,{className:`flex flex-col min-w-0`,children:[i.jsx(`p`,{className:`font-medium text-gray-100 truncate`,children:e}),i.jsx(`p`,{className:`text-sm text-gray-50 truncate`,children:t})]})]})})})))()}var s,c,l,u,d,f;function p(){return(p=e((()=>{o(),s={title:`Mail/User Cheap`,component:a,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{fullName:{control:`text`,description:`Full name of the user`},email:{control:`text`,description:`Email address of the user`},avatar:{control:`text`,description:`URL of the user avatar image`}}},c={args:{fullName:`John Doe`,email:`john.doe@example.com`}},l={args:{fullName:`Jane Smith`,email:`jane.smith@example.com`,avatar:`https://i.pravatar.cc/150?img=5`}},u={args:{fullName:`Alexander Maximilian Richardson III`,email:`alexander.richardson@company.com`}},d={args:{fullName:`John Doe`,email:`john.doe.very.long.email.address@subdomain.company.com`}},f=[`Default`,`WithAvatar`,`LongName`,`LongEmail`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    fullName: 'Jane Smith',
    email: 'jane.smith@example.com',
    avatar: 'https://i.pravatar.cc/150?img=5',
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    fullName: 'Alexander Maximilian Richardson III',
    email: 'alexander.richardson@company.com',
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    fullName: 'John Doe',
    email: 'john.doe.very.long.email.address@subdomain.company.com',
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{c as Default,d as LongEmail,u as LongName,l as WithAvatar,f as __namedExportsOrder,s as default};