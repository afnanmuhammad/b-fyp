import React, { useEffect, useState } from "react";
import './Dashboard.css';
import iconOne from '../../assets/CardsData1.svg';
import iconTwo from '../../assets/CardsData2.svg';
import iconThree from '../../assets/CardsData3.svg';
import { motion } from 'framer-motion';
import { ActivityChart } from "./barChart.tsx";
import { GetData } from "../../Common/GetData.tsx";

export default function Daybook() {

    // let cardsData = [
    //     { title: 'Customers', numbers: 123, icon: iconOne },
    //     { title: 'Products', numbers: 123, icon: iconTwo },
    //     { title: 'Sales', numbers: 123, icon: iconThree },
    // ];

    const [cardsData, setCardsData] = useState([
        { title: 'Customers', numbers: 0, icon: iconThree },
        { title: 'Products', numbers: 0, icon: iconTwo },
        { title: 'Sales', numbers: 0, icon: iconOne },
    ]);


    const fetchUserInfo = async () => {
        try {
            const apidata = await GetData("/customers", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });
            const apidataforpro = await GetData("/products", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });

            const apidataforsale = await GetData("/receipts", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });

            setCardsData(prevData => [
                { ...prevData[0], numbers: apidata.length },
                { ...prevData[1], numbers: apidataforpro.length },
                { ...prevData[2], numbers: apidataforsale.length },
            ]);
        } catch (error) {
            console.error("Failed to fetch user info:", error);
        }


    };

    useEffect(() => {
        fetchUserInfo();
    }, []);



    return (
        <>
            <motion.div
                initial={{ opacity: 0, scale: .1, }}
                animate={{ opacity: 1, scale: 1, }}
                transition={{
                    duration: 1,
                    ease: "easeOut",
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                }}
            >
                <div className="cards">
                    {cardsData.map((item: any, index: any) => (
                        <div className="card" key={index}>
                            <span>
                                <p className="cardTitle">{item.title}</p>
                                <h1 className="cardNumber">{item.numbers}</h1>
                            </span>
                            <img src={item.icon} />
                        </div>
                    ))}
                </div>

                <div className="">
                    <ActivityChart />
                </div>

            </motion.div>
        </>
    )
}