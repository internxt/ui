import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,N as n,P as r}from"./iframe-CA-sszD-.js";import{t as i}from"./jsx-runtime-D4cZ444P.js";import{n as a,t as o}from"./button-C6Cvx42Z.js";var s,c,l;function u(){return(u=e((()=>{s=t(),c=i(),l=({isOpen:e,onClose:t,children:n,maxWidth:r,className:i,width:a,preventClosing:o=!1,stopMouseDownPropagation:l=!1})=>{let u=s.useRef(null),[d,f]=s.useState(e),[p,m]=s.useState(`opacity-0`),[h,g]=s.useState(`scale-95`),_=()=>{let e=document.querySelectorAll(`[data-modal]`),n=e[e.length-1];u.current===n&&t()};return s.useEffect(()=>{if(e){let e=setTimeout(()=>{m(`opacity-100`),g(`scale-100`)},10);return f(!0),()=>clearTimeout(e)}{m(`opacity-0`),g(`scale-95`);let e=setTimeout(()=>{f(!1)},150);return()=>clearTimeout(e)}},[e]),s.useEffect(()=>{let t=e=>{let t=u.current;t&&!e.composedPath().includes(t)&&!o&&(e.preventDefault(),_())};return e&&document.addEventListener(`mousedown`,t),()=>{document.removeEventListener(`mousedown`,t)}},[e,t,o]),s.useEffect(()=>{let t=e=>{e.key===`Escape`&&!o&&(e.preventDefault(),_())};return e&&window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`keydown`,t)}},[e,t,o]),c.jsx(c.Fragment,{children:d&&c.jsxs(`div`,{className:`m-0`,onMouseDown:e=>{l&&e.stopPropagation()},role:`dialog`,"aria-modal":`true`,children:[c.jsx(`div`,{className:`
              fixed
              min-h-full
              inset-0
              z-[9999]
              bg-highlight/40
              transition-opacity
              duration-150
              ease-out
              ${p}
              pointer-events-none           
            `}),c.jsx(`div`,{className:`
              fixed
              inset-0
              z-[9999]
              flex
              min-h-full
              items-center
              justify-center
              transition-opacity
              duration-150
              ease-out
              overflow-y-auto
              ${p}
              ${h}
            `,children:c.jsx(`section`,{"data-testid":`ModalContent`,ref:u,"data-modal":!0,className:`
                ${a??`w-full`}
                ${r??`max-w-lg`}
                ${i??`p-5`}
                text-gray-100
                rounded-2xl
                bg-surface
                shadow-subtle-hard
                transform
                transition-all
                duration-150
                ease-out
                ${p}
                ${h}
              `,children:n})})]})})}})))()}function d(){return(d=e((()=>{u()})))()}var f,p,m,h,g,_;function v(){return(v=e((()=>{n(),d(),o(),f=i(),r(),{useArgs:p}=__STORYBOOK_MODULE_PREVIEW_API__,m=(e,t)=>{let[{isOpen:n},r]=p();return f.jsxs(`div`,{style:{padding:`20px`},children:[f.jsx(a,{onClick:()=>r({isOpen:!0}),className:`mb-4 bg-blue-600 text-white rounded px-4 py-2`,children:`Show modal`}),e({...t,args:{...t.allArgs,isOpen:n,onClose:()=>r({isOpen:!1})}})]})},h={title:`Overlay/Modal`,component:l,decorators:[m],tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{isOpen:{control:`boolean`},maxWidth:{control:`text`},width:{control:`text`},className:{control:`text`},preventClosing:{control:`boolean`}}},g={args:{isOpen:!1,maxWidth:`max-w-sm`,width:`w-full`,className:`p-5`,preventClosing:!1},parameters:{docs:{description:{story:`A modal with default settings and general styling.`}}},render:e=>f.jsx(l,{...e,children:f.jsxs(`div`,{className:`text-center`,children:[f.jsx(`h2`,{className:`text-lg font-semibold`,children:`Title`}),f.jsx(`p`,{className:`mt-2`,children:`This is an example.`}),f.jsx(a,{className:`mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700`,onClick:e.onClose,children:`Close`})]})})},_=[`ModalExample`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: false,
    maxWidth: 'max-w-sm',
    width: 'w-full',
    className: 'p-5',
    preventClosing: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'A modal with default settings and general styling.',
      },
    },
  },
  render: (args) => (
    <Modal {...args}>
      <div className="text-center">
        <h2 className="text-lg font-semibold">Title</h2>
        <p className="mt-2">This is an example.</p>

        <Button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={args.onClose}>
          Close
        </Button>
      </div>
    </Modal>
  ),
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ModalExample,_ as __namedExportsOrder,h as default};