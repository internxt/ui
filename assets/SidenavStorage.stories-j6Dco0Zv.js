import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-CA-sszD-.js";import{t as r}from"./jsx-runtime-D4cZ444P.js";import{i,t as a}from"./sidenav-Dsh7d14-.js";import{n as o,t as s}from"./CloudWarning.es-B0_wyWKh.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{t(),s(),a(),c=r(),n(),{action:l}=__STORYBOOK_MODULE_ACTIONS__,u={title:`Navigation/SidenavStorage`,component:i,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{percentage:{control:{type:`range`,min:0,max:100,step:1}},onUpgradeClick:{action:`upgradeClick`}},decorators:[e=>c.jsx(`div`,{style:{width:280},children:c.jsx(e,{})})]},d={args:{usage:`2.8 GB`,limit:`4 GB`,percentage:70,upgradeLabel:`Upgrade`,isLoading:!1,onUpgradeClick:l(`Upgrade clicked`)}},f={args:{...d.args,isLoading:!0}},p={args:{...d.args,usage:`9.5 GB`,limit:`10 GB`,percentage:95,upgradeLabel:`Upgrade now`,barClassName:`bg-danger`,containerClassName:`bg-alert rounded-xl border border-alert-dark gap-2`,advertisement:c.jsxs(`div`,{className:`flex flex-row gap-0.5 items-center`,children:[c.jsx(o,{weight:`fill`,className:`size-5 inline-block text-yellow-60 mr-1`}),c.jsx(`p`,{className:`text-sm font-semibold`,children:`Buy space 85% off`})]})}},m={args:{...d.args,usage:`500 MB`,limit:`4 GB`,percentage:12}},h={args:{...d.args,usage:`10 GB`,limit:`10 GB`,percentage:100}},g={args:{...d.args,upgradeLabel:void 0}},_=[`Default`,`Loading`,`HighUsage`,`LowUsage`,`Full`,`WithoutUpgradeButton`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    usage: '2.8 GB',
    limit: '4 GB',
    percentage: 70,
    upgradeLabel: 'Upgrade',
    isLoading: false,
    onUpgradeClick: action('Upgrade clicked'),
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isLoading: true,
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    usage: '9.5 GB',
    limit: '10 GB',
    percentage: 95,
    upgradeLabel: 'Upgrade now',
    barClassName: 'bg-danger',
    containerClassName: 'bg-alert rounded-xl border border-alert-dark gap-2',
    advertisement: (
      <div className="flex flex-row gap-0.5 items-center">
        <CloudWarningIcon weight="fill" className="size-5 inline-block text-yellow-60 mr-1" />
        <p className="text-sm font-semibold">Buy space 85% off</p>
      </div>
    ),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    usage: '500 MB',
    limit: '4 GB',
    percentage: 12,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    usage: '10 GB',
    limit: '10 GB',
    percentage: 100,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    upgradeLabel: undefined,
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{d as Default,h as Full,p as HighUsage,f as Loading,m as LowUsage,g as WithoutUpgradeButton,_ as __namedExportsOrder,u as default};