import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,N as n,P as r}from"./iframe-CA-sszD-.js";import{t as i}from"./jsx-runtime-D4cZ444P.js";import{n as a,t as o}from"./button-C6Cvx42Z.js";var s,c,l;function u(){return(u=e((()=>{s=t(),c=i(),l=({isOpen:e,onClose:t,children:n,className:r,disableBackdrop:i=!1})=>{let a=s.useRef(null),[o,l]=s.useState(e),[u,d]=s.useState(`opacity-0`),[f,p]=s.useState(`scale-95`);return s.useEffect(()=>{if(e){l(!0);let e=setTimeout(()=>{d(`opacity-100`),p(`scale-100`)},10);return()=>clearTimeout(e)}{d(`opacity-0`),p(`scale-95`);let e=setTimeout(()=>{l(!1)},150);return()=>clearTimeout(e)}},[e]),s.useEffect(()=>{let n=e=>{a.current&&!a.current.contains(e.target)&&t()};return e&&!i&&document.addEventListener(`mousedown`,n),()=>{document.removeEventListener(`mousedown`,n)}},[e,t,i]),o?c.jsxs(`div`,{className:`
      fixed 
      inset-0 
      z-50 
      flex 
      items-center 
      justify-center
      ${i?`pointer-events-none`:``}
    `,children:[!i&&c.jsx(`div`,{className:`
            fixed 
            inset-0 
            bg-black/50 
            backdrop-blur-sm 
            transition-opacity 
            duration-200
            ${u}
          `}),c.jsx(`div`,{ref:a,className:`
          relative
          flex
          bg-black/15
          border
          border-white/15
          rounded-[20px]
          backdrop-blur
          shadow-lg
          transition-all
          duration-200
          pointer-events-auto
          ${u}
          ${f}
          ${r}
        `,children:n})]}):null}})))()}function d(){return(d=e((()=>{u()})))()}var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),o(),d(),f=i(),r(),{useArgs:p}=__STORYBOOK_MODULE_PREVIEW_API__,m=(e,t)=>{let[{isOpen:n},r]=p();return f.jsxs(`div`,{className:`p-5`,children:[f.jsx(a,{onClick:()=>r({isOpen:!0}),className:`mb-4`,children:`Open Transparent Modal`}),e({...t,args:{...t.allArgs,isOpen:n,onClose:()=>r({isOpen:!1})}})]})},h={className:`min-w-[150px] space-y-4 rounded-[20px] p-7 bg-black/50 border border-white/15`},g={title:`Overlay/TransparentModal`,component:l,decorators:[m],tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`A transparent modal component with blur effect and modern glass design.`}}},args:{disableBackdrop:!1},argTypes:{isOpen:{control:`boolean`,description:`Controls the visibility of the modal`},disableBackdrop:{control:`boolean`,description:`Deactivates the backdrop`}}},_={args:{isOpen:!1,className:h.className},parameters:{docs:{description:{story:`Default transparent modal with Figma specifications.`}}},render:e=>f.jsx(l,{...e,children:f.jsxs(`div`,{className:`flex flex-col h-full text-white justify-between`,children:[f.jsx(`h2`,{className:`text-xl font-semibold`,children:`Modal Title`}),f.jsx(a,{onClick:e.onClose,className:`w-full bg-white/10 hover:bg-white/20 transition-colors`,children:`Close Modal`})]})})},v={args:{isOpen:!1,className:`p-4`},parameters:{docs:{description:{story:`Form example with Figma styling specifications.`}}},render:e=>f.jsx(l,{...e,children:f.jsxs(`div`,{className:`flex flex-col h-full text-white space-y-7`,children:[f.jsx(`h2`,{className:`text-xl font-semibold`,children:`Sign In`}),f.jsxs(`div`,{className:`flex-1 space-y-7`,children:[f.jsx(`input`,{type:`email`,placeholder:`Email`,className:`w-full p-2 rounded-lg bg-white/10 border border-white/15 focus:outline-none focus:border-white/30`}),f.jsx(`input`,{type:`password`,placeholder:`Password`,className:`w-full p-2 rounded-lg bg-white/10 border border-white/15 focus:outline-none focus:border-white/30`})]}),f.jsx(a,{onClick:e.onClose,className:`w-full bg-white/10 hover:bg-white/20 transition-colors`,children:`Sign In`})]})})},y={className:`h-[540px] rounded-[20px] p-7 bg-black/50 border border-white/15`},b={args:{isOpen:!1,className:y.className},parameters:{docs:{description:{story:`Meeting join example following Figma specs.`}}},render:e=>f.jsx(l,{...e,children:f.jsxs(`div`,{className:`flex flex-col h-full text-white space-y-4`,children:[f.jsx(`h2`,{className:`text-xl font-semibold`,children:`Join Meeting`}),f.jsx(`div`,{className:`flex-1 mt-7 space-y-7`,children:f.jsx(`input`,{type:`text`,placeholder:`Enter your name`,className:`w-full p-2 rounded-lg bg-white/10 border border-white/15 focus:outline-none focus:border-white/30`})}),f.jsx(a,{onClick:e.onClose,variant:`primary`,children:`Join Meeting`})]})})},x=[`Default`,`WithForm`,`MeetingJoin`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: false,
    className: baseModalStyles.className,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default transparent modal with Figma specifications.',
      },
    },
  },
  render: (args) => (
    <TransparentModal {...args}>
      <div className="flex flex-col h-full text-white justify-between">
        <h2 className="text-xl font-semibold">Modal Title</h2>
        <Button onClick={args.onClose} className="w-full bg-white/10 hover:bg-white/20 transition-colors">
          Close Modal
        </Button>
      </div>
    </TransparentModal>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: false,
    className: 'p-4',
  },
  parameters: {
    docs: {
      description: {
        story: 'Form example with Figma styling specifications.',
      },
    },
  },
  render: (args) => (
    <TransparentModal {...args}>
      <div className="flex flex-col h-full text-white space-y-7">
        <h2 className="text-xl font-semibold">Sign In</h2>
        <div className="flex-1 space-y-7">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 rounded-lg bg-white/10 border border-white/15 focus:outline-none focus:border-white/30"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 rounded-lg bg-white/10 border border-white/15 focus:outline-none focus:border-white/30"
          />
        </div>
        <Button onClick={args.onClose} className="w-full bg-white/10 hover:bg-white/20 transition-colors">
          Sign In
        </Button>
      </div>
    </TransparentModal>
  ),
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: false,
    className: meetModalStyles.className,
  },
  parameters: {
    docs: {
      description: {
        story: 'Meeting join example following Figma specs.',
      },
    },
  },
  render: (args) => (
    <TransparentModal {...args}>
      <div className="flex flex-col h-full text-white space-y-4">
        <h2 className="text-xl font-semibold">Join Meeting</h2>
        <div className="flex-1 mt-7 space-y-7">
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-2 rounded-lg bg-white/10 border border-white/15 focus:outline-none focus:border-white/30"
          />
        </div>
        <Button onClick={args.onClose} variant="primary">
          Join Meeting
        </Button>
      </div>
    </TransparentModal>
  ),
}`,...b.parameters?.docs?.source}}}})))()}S();export{_ as Default,b as MeetingJoin,v as WithForm,x as __namedExportsOrder,g as default};