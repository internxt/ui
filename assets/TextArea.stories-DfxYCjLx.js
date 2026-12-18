import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-CA-sszD-.js";import{t as r}from"./jsx-runtime-D4cZ444P.js";var i,a;function o(){return(o=e((()=>{i=r(),a=({disabled:e=!1,accentColor:t,placeholder:n=``,value:r=``,onChange:a,name:o})=>i.jsx(`textarea`,{disabled:e,placeholder:n,className:`
        w-full h-full py-4 px-3.5 bg-transparent border rounded-md outline-none text-lg font-regular resize-none
        placeholder:text-gray-30
        ${e?`border-gray-5 text-gray-40`:`border-gray-20 text-gray-100`}
        ${!t&&`border-gray-20 focus:border-primary focus:ring focus:ring-primary/10`}
        ${t===`red`&&`border-red focus:ring focus:ring-red/10`}
        `,value:r,onChange:a,name:o})})))()}function s(){return(s=e((()=>{o()})))()}var c,l,u,d,f,p;function m(){return(m=e((()=>{t(),s(),n(),{useArgs:c}=__STORYBOOK_MODULE_PREVIEW_API__,l=(e,t)=>{let[,n]=c();return e({...t,args:{...t.allArgs,onChange:e=>n({...t.args,value:e.target.value})}})},u={title:`Input/TextArea`,component:a,parameters:{layout:`centered`},decorators:[l],tags:[`autodocs`],argTypes:{onChange:{action:`changed`}}},d={},f={args:{accentColor:`red`}},p=[`AccentColorDefault`,`AccentColorRed`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    accentColor: 'red',
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as AccentColorDefault,f as AccentColorRed,p as __namedExportsOrder,u as default};