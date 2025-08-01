// \'use client';
// import { useEffect, useState } from 'react';

// export default function NestClient() {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     fetch('http://localhost:4000/hello')
//       .then((res) => res.json())
//       .then(setData);
//   }, []);

//   return (
//     <div>
//       <h2>Client-side Fetch</h2>
//       <pre>{JSON.stringify(data, null, 2)}</pre>
//     </div>
//   );
// }
