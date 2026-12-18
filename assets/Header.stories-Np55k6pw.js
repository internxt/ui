import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-D4cZ444P.js";import{n,t as r}from"./button-C6Cvx42Z.js";var i,a;function o(){return(o=e((()=>{i=t(),a=({leftContent:e,rightContent:t,className:n=``})=>i.jsxs(`header`,{className:`
        flex
        items-center
        justify-between
        ${n}
      `,children:[i.jsx(`div`,{className:`flex items-center space-x-4`,children:e}),i.jsx(`div`,{className:`flex items-center space-x-4`,children:t})]})})))()}function s(){return(s=e((()=>{o()})))()}var c,l,u,d,f,p;function m(){return(m=e((()=>{r(),s(),c=t(),l=`https://internxt.com/favicon.ico`,u={title:`Layout/Header`,component:a,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{className:{control:`text`}}},d={args:{leftContent:c.jsxs(`div`,{className:`flex items-center space-x-2 h-12 rounded-2xl border border-white/10 bg-black/50 p-2`,children:[c.jsx(`img`,{src:l,alt:`X Meet Logo`,className:`h-7 w-7`}),c.jsx(`span`,{className:`text-gray-400 font-semibold`,children:`Meet`}),c.jsx(`span`,{className:`text-xs text-yellow px-1 py-0.5 rounded bg-gray-800`,children:`BETA`})]}),rightContent:c.jsxs(`div`,{className:`flex space-x-2 flex-row`,children:[c.jsx(n,{variant:`primary`,className:`text-gray-300`,children:`Log in`}),c.jsx(n,{variant:`secondary`,className:`bg-blue-600`,children:`Sign up`})]}),className:`px-4 py-3`},parameters:{docs:{description:{story:`Header with logo, beta badge, and authentication buttons.`}}}},f={args:{className:`border-b p-4`,leftContent:c.jsxs(`div`,{className:`flex items-center space-x-4`,children:[c.jsx(`span`,{className:`text-xl font-bold text-gray-900`,children:`My App`}),c.jsxs(`nav`,{className:`hidden md:flex space-x-4`,children:[c.jsx(`a`,{href:`#`,className:`text-gray-600 hover:text-gray-900`,children:`Home`}),c.jsx(`a`,{href:`#`,className:`text-gray-600 hover:text-gray-900`,children:`Features`}),c.jsx(`a`,{href:`#`,className:`text-gray-600 hover:text-gray-900`,children:`Pricing`})]})]}),rightContent:c.jsxs(`div`,{className:`flex items-center space-x-4`,children:[c.jsx(n,{variant:`secondary`,className:`border-gray-300`,children:`Contact`}),c.jsx(n,{variant:`primary`,className:`bg-indigo-600`,children:`Get Started`})]})},parameters:{docs:{description:{story:`Alternative header style with different button styling.`}}}},p=[`TestHeader`,`CustomHeader`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    leftContent: (
      <div className="flex items-center space-x-2 h-12 rounded-2xl border border-white/10 bg-black/50 p-2">
        <img src={IMAGE_SRC} alt="X Meet Logo" className="h-7 w-7" />
        <span className="text-gray-400 font-semibold">Meet</span>
        <span className="text-xs text-yellow px-1 py-0.5 rounded bg-gray-800">BETA</span>
      </div>
    ),
    rightContent: (
      <div className="flex space-x-2 flex-row">
        <Button variant="primary" className="text-gray-300">
          Log in
        </Button>
        <Button variant="secondary" className="bg-blue-600">
          Sign up
        </Button>
      </div>
    ),
    className: 'px-4 py-3',
  },
  parameters: {
    docs: {
      description: {
        story: 'Header with logo, beta badge, and authentication buttons.',
      },
    },
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    className: 'border-b p-4',
    leftContent: (
      <div className="flex items-center space-x-4">
        <span className="text-xl font-bold text-gray-900">My App</span>
        <nav className="hidden md:flex space-x-4">
          <a href="#" className="text-gray-600 hover:text-gray-900">
            Home
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900">
            Features
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900">
            Pricing
          </a>
        </nav>
      </div>
    ),
    rightContent: (
      <div className="flex items-center space-x-4">
        <Button variant="secondary" className="border-gray-300">
          Contact
        </Button>
        <Button variant="primary" className="bg-indigo-600">
          Get Started
        </Button>
      </div>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'Alternative header style with different button styling.',
      },
    },
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as CustomHeader,d as TestHeader,p as __namedExportsOrder,u as default};