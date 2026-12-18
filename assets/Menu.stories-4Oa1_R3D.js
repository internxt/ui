import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-CA-sszD-.js";import{t as a}from"./jsx-runtime-D4cZ444P.js";import{t as o}from"./Menu-YrARSO9D.js";import{t as s}from"./menu-TpfA_SNR.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=t((()=>{r(),c=e(n(),1),s(),l=a(),i(),{useArgs:u}=__STORYBOOK_MODULE_PREVIEW_API__,d=(e,t)=>{let[,n]=u();return e({...t,args:{...t.allArgs,handleMenuClose:()=>n({...t.args,isOpen:!0})}})},f={title:`Navigation/Menu`,component:o,parameters:{layout:`centered`},decorators:[d],tags:[`autodocs`],argTypes:{handleMenuClose:{action:`closed`},genericEnterKey:{action:`genericEnterKey`}}},p=c.forwardRef(({size:e=20},t)=>l.jsx(`svg`,{ref:t,width:e,height:e,viewBox:`0 0 24 24`,fill:`currentColor`,children:l.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`})})),m=c.forwardRef(({size:e=20},t)=>l.jsx(`svg`,{ref:t,width:e,height:e,viewBox:`0 0 24 24`,fill:`red`,children:l.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`})})),h=c.forwardRef(({size:e=20},t)=>l.jsx(`svg`,{ref:t,width:e,height:e,viewBox:`0 0 24 24`,fill:`blue`,children:l.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`})})),g=c.forwardRef(({size:e=20},t)=>l.jsx(`svg`,{ref:t,width:e,height:e,viewBox:`0 0 24 24`,fill:`green`,children:l.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`})})),_={args:{item:{id:1,name:`Sample Item`},isOpen:!0,menu:[{name:`Title`,isTitle:()=>!0},{separator:!0},{name:`Option 1`,action:()=>alert(`Option 1 selected`)},{name:`Option 2`,disabled:()=>!0,action:()=>alert(`Option 2 selected`)},{name:`Option 3`,disabled:()=>!1,action:()=>alert(`Option 3 selected`)},{name:`Option 4`,action:()=>alert(`Option 4 selected`)}]}},v={args:{item:{id:1,name:`Sample Item`},isOpen:!0,menu:[{name:`Title`,isTitle:()=>!0},{separator:!0},{name:`Option 1`,action:()=>alert(`Option 1 selected`),icon:p},{name:`Option 2`,disabled:()=>!0,action:()=>alert(`Option 2 selected`),icon:m},{name:`Option 3`,disabled:()=>!1,action:()=>alert(`Option 3 selected`),icon:h},{name:`Option 4`,action:()=>alert(`Option 4 selected`),icon:g}]}},y=[`Default`,`WithIcons`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    item: { id: 1, name: 'Sample Item' },
    isOpen: true,
    menu: [
      { name: 'Title', isTitle: () => true },
      { separator: true },
      { name: 'Option 1', action: () => alert('Option 1 selected') },
      { name: 'Option 2', disabled: () => true, action: () => alert('Option 2 selected') },
      { name: 'Option 3', disabled: () => false, action: () => alert('Option 3 selected') },
      {
        name: 'Option 4',
        action: () => alert('Option 4 selected'),
      },
    ],
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    item: { id: 1, name: 'Sample Item' },
    isOpen: true,
    menu: [
      { name: 'Title', isTitle: () => true },
      { separator: true },
      { name: 'Option 1', action: () => alert('Option 1 selected'), icon: ExampleIconCurrent },
      { name: 'Option 2', disabled: () => true, action: () => alert('Option 2 selected'), icon: ExampleIconRed },
      { name: 'Option 3', disabled: () => false, action: () => alert('Option 3 selected'), icon: ExampleIconBlue },
      {
        name: 'Option 4',
        action: () => alert('Option 4 selected'),
        icon: ExampleIconGreen,
      },
    ],
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as Default,v as WithIcons,y as __namedExportsOrder,f as default};