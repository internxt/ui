import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,N as n,P as r}from"./iframe-CA-sszD-.js";import{t as i}from"./jsx-runtime-D4cZ444P.js";import{n as a,t as o}from"./CloudWarning.es-B0_wyWKh.js";import{n as s,t as c}from"./X.es-B9S4Juqk.js";import{n as l,t as u}from"./button-C6Cvx42Z.js";import{n as d,t as f}from"./Skeleton--FxS-hs5.js";var p,m;function h(){return(h=e((()=>{o(),s(),t(),u(),d(),p=i(),m=({title:e,description:t,usage:n,limit:r,percentage:i,upgradeLabel:o,closeButtonLabel:s,onUpgradeClick:u,onCloseButtonClick:d,barClassName:m=`bg-yellow-60`,isLoading:h=!1})=>p.jsxs(`div`,{className:`flex flex-col w-full px-4 py-3 rounded-xl bg-alert border-alert-dark border h-min`,children:[p.jsxs(`div`,{className:`flex flex-col w-full gap-1`,children:[p.jsxs(`div`,{className:`flex flex-row justify-between items-center`,children:[p.jsxs(`span`,{className:`flex flex-row items-center gap-2`,children:[p.jsx(a,{weight:`fill`,className:`size-5 text-yellow-60`}),p.jsx(`p`,{className:`text-sm font-semibold text-gray-80`,children:e})]}),p.jsx(`button`,{type:`button`,"aria-label":s,onClick:d,className:`flex items-center justify-center`,children:p.jsx(c,{className:`size-5 text-gray-53 cursor-pointer`})})]}),p.jsx(`div`,{className:`text-xs font-medium text-gray-52`,children:t})]}),p.jsxs(`div`,{className:`flex flex-row items-center gap-6 h-10`,children:[p.jsxs(`div`,{className:`flex flex-1 flex-col gap-1`,children:[p.jsx(`div`,{className:`flex w-full h-1.5 bg-gray-10 rounded-full`,children:p.jsx(`div`,{className:`${m} h-full rounded-full`,style:{width:`${i}%`}})}),h?p.jsx(f,{}):p.jsxs(`span`,{className:`flex flex-row gap-1`,children:[p.jsx(`p`,{className:`text-gray-60 text-xs`,children:n}),p.jsx(`p`,{className:`text-gray-60 text-xs`,children:`/`}),p.jsx(`p`,{className:`text-gray-60 text-xs`,children:r})]})]}),p.jsx(l,{variant:`secondary`,size:`medium`,onClick:u,children:o})]})]})})))()}function g(){return(g=e((()=>{h()})))()}var _,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),g(),_=i(),r(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Feedback/Banner`,component:m,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{percentage:{control:{type:`range`,min:0,max:100,step:1}},isLoading:{control:{type:`boolean`}}},args:{onUpgradeClick:v(),onCloseButtonClick:v(),closeButtonLabel:`Close`}},b={args:{usage:`600MB`,limit:`1GB`,percentage:60,barClassName:`bg-yellow-60`,title:`Get more space for your files`,description:_.jsxs(_.Fragment,{children:[_.jsxs(`p`,{children:[`Unlock additional storage with an exclusive `,_.jsx(`strong`,{children:`85% discount`}),` on your upgrade`]}),_.jsx(`p`,{children:`Access advanced features like file version history, Rclone, NAS support, premium support, and more`})]}),upgradeLabel:`Get offer`,isLoading:!1}},x={args:{...b.args,usage:`800MB`,limit:`1GB`,percentage:80,barClassName:`bg-orange-60`,title:`Your storage is filling up`,description:_.jsxs(_.Fragment,{children:[_.jsxs(`p`,{children:[`Upgrade today with an exclusive `,_.jsx(`strong`,{children:`85% discount`}),` and keep uploading without interruptions`]}),_.jsx(`p`,{children:`Get more storage plus advanced features like file version history, NAS support, Rclone integration, and premium support`})]})}},S={args:{...b.args,usage:`950MB`,limit:`1GB`,percentage:95,barClassName:`bg-danger`,title:`Your storage is almost full`,description:_.jsxs(_.Fragment,{children:[_.jsx(`p`,{children:`You may soon be unable to upload new files`}),_.jsxs(`p`,{children:[`Upgrade now with an exclusive `,_.jsx(`strong`,{children:`85% discount`}),` to continue storing and syncing your files without limits`]})]})}},C={args:{...b.args,isLoading:!0}},w=[`Default`,`LowUsage`,`AlmostFull`,`Loading`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    usage: '600MB',
    limit: '1GB',
    percentage: 60,
    barClassName: 'bg-yellow-60',
    title: 'Get more space for your files',
    description: (
      <>
        <p>
          Unlock additional storage with an exclusive <strong>85% discount</strong> on your upgrade
        </p>
        <p>Access advanced features like file version history, Rclone, NAS support, premium support, and more</p>
      </>
    ),
    upgradeLabel: 'Get offer',
    isLoading: false,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    usage: '800MB',
    limit: '1GB',
    percentage: 80,
    barClassName: 'bg-orange-60',
    title: 'Your storage is filling up',
    description: (
      <>
        <p>
          Upgrade today with an exclusive <strong>85% discount</strong> and keep uploading without interruptions
        </p>
        <p>
          Get more storage plus advanced features like file version history, NAS support, Rclone integration, and
          premium support
        </p>
      </>
    ),
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    usage: '950MB',
    limit: '1GB',
    percentage: 95,
    barClassName: 'bg-danger',
    title: 'Your storage is almost full',
    description: (
      <>
        <p>You may soon be unable to upload new files</p>
        <p>
          Upgrade now with an exclusive <strong>85% discount</strong> to continue storing and syncing your files without
          limits
        </p>
      </>
    ),
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isLoading: true,
  },
}`,...C.parameters?.docs?.source}}}})))()}T();export{S as AlmostFull,b as Default,C as Loading,x as LowUsage,w as __namedExportsOrder,y as default};