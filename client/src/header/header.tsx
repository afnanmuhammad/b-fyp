import React from 'react';
import '../header/header.css';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import Profile from '../../assets/profile.jpeg';
import Tooltip from '@mui/material/Tooltip';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import sidelogo from '../assets/logoSideNav.svg';

export default function Header({ title, gettitle, navList }) {

    const [inputValue, setInputValue] = useState('');

    const [isModalOpen, setIsModalOpen] = useState(false);

    const [isModalOpenProfile, setisModalOpenProfile] = useState(false);

    const toggleModal = () => setIsModalOpen(!isModalOpen);

    const sendtitle: any = (data: any) => {
        gettitle(data);
    }

    const handleChange = (event: any) => {

        setInputValue(event.target.value);
        console.log(inputValue);
    };

    const handleMouseEnter = () => {
        setisModalOpenProfile(true);
    };

    const handleMouseLeave = () => {
        setisModalOpenProfile(false);
    };

    const onViewProfile = () => {
        alert('view');
    }

    const onLogout = () => {
        localStorage.removeItem("token");
        window.location.href = "/"; 
    }


    return (
        <>
            <div className='body'>
                <div className='Mobile'>
                    <div className='mobiletop'>
                        {/* <img src={menuIcon} onClick={toggleModal} className="menue-icon" alt="" /> */}
                        <MenuRoundedIcon className="menue-icon" onClick={toggleModal} />
                        <h1 className='routeName'>{title}</h1>
                        <span className='' onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}>
                            <img src={Profile} className="profile" alt=""></img>
                            {isModalOpenProfile && (
                                <div className="profile-modal">
                                    {/* <button onClick={onViewProfile} className="profile-option">
                                        View Profile
                                    </button> */}
                                    <button onClick={onLogout} className="profile-option">
                                        Logout
                                    </button>
                                </div>
                            )}
                        </span> 
                    </div>
                    {/* <span className='search'>
                        <SearchRoundedIcon className="Search-icon" />
                        <input
                            type="text"
                            className='inputSearch'
                            value={inputValue}
                            onChange={handleChange}
                            placeholder='Search for something'></input>
                    </span> */}
                </div>

                <div >
                    {/* Modal Overlay */}
                    {isModalOpen && (
                        <div className="modaloverlay" onClick={toggleModal}>
                            <div className="modal" onClick={(e) => e.stopPropagation()}>
                                <div className="bodySideNave" >
                                    <div className="logoo" onClick={toggleModal}>
                                              <img src={sidelogo} className="logoPi" alt="" 
                                              />
                                    </div>
                                    <div className="navlinklist" onClick={toggleModal}>
                                        {navList.map((route: any) => (
                                            <NavLink
                                                key={route.path}
                                                to={route.path}
                                                onClick={() => sendtitle(route.label)}
                                                className={({ isActive }) => (isActive ? 'active-link' : 'link')}
                                            >
                                                <span className="linkIcon">
                                                    <img src={route.icon} alt="" />
                                                </span>
                                                <span className="lable">
                                                    <Tooltip title={route.label} placement="right" enterDelay={800} leaveDelay={200}>
                                                        {route.label}
                                                    </Tooltip>
                                                </span>
                                            </NavLink>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                </div>

                <div className='headerBody laptop'>
                    <h1 className='routeName'>{title}</h1>
                    <div className='headerBody-Left'>
                        {/* <span className='search'>
                            <SearchRoundedIcon  className="Search-icon"/>
                            <input
                                type="text"
                                className='inputSearch'
                                value={inputValue}
                                onChange={handleChange}
                                placeholder='Search for something'></input>
                        </span> */}
                        {/* <span className='settings'>
                            <img src={setting} className="Setting-icon" alt=""></img>
                        </span>
                        <span className='notification'>
                            <img src={notification} className="notification-icon" alt=""></img>
                        </span> */}
                        <span className='' onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}>
                            <img src={Profile} className="profile" alt=""
                            ></img>
                            {isModalOpenProfile && (
                                <div className="profilemodal">
                                    {/* <button onClick={onViewProfile} className="profile-option">
                                        View Profile
                                    </button> */}
                                    <button onClick={onLogout} className="profile-option">
                                        Logout
                                    </button>
                                </div>
                            )}
                        </span>
                    </div>
                </div>
            </div>
        </>
    );
};


