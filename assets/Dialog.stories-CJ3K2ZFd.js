import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,N as n,P as r}from"./iframe-CA-sszD-.js";import{t as i}from"./react-dom-C4_Kh-fI.js";import{t as a}from"./jsx-runtime-D4cZ444P.js";import{n as o,t as s}from"./button-C6Cvx42Z.js";var c,l,u,d;function f(){return(f=e((()=>{c=t(),s(),l=i(),u=a(),d=({isOpen:e,onClose:t,onPrimaryAction:n,onSecondaryAction:r,title:i,subtitle:a,primaryAction:s,secondaryAction:d,primaryActionColor:f,isLoading:p,maxWidth:m=`sm`})=>{let[h,g]=c.useState(e),[_,v]=c.useState(`opacity-0`),[y,b]=c.useState(`scale-95`);return c.useEffect(()=>{if(e){let e=setTimeout(()=>{v(`opacity-100`),b(`scale-100`)},10);return g(!0),()=>clearTimeout(e)}{v(`opacity-0`),b(`scale-95`);let e=setTimeout(()=>{g(!1)},150);return()=>clearTimeout(e)}},[e]),c.useEffect(()=>{let n=e=>{e.key===`Escape`&&t()};return e&&window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`keydown`,n)}},[e,t]),u.jsx(u.Fragment,{children:h&&l.createPortal(u.jsxs(`div`,{className:`fixed inset-0 z-[9999] ${e?``:`pointer-events-none`}`,onMouseDown:e=>e.stopPropagation(),children:[u.jsx(`div`,{className:`absolute inset-0 bg-gray-100/50 transition-opacity duration-150 dark:bg-black/75 ${_}`,onClick:t,"data-testid":`dialog-overlay`}),u.jsxs(`div`,{className:`absolute left-1/2 top-1/2 w-full max-w-${m} -translate-x-1/2 -translate-y-1/2 transform rounded-2xl bg-surface p-5 transition-all duration-150 dark:bg-gray-1 ${y} ${_}`,children:[u.jsxs(`div`,{className:`flex flex-col space-y-2`,children:[u.jsx(`p`,{className:`text-2xl font-medium text-gray-100`,children:i}),u.jsx(`p`,{className:`text-gray-60`,children:a})]}),u.jsxs(`div`,{className:`mt-5 flex justify-end space-x-2`,children:[u.jsx(o,{variant:`secondary`,onClick:r,disabled:p,children:d}),u.jsx(o,{onClick:n,loading:p,variant:f===`primary`?`primary`:`destructive`,children:s})]})]})]}),document.body)})}})))()}function p(){return(p=e((()=>{f()})))()}var m,h,g,_,v,y;function b(){return(b=e((()=>{n(),p(),s(),m=a(),r(),{useArgs:h}=__STORYBOOK_MODULE_PREVIEW_API__,g=(e,t)=>{let[{isOpen:n},r]=h();return m.jsxs(`div`,{style:{padding:`20px`},children:[m.jsx(o,{onClick:()=>r({isOpen:!0}),className:`mb-4 bg-blue-600 text-white rounded px-4 py-2`,children:`Show dialog`}),e({...t,args:{...t.allArgs,isOpen:n,onClose:()=>r({isOpen:!1})}})]})},_={title:`Overlay/Dialog`,component:d,decorators:[g],tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{isOpen:{control:`boolean`},title:{control:`text`},subtitle:{control:`text`},primaryAction:{control:`text`},secondaryAction:{control:`text`},primaryActionColor:{control:`select`,options:[`primary`,`danger`]},isLoading:{control:`boolean`}}},v={args:{isOpen:!1,title:`Dialog Title`,subtitle:`This is a subtitle for the dialog.`,primaryAction:`Confirm`,secondaryAction:`Cancel`,primaryActionColor:`primary`,isLoading:!1,onPrimaryAction:()=>alert(`Primary action executed!`),onSecondaryAction:()=>alert(`Secondary action executed!`)},parameters:{docs:{description:{story:`An example dialogue.`}}},render:e=>m.jsx(d,{...e})},y=[`DialogExample`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: false,
    title: 'Dialog Title',
    subtitle: 'This is a subtitle for the dialog.',
    primaryAction: 'Confirm',
    secondaryAction: 'Cancel',
    primaryActionColor: 'primary',
    isLoading: false,
    onPrimaryAction: () => alert('Primary action executed!'),
    onSecondaryAction: () => alert('Secondary action executed!'),
  },
  parameters: {
    docs: {
      description: {
        story: 'An example dialogue.',
      },
    },
  },
  render: (args) => <Dialog {...args} />,
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as DialogExample,y as __namedExportsOrder,_ as default};