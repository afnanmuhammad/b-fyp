import React, { useEffect, useState } from "react";
import Table from "../Table/Table.tsx";
import { motion } from 'framer-motion';
import { useNavigate } from "react-router-dom";

export default function ViewKhaata({ gettitle }) {
    const navigate = useNavigate();
    let dataArry:any=[];
    let customerKhaata:any={};
    const [data, setData] = useState({
        data: [],
        headers: ["Products", "Quantity", "Unit_Price", "Total",],
        button: [
            { title: 'Export PDF', color: '#FE5C73' },
        ],
        Actions: [
            { title: 'Edit', color: '#16DBCC' },
            { title: 'Delete', color: '#FE5C73' },
        ],
        subCategory: [{ title: 'View', color: '#123288' },],
        TableName: ""
        // Search:true,
    });

    useEffect(() => {
        customerKhaata = JSON.parse(localStorage.getItem("selected_receipt") || "{}");

        setData((prevData:any)=>({
            ...prevData,TableName:'Customer Name :'+customerKhaata?.customer?.name,
        }));
        dataArry=[];
        dataArry.push(customerKhaata);

        setData((prevData: any) => ({
            ...prevData,
            data: Array.isArray(dataArry)
                ? dataArry.flatMap(({ items }) =>
                      items?.map((item:any) => ({
                          Products: item?.product?.product_name,
                          Quantity: item?.quantity,
                          Unit_Price: item?.price,
                          Total: item?.quantity * item?.price,
                      }))
                  )
                : [],
        }));
        gettitle("View Khaata");
    }, [])


    return (
        <>
            <motion.div
                initial={{ opacity: 0, scale: .5, }}
                animate={{ opacity: 1, scale: 1, }}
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