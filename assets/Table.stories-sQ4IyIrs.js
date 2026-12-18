import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-CA-sszD-.js";import{t as n}from"./jsx-runtime-D4cZ444P.js";var r,i,a,o,s,c;function l(){return(l=e((()=>{t(),r=n(),i=({children:e,className:t,...n})=>r.jsx(`div`,{className:t,children:r.jsx(`table`,{className:`w-full`,...n,children:e})}),a=({children:e,className:t,...n})=>r.jsx(`thead`,{className:t,...n,children:e}),o=({children:e,className:t,...n})=>r.jsx(`tbody`,{className:t,...n,children:e}),s=({children:e,className:t,onClick:n,...i})=>r.jsx(`tr`,{onClick:n,className:t,...i,children:e}),c=({children:e,className:t,isHeader:n=!1,onClick:i,...a})=>r.jsx(n?`th`:`td`,{onClick:i,className:t,...a,children:e})})))()}var u,d,f,p,m;function h(){return(h=e((()=>{l(),u=n(),d=[{date:`February 6, 2024`,time:`4:41 PM`,memberName:`Daniel Dun`,memberEmail:`daniel@internxt.com`,activity:{action:`Signed in`,color:`text-green-600`},access:`Web`},{date:`February 6, 2024`,time:`4:41 PM`,memberName:`Steven S`,memberEmail:`stevens@internxt.com`,activity:{action:`Changed`,color:`text-orange-500`},access:`Web`},{date:`February 6, 2024`,time:`4:41 PM`,memberName:`Daniel Dun`,memberEmail:`daniel@internxt.com`,activity:{action:`Signed out`,color:`text-gray-400`},access:`Web`}],f={title:`Data Display/Table`,component:i},p={render:()=>u.jsxs(i,{children:[u.jsx(a,{children:u.jsxs(s,{children:[u.jsx(c,{isHeader:!0,children:`Date`}),u.jsx(c,{isHeader:!0,children:u.jsxs(`div`,{className:`flex flex-row gap-6`,children:[u.jsx(`div`,{className:`border border-gray-10`}),u.jsx(`p`,{children:`Name`})]})}),u.jsx(c,{isHeader:!0,children:u.jsxs(`div`,{className:`flex flex-row gap-6`,children:[u.jsx(`div`,{className:`border border-gray-10`}),u.jsx(`p`,{children:`Activity`})]})}),u.jsx(c,{isHeader:!0,children:u.jsxs(`div`,{className:`flex flex-row gap-6`,children:[u.jsx(`div`,{className:`border border-gray-10`}),u.jsx(`p`,{children:`Access`})]})})]})}),u.jsx(o,{children:d.map((e,t)=>u.jsxs(s,{children:[u.jsx(c,{isHeader:!0,children:e.date}),u.jsxs(c,{className:`pl-10`,children:[u.jsx(`div`,{children:e.memberName}),u.jsx(`div`,{className:`text-sm text-gray-50`,children:e.memberEmail})]}),u.jsx(c,{className:`pl-10`,children:u.jsx(`span`,{className:`${e.activity.color} font-medium`,children:e.activity.action})}),u.jsx(c,{className:`pl-10`,children:e.access})]},t))})]})},m=[`Default`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableCell isHeader>Date</TableCell>
          <TableCell isHeader>
            <div className="flex flex-row gap-6">
              <div className="border border-gray-10" />
              <p>Name</p>
            </div>
          </TableCell>
          <TableCell isHeader>
            <div className="flex flex-row gap-6">
              <div className="border border-gray-10" />
              <p>Activity</p>
            </div>
          </TableCell>
          <TableCell isHeader>
            <div className="flex flex-row gap-6">
              <div className="border border-gray-10" />
              <p>Access</p>
            </div>
          </TableCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {mockData.map((item, index) => (
          <TableRow key={index}>
            <TableCell isHeader>{item.date}</TableCell>
            <TableCell className="pl-10">
              <div>{item.memberName}</div>
              <div className="text-sm text-gray-50">{item.memberEmail}</div>
            </TableCell>
            <TableCell className="pl-10">
              <span className={\`\${item.activity.color} font-medium\`}>{item.activity.action}</span>
            </TableCell>
            <TableCell className="pl-10">{item.access}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Default,m as __namedExportsOrder,f as default};