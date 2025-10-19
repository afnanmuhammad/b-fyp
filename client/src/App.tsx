import React, { useEffect } from 'react';
import './App.css';
import Home from './Home/home.tsx';

function App() {

  useEffect(() => {
    // console.log(window.location.pathname)
  })

  return (
    <>
    <Home></Home>
    </>
  );
}

export default App;
