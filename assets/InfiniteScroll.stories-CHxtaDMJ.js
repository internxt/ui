import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-CA-sszD-.js";import{t as n}from"./jsx-runtime-D4cZ444P.js";import{n as r,t as i}from"./infiniteScroll-DtPVjxBx.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{i(),a=t(),o=n(),s={title:`Layout/InfiniteScroll`,component:r,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{handleNextPage:{action:`handleNextPage`},hasMoreItems:{control:`boolean`},loader:{control:`text`},scrollableTarget:{control:`text`}}},c=Array(10).fill(0).map((e,t)=>o.jsx(`div`,{style:{padding:`8px`,borderBottom:`1px solid #ccc`},children:`Loading item...`},t)),l=({hasMoreItems:e})=>{let[t,n]=a.useState(Array.from({length:10},(e,t)=>`Item loaded ${t+1}`));return o.jsx(`div`,{style:{height:`300px`,overflowY:`auto`,border:`1px solid #ccc`,padding:`8px`},children:o.jsx(r,{handleNextPage:()=>{setTimeout(()=>{n(e=>[...e,...Array.from({length:10},(t,n)=>`Item loaded ${e.length+n+1}`)])},1e3)},hasMoreItems:e,loader:c,children:t.map(e=>o.jsx(`div`,{style:{padding:`8px`,borderBottom:`1px solid #ccc`},children:e},e))})})},u={args:{hasMoreItems:!0},render:e=>o.jsx(l,{...e})},d={args:{hasMoreItems:!1},render:e=>o.jsx(l,{...e})},f=[`Default`,`NoMoreItems`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    hasMoreItems: true,
  },
  render: (args) => <InfiniteScrollWrapper {...args} />,
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    hasMoreItems: false,
  },
  render: (args) => <InfiniteScrollWrapper {...args} />,
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Default,d as NoMoreItems,f as __namedExportsOrder,s as default};