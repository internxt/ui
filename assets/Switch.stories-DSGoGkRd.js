import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-CA-sszD-.js";import{t as n}from"./jsx-runtime-D4cZ444P.js";var r,i,a;function o(){return(o=e((()=>{r=t(),i=n(),a=({disabled:e=!1,id:t,dataTestId:n=`switch`,size:a=`md`,onClick:o,onCheckedChange:s})=>{let[c,l]=r.useState(!1),u=e=>{let t=e.target.checked;l(t),s&&s(t)},d=e?`bg-gray-5`:c?`bg-green`:`bg-gray-10`;return i.jsxs(`label`,{htmlFor:t,className:`relative inline-flex items-center cursor-pointer ${{md:`w-8 h-5`,lg:`w-12 h-7`,xl:`w-14 h-8`}[a]}`,"data-testid":n,children:[i.jsx(`input`,{type:`checkbox`,id:t,disabled:e,checked:c,onChange:u,onClick:o,className:`sr-only`}),i.jsx(`div`,{className:`absolute inset-0 rounded-full transition-colors duration-200 ${d} ${e?`data-[state=checked]:bg-green/50`:``}`}),i.jsx(`span`,{className:`block bg-white rounded-full transition-transform duration-200 transform ${c?{md:`translate-x-[13px]`,lg:`translate-x-[21px]`,xl:`translate-x-[25px]`}[a]:`translate-x-[3px]`} ${{md:`w-4 h-4`,lg:`w-6 h-6`,xl:`w-7 h-7`}[a]} ${e?`pointer-events-none`:``}`})]})}})))()}function s(){return(s=e((()=>{o()})))()}var c,l,u,d,f;function p(){return(p=e((()=>{s(),c={title:`Input/Switch`,component:a,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{}},l={args:{disabled:!1,size:`md`}},u={args:{disabled:!1,size:`lg`}},d={args:{disabled:!1,size:`xl`}},f=[`Medium`,`Large`,`ExtraLarge`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    size: 'md',
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    size: 'lg',
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    size: 'xl',
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as ExtraLarge,u as Large,l as Medium,f as __namedExportsOrder,c as default};