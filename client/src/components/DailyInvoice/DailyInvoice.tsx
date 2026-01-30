import React, { useEffect, useState } from "react";
import Table from "../Table/Table.tsx";
import { motion } from 'framer-motion';
import { GetData } from "../../Common/GetData.tsx";

export default function DailyInvoice() {

       const [data, setData] = useState({
           data: [],
        headers: ["ID", "Product_Name", "Quantity", "Price", "Date","Total"],
        button: [
            { title: 'Export PDF', color: '#FE5C73' },
            // { title: '+ Add New Category', color: 'linear-gradient(107.38deg, #4C49ED 2.61%, #0A06F4 101.2%)' },
        ],
        Actions: [
            { title: 'Edit', color: '#16DBCC' },
            { title: 'Delete', color: '#FE5C73' },
        ],
        subCategory: [{ title: 'View', color: '#123288' },],
        TableName: ['Generate Invoice'],
        Search:false,
    });

    // const formatDate = (dateString) => {
    //     const date = new Date(dateString);
    //     return date.toLocaleDateString(); // Format as "MM/DD/YYYY"
    // };

    const formatDate = (date: string) => {
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2, '0'); // Ensures 2 digits
        const month = String(d.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const year = d.getFullYear();
        return `${day}/${month}/${year}`;
    };


      const fetchUserInfo = async () => {
            try {
                const apidata = await GetData("/receipts", {
                    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
                });

                setData((prevData: any) => ({
                    ...prevData,
                    data: Array.isArray(apidata)
                        ? apidata.flatMap(({ date, items }) => 
                            items.map((item: any) => ({
                                Date: formatDate(date), 
                                Product_Name: item?.product?.product_name || "N/A",
                                Quantity: item?.quantity || 0,
                                Price: item?.price || 0,
                                ID: item?._id || "N/A",
                                Total: (item?.quantity || 0) * (item?.price || 0), 
                            }))
                        )
                        : prevData.data, 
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
                initial={{ opacity: 0, scale: .5,}}
                animate={{ opacity: 1, scale: 1,}}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                }}
            >
                <Table data={data} />
            </motion.div>
        </>
    )
}