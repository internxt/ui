import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-D4cZ444P.js";import{n,r}from"./X.es-B9S4Juqk.js";import{n as i,t as a}from"./button-C6Cvx42Z.js";var o,s;function c(){return(c=e((()=>{n(),o=t(),s=({isOpen:e,title:t,subTitle:n,dialogRounded:i,children:a,onClose:s,classes:c,panelClasses:l,titleClasses:u,closeClass:d,weightIcon:f,bgColor:p,dataTest:m,hideCloseButton:h})=>o.jsx(`div`,{"data-test":m,className:`${e?`flex`:`hidden`} ${c||``} absolute bottom-0 left-0 right-0 top-0 z-50 bg-black/40`,children:o.jsxs(`div`,{className:`${l||``} absolute left-1/2 top-1/2 flex w-104 -translate-x-1/2
        -translate-y-1/2 flex-col overflow-hidden  ${i?`rounded-2xl`:`rounded-lg pt-8`} text-gray-100 ${p||`bg-surface`}`,children:[o.jsxs(`div`,{className:`${n?`justify-between bg-gray-1`:``} p-5 flex flex-row items-start`,children:[t?o.jsxs(`div`,{className:`relative flex max-w-full flex-1 flex-col truncate`,children:[o.jsx(`span`,{className:`${u||``} truncate text-xl`,title:t,children:t}),o.jsx(`span`,{className:`max-w-fit flex-1 truncate text-base font-normal text-gray-50`,children:n})]}):null,h?null:o.jsx(`div`,{className:`relative ml-auto cursor-pointer bg-surface
           transition duration-200 ease-in-out ${d||`text-primary hover:text-primary-dark`} `,children:o.jsx(r,{role:`button`,onClick:s,size:28,weight:f})})]}),a]})})})))()}function l(){return(l=e((()=>{c()})))()}var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{l(),a(),u=t(),d=e=>u.jsx(`div`,{style:{minHeight:`300px`,minWidth:`600px`},children:u.jsx(e,{})}),f={title:`Overlay/BaseDialog`,component:s,parameters:{layout:`centered`},decorators:[d],tags:[`autodocs`]},p={isOpen:!0,title:`Dialog Title`,subTitle:`Dialog Subtitle`,children:u.jsxs(`div`,{className:`p-6 space-y-4`,children:[u.jsx(`div`,{children:`Dialog content`}),u.jsx(i,{children:` Test button`})]}),onClose:()=>alert(`Dialog closed`),bgColor:`bg-white`,dialogRounded:!0,weightIcon:`bold`},m={args:{...p}},h={args:{...p,hideCloseButton:!0}},g={args:{...p,classes:`p-6 shadow-lg`,panelClasses:`border border-red`,titleClasses:`font-semibold`,closeClass:`border border-red text-green hover:text-red`}},_=[`Default`,`WithoutCloseButton`,`CustomStyles`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    hideCloseButton: true,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    classes: 'p-6 shadow-lg',
    panelClasses: 'border border-red',
    titleClasses: 'font-semibold',
    closeClass: 'border border-red text-green hover:text-red',
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as CustomStyles,m as Default,h as WithoutCloseButton,_ as __namedExportsOrder,f as default};