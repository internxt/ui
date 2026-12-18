import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-D4cZ444P.js";var n,r;function i(){return(i=e((()=>{n=t(),r=({children:e,className:t=``,id:r,dataCy:i})=>n.jsx(`div`,{id:r,"data-cy":i,className:`grid min-w-full auto-rows-min grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 ${t}`,children:e})})))()}function a(){return(a=e((()=>{i()})))()}var o,s,c,l;function u(){return(u=e((()=>{a(),o=t(),s={title:`Layout/Grid`,component:r,parameters:{layout:`padded`},tags:[`autodocs`],argTypes:{className:{control:`text`,description:`Custom CSS classes for the Grid container`}}},c={render:e=>o.jsx(r,{...e,children:Array.from({length:12}).map((e,t)=>o.jsxs(`div`,{className:`flex items-center justify-center rounded-lg bg-gray-10 p-6 text-sm font-medium text-gray-80 shadow-sm`,children:[`Grid Item `,t+1]},t))})},l=[`Default`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Grid {...args}>
      {Array.from({ length: 12 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center justify-center rounded-lg bg-gray-10 p-6 text-sm font-medium text-gray-80 shadow-sm"
        >
          Grid Item {index + 1}
        </div>
      ))}
    </Grid>
  ),
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Default,l as __namedExportsOrder,s as default};