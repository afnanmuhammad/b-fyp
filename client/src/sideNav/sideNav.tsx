import React, { useEffect } from "react";
import { useState } from "react";
import './sideNav.css';
import { NavLink, } from 'react-router-dom';
import Tooltip from '@mui/material/Tooltip';
import logoPic from '../assets/logoPic.svg';
import sidelogo from '../assets/logoSideNav.svg';

export default function SideNav({ navList, gettitle, }: any) {

  const sendtitle: any = (data: any) => {
    gettitle(data);
  }

  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const fixedTitle: any = () => {
    for (let i = 0; i < navList.length; i++) {
      if (window.location.pathname === navList[i].path) {
        gettitle(navList[i].label);
      }
    }
  }

  useEffect(() => {
    // alert(navbarMobile);
    fixedTitle();
  })

  return (
    <>
      <div className="bodySideNav">
        <div className="logo" onClick={toggleModal}>
          <img src={sidelogo} className="logoPic" alt="" 
          />
        </div>
        <div className="navlinklist">
          {navList.map((route: any, index:any) => (
            <>
           {/* {route.label!==null&& */}
              <NavLink
                key={index}
                to={route.path}
                onClick={() => sendtitle(route.label)}
                className={({ isActive }) => isActive ? 'active-link' : 'link'}
              >
                {/* <route.icon /> */}
                <span className="linkIcon">
                <img src={route.icon} alt="" />
                </span>
                <span className="lable">
                  <Tooltip title={route.label} placement="right" enterDelay={800} leaveDelay={200}>
                    {route.label}
                  </Tooltip>
                </span>
              </NavLink>
               {/* } */}
            </>
          ))}
        </div>
      </div>
    </>
  );
}