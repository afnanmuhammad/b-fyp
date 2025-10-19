// import React, { useState } from "react";
// import './Login.css';
// import Logo from '../../assets/Framelogo.svg';
// import { useNavigate } from "react-router-dom";
// import { motion } from 'framer-motion';


// export default function Login() {

//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [error, setError] = useState('');
//     const navigate = useNavigate();

//     const handleSubmit = (e: any) => {
//         navigate('/Dashboard');
//         // alert('LOGIN');
//         e.preventDefault();


//         if (!email || !password) {
//             setError('Please fill in both fields');
//         } else {
//             setError('');
//             console.log('Logged in with:', { email, password });
//         }
//     };

//     return (
//         <>
//             <div className="mainDiv">
//                 {/* <div className="left"> */}
//                 <motion.div
//                     className="left"
//                     initial={{ x: +500, opacity: 0, scale: .1 }}
//                     animate={{ x: 0, opacity: 1, scale: 1 }}
//                     transition={{ duration: 1, }}
//                 >
//                     <div className="leftMain">
//                         <img src={Logo} className="logoLogin" />
//                     </div>
//                 </motion.div>
//                 {/* </div> */}

//                 {/* <div className="rightlogin"> */}
//                 <motion.div
//                     className="rightlogin"
//                     initial={{ x: -500, opacity: 0, scale: .1 }}
//                     animate={{ x: 0, opacity: 1, scale: 1 }}
//                     transition={{ duration: 1, }}
//                 >
//                     <div className="topforDesk"></div>
//                     <div className="moblieLoginlogoDiv">
//                         <img src={Logo} className="logoLoginmobile" />
//                     </div>
//                     <div className="loginRightMain">
//                         <h1 className="righth">LOGIN</h1>
//                         <form onSubmit={handleSubmit} className="form">
//                             <div style={{ marginBottom: '10px' }}>
//                                 <input
//                                     type="email"
//                                     id="email"
//                                     className="loginInput"
//                                     value={email}
//                                     onChange={(e) => setEmail(e.target.value)}
//                                     placeholder="Enter your email"
//                                 />
//                             </div>
//                             <div style={{ marginBottom: '10px' }}>
//                                 <input
//                                     type="password"
//                                     id="password"
//                                     className="loginInput"
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     placeholder="Enter your password"
//                                 />
//                             </div>
//                             {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
//                             <button type="submit" className="loginButton">
//                                 Login
//                             </button>
//                         </form>
//                     </div>
//                     <div className="footerforDesk"></div>
//                     </motion.div>
//                 {/* </div> */}

//                 <div className="mobileFooter"></div>
//             </div>
//         </>
//     )
// }




import React, { useState } from "react";
import './Login.css';
// import Logo from '../../assets/Framelogo.svg';
import Logo from '../../assets/Framelogo.svg';
import { useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Alert } from "@mui/material";
import { GetData } from "../../Common/GetData.tsx";

export default function Login() {
    const [open, setOpen] = useState(false);
    const [alertData, setalertData] = useState('');
    const [alertSgin, setalertSgin] = useState('');
    const [dialogTitle, setdialogTitle] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e: any) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!email || !password) {
            // setError('Please fill in both fields');
            setLoading(false);
            setalertSgin('error');
            setdialogTitle("Error");
            setalertData('Please fill in both fields');
            setOpen(true);
            return;
        }

        try {
            const response = await fetch("http://localhost:3005/api/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });
         
            const data = await response.json();

            if (response.ok) {
                console.log("Login successful:", data);
                localStorage.setItem("token", data.token);
                navigate('/Dashboard'); 
            } else {
                setalertSgin('error');
                setdialogTitle("Error");
                setalertData(data.message || "Invalid credentials");
                setOpen(true);
            }
        } catch (err) {
            setalertSgin('error');
            setdialogTitle("Error");
            setalertData("Something went wrong. Please try again.");
            setOpen(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="mainDiv">
                <motion.div
                    className="left"
                    initial={{ x: +500, opacity: 0, scale: .1 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                >
                    <div className="leftMain">
                        <img src={Logo} className="logoLogin" alt="Logo" />
                    </div>
                </motion.div>

                <motion.div
                    className="rightlogin"
                    initial={{ x: -500, opacity: 0, scale: .1 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                >
                    <div className="topforDesk"></div>
                    <div className="moblieLoginlogoDiv">
                        <img src={Logo} className="logoLoginmobile" alt="Logo" />
                    </div>
                    <div className="loginRightMain">
                        <h1 className="righth">LOGIN</h1>
                        <form onSubmit={handleLogin} className="form">
                            <div style={{ marginBottom: '10px' }}>
                                <input
                                    type="email"
                                    className="loginInput"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <input
                                    type="password"
                                    className="loginInput"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                />
                            </div>
                            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
                            <button type="submit" className="loginButton" disabled={loading}>
                                {loading ? "Logging in..." : "Login"}
                            </button>
                        </form>
                    </div>
                    <div className="footerforDesk"></div>
                </motion.div>

                <div className="mobileFooter"></div>

                <Dialog open={open} onClose={() => setOpen(false)}>
                    {/* <DialogTitle>Success</DialogTitle> */}
                    <DialogTitle>{dialogTitle}</DialogTitle>
                    <DialogContent>
                        <Alert severity={alertSgin}>{alertData}</Alert>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpen(false)} color="primary">
                            Close
                        </Button>
                    </DialogActions>
                </Dialog>
            </div>
        </>
    );
}
