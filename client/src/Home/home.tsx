// import React, { useEffect } from 'react';
// import { useState } from 'react';
// import './home.css';
// import Header from '../header/header.tsx';
// import SideNav from '../sideNav/sideNav.tsx';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { navList } from '../assets/navList.tsx';
// import Login from '../components/Login/Login.tsx';
// import Dashboard from '../components/Dashboard/Dashboard.tsx';
// import ViewKhaata from '../components/ViewKhaata/ViewKhaata.tsx';


// function Home() {

//   const [title, settitle] = useState();
//   // const [login, setlogin] = useState(false);

//   const gettitle = (data: any) => {
//     settitle(data);
//   }

//   useEffect(() => {
//     // console.log(window.location.pathname)
//   })

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         {navList.map((route) => (
//           <Route key={route.path} path={`${route.path}/*`}
//             element={
//               <div className="App">
//                 <nav className='navbar'>
//                   <SideNav navList={navList} gettitle={gettitle} />
//                 </nav>
//                 <div className='containt'>
//                   <Header title={title} gettitle={gettitle} navList={navList} />
//                   <main className='mainBody'>
//                     {route.element}
//                   </main>
//                 </div>
//               </div>
//             } />
//         ))}
//          <Route path={"/viewKhata"}
//             element={
//               <div className="App">
//                 <nav className='navbar'>
//                   <SideNav navList={navList} gettitle={gettitle} />
//                 </nav>
//                 <div className='containt'>
//                   <Header title={title} gettitle={gettitle} navList={navList} />
//                   <main className='mainBody'>
//                     <ViewKhaata gettitle={gettitle}/>
//                   </main>
//                 </div>
//               </div>
//             } />
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </Router>
//   );
// }

// export default Home;


import React, { useEffect, useState } from 'react';
import './home.css';
import Header from '../header/header.tsx';
import SideNav from '../sideNav/sideNav.tsx';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { navList } from '../assets/navList.tsx';
import Login from '../components/Login/Login.tsx';
import ViewKhaata from '../components/ViewKhaata/ViewKhaata.tsx';
import ProtectedRoute from '../Common/ProtectedRoute.tsx';

function Home() {
  const [title, setTitle] = useState("");

  const getTitle = (data: string) => {
    setTitle(data);
  };

  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />

        {/* Protected Routes */}
        {navList.map((route) => (
          <Route
            key={route.path}
            path={`${route.path}/*`}
            element={
              <ProtectedRoute
                element={
                  <div className="App">
                    <nav className="navbar">
                      <SideNav navList={navList} gettitle={getTitle} />
                    </nav>
                    <div className="containt">
                      <Header title={title} gettitle={getTitle} navList={navList} />
                      <main className="mainBody">{route.element}</main>
                    </div>
                  </div>
                }
              />
            }
          />
        ))}

        <Route
          path="/viewKhata"
          element={
            <ProtectedRoute
              element={
                <div className="App">
                  <nav className="navbar">
                    <SideNav navList={navList} gettitle={getTitle} />
                  </nav>
                  <div className="containt">
                    <Header title={title} gettitle={getTitle} navList={navList} />
                    <main className="mainBody">
                      <ViewKhaata gettitle={getTitle} />
                    </main>
                  </div>
                </div>
              }
            />
          }
        />

        {/* Redirect to login if route does not exist */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default Home;
