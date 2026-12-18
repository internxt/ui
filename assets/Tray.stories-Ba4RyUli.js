import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-CA-sszD-.js";import{t as r}from"./jsx-runtime-D4cZ444P.js";import{n as i,t as a}from"./infiniteScroll-DtPVjxBx.js";import{n as o,t as s}from"./MessageCheapSkeleton-B54fp6HU.js";import{n as c,t as l}from"./MessageCheap-C7N5gVR9.js";var u,d;function f(){return(f=e((()=>{a(),o(),c(),u=r(),d=({mails:e,selectedEmails:t=[],loading:n,checked:r,activeEmail:a,hasMoreItems:o=!1,emptyState:c,onMailSelected:d=()=>{},onMailChecked:f,onLoadMore:p=()=>{}})=>{let m=u.jsx(`div`,{className:`flex flex-col`,children:[,,,].fill(0).map((e,t)=>u.jsx(s,{},t))});return u.jsx(`div`,{className:`flex flex-col w-[400px] min-w-[200px] max-w-[400px] h-full`,children:u.jsx(`div`,{id:`tray-scroll-container`,className:`overflow-y-auto w-full h-full min-h-0`,children:n?u.jsx(u.Fragment,{children:Array(8).fill(0).map((e,t)=>u.jsx(`div`,{className:`flex flex-col gap-2`,children:u.jsx(s,{})},t))}):u.jsx(u.Fragment,{children:e.length===0?u.jsx(u.Fragment,{children:c}):u.jsx(i,{handleNextPage:p,hasMoreItems:o,loader:m,scrollableTarget:`tray-scroll-container`,children:e.map(e=>u.jsx(`div`,{className:`flex items-center w-full flex-col`,children:u.jsx(l,{email:{...e,from:e.from[0]},participants:e.from.map(e=>e.name),active:a===e.id,selected:r||t.includes(e.id),onClick:d,onSelect:f})},e.id))})})})})}})))()}var p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{t(),f(),p=r(),n(),{fn:m}=__STORYBOOK_MODULE_TEST__,h=[{id:`1`,from:[{name:`John Doe`,avatar:``}],subject:`Meeting tomorrow`,createdAt:`10:30 AM`,body:`Hi, just a reminder about our meeting tomorrow at 3pm.`,read:!1},{id:`2`,from:[{name:`Jane Smith`,avatar:``}],subject:`Project update`,createdAt:`9:15 AM`,body:`The project is progressing well. Here are the latest updates...`,read:!0},{id:`3`,from:[{name:`Mike Johnson`,avatar:``}],subject:`Invoice #1234`,createdAt:`Yesterday`,body:`Please find attached the invoice for last month services.`,read:!0},{id:`4`,from:[{name:`Sarah Wilson`,avatar:``}],subject:`Welcome to the team!`,createdAt:`Yesterday`,body:`We are excited to have you on board. Let me know if you need anything.`,read:!1},{id:`5`,from:[{name:`Tech Support`,avatar:``}],subject:`Your ticket has been resolved`,createdAt:`Feb 20`,body:`Your support ticket #5678 has been resolved. Please let us know if you have any questions.`,read:!0}],g={title:`Mail/Tray List`,component:d,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{loading:{control:`boolean`,description:`Shows skeleton loaders when true`},checked:{control:`boolean`,description:`Select all checkbox state`},activeEmail:{control:`text`,description:`ID of the currently active email`},hasMoreItems:{control:`boolean`,description:`Whether there are more items to load`}},args:{onMailSelected:m(),onLoadMore:m()}},_={args:{mails:h,selectedEmails:[],loading:!1,checked:!1,activeEmail:``,hasMoreItems:!1}},v={args:{mails:h,selectedEmails:[],loading:!1,checked:!1,activeEmail:`2`,hasMoreItems:!1}},y={args:{mails:h,selectedEmails:[`1`,`3`,`5`],loading:!1,checked:!1,activeEmail:``,hasMoreItems:!1}},b={args:{mails:h,selectedEmails:[`1`,`3`,`5`],loading:!1,checked:!0,activeEmail:``,hasMoreItems:!1}},x={args:{mails:h,selectedEmails:[],loading:!1,checked:!1,activeEmail:``,hasMoreItems:!0}},S={args:{mails:[],selectedEmails:[],loading:!0,checked:!1,activeEmail:``,hasMoreItems:!1}},C={args:{mails:[],selectedEmails:[],loading:!1,checked:!1,activeEmail:``,hasMoreItems:!1,emptyState:p.jsx(`div`,{className:`flex h-screen justify-center items-center`,children:`Empty state`})}},w=[`Default`,`WithActiveEmail`,`WithSelectedEmails`,`AllSelected`,`WithInfiniteScroll`,`Loading`,`Empty`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    mails: mockMails,
    selectedEmails: [],
    loading: false,
    checked: false,
    activeEmail: '',
    hasMoreItems: false,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    mails: mockMails,
    selectedEmails: [],
    loading: false,
    checked: false,
    activeEmail: '2',
    hasMoreItems: false,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    mails: mockMails,
    selectedEmails: ['1', '3', '5'],
    loading: false,
    checked: false,
    activeEmail: '',
    hasMoreItems: false,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    mails: mockMails,
    selectedEmails: ['1', '3', '5'],
    loading: false,
    checked: true,
    activeEmail: '',
    hasMoreItems: false,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    mails: mockMails,
    selectedEmails: [],
    loading: false,
    checked: false,
    activeEmail: '',
    hasMoreItems: true,
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    mails: [],
    selectedEmails: [],
    loading: true,
    checked: false,
    activeEmail: '',
    hasMoreItems: false,
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    mails: [],
    selectedEmails: [],
    loading: false,
    checked: false,
    activeEmail: '',
    hasMoreItems: false,
    emptyState: <div className="flex h-screen justify-center items-center">Empty state</div>,
  },
}`,...C.parameters?.docs?.source}}}})))()}T();export{b as AllSelected,_ as Default,C as Empty,S as Loading,v as WithActiveEmail,x as WithInfiniteScroll,y as WithSelectedEmails,w as __namedExportsOrder,g as default};