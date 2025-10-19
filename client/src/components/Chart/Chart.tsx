// import * as React from 'react';
// import { BarChart } from '@mui/x-charts/BarChart';

// const uData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
// const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
// const xLabels = [
//   'Page A',
//   'Page B',
//   'Page C',
//   'Page D',
//   'Page E',
//   'Page F',
//   'Page G',
// ];

// export default function Chart() {
//   return (
//     <BarChart
//       width={600}
//       height={400}
//       series={[
//         {
//           data: pData,
//           label: 'PV',
//           id: 'pvId',
//           color: '#4CAF50',
//           bar: { borderRadius: 10 },
//         },
//         {
//           data: uData,
//           label: 'UV',
//           id: 'uvId',
//           color: '#2196F3',
//           bar: { borderRadius: 10 }, 
//         },
//       ]}
//       xAxis={[
//         {
//           data: xLabels,
//           scaleType: 'band',
//           label: 'Pages',
//           tickSize: 10,
//           tickRotation: 45, 
//         },
//       ]}
//       yAxis={[
//         {
//           label: 'Values',
//           labelFontSize: 12,
//         },
//       ]} // Ensure yAxis is defined as an array
//       legend={{
//         position: 'top',
//       }}
//       margin={{ top: 50, bottom: 50, left: 50, right: 30 }}
//     />
//   );
// }


import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'Page A', uv: 4000, pv: 2400 },
  { name: 'Page B', uv: 3000, pv: 1398 },
  { name: 'Page C', uv: 2000, pv: 9800 },
  { name: 'Page D', uv: 2780, pv: 3908 },
  { name: 'Page E', uv: 1890, pv: 4800 },
  { name: 'Page F', uv: 2390, pv: 3800 },
  { name: 'Page G', uv: 3490, pv: 4300 },
];

export default function Chart() {
  return (
    <BarChart
      width={600}
      height={400}
      data={data}
      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
    >
      {/* <CartesianGrid  /> */}
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="pv" fill="#4CAF50" radius={[10, 10, 0, 0]} />
      <Bar dataKey="uv" fill="#2196F3" radius={[10, 10, 0, 0]} />
    </BarChart>
  );
}
