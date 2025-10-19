import React, { useEffect, useState } from "react";
import Table from "../Table/Table.tsx";
import { motion } from 'framer-motion';
import { GetData } from "../../Common/GetData.tsx";

export default function Ledger() {


    const [data, setData] = useState({
        data: [],
        headers: ["ID", "Name", "Action",],
        button: [
            // { title: '+ Add New Sub-Category', color: 'linear-gradient(107.38deg, #4C49ED 2.61%, #0A06F4 101.2%)' },
            // { title: 'Export PDF', color: '#FE5C73' },
        ],
        Actions: [
            { title: 'View Khaata', color: '#16DBCC', width: "120px", height: "35px" },
        ],
        TableName: ['Khaata'],
        Search: true,
    });

    const fetchUserInfo = async () => {
        try {
            const apidata = await GetData("/customers", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });

            setData((prevData: any) => ({
                ...prevData,
                data: Array.isArray(apidata)
                    ? apidata.map(({ name, _id }) => ({ Name: name, ID: _id, }))
                    : [],
            }));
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
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                  duration: 0.1, // Reduced duration for a snappier effect
                  ease: "easeOut",
                  type: "spring",
                  stiffness: 200, // Increased stiffness for a faster bounce
                  damping: 15, // Lower damping for quicker settling
              }}
            >
                <Table data={data} />
            </motion.div>
        </>
    )
}