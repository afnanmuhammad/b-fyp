
import React, { useEffect, useState } from "react";
import Table from "../Table/Table.tsx";
import { motion } from 'framer-motion';
import { GetData } from "../../Common/GetData.tsx";

export default function Customers() {

    const [data, setData] = useState({
        data: [],
        headers: ["ID", "Name", "Address", "Email", "Contact", "Action"],
        button: [
            { title: '+ Add New Customers', color: 'linear-gradient(107.38deg, #4C49ED 2.61%, #0A06F4 101.2%)' },
        ],
        Actions: [
            { title: 'Edit', color: '#16DBCC', width: "65px", height: "35px" },
            { title: 'Delete', color: '#FE5C73', width: "65px", height: "35px" },
        ],
        subCategory: [{ title: 'View', color: '#123288' },],
        TableName: ['List of Customers'],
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
                    ? apidata.map(({ name, _id, address, phone, email }) => ({ Name: name, ID: _id, Address: address, Contact: phone, Email: email }))
                    : [],
            }));
        } catch (error) {
            console.error("Failed to fetch user info:", error);
        }
    };

    const getTitle = async (data: any) => {
        let buttontitle = localStorage.getItem("buttonTitle");
        if (buttontitle == 'Update') {
            try {
                const formattedData = {
                    address: data.Address,
                    phone: data.Contact,
                    email: data.Email,
                    name: data.Name
                };
                const response = await GetData(`/customers/${data.ID}`, {
                    method: "PUT",
                    body: formattedData,
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
                if (response) {
                    fetchUserInfo();
                }
                console.log("API Response:", response);
            } catch (error) {
                console.error("Failed to update title:", error);
            }
        }else  if (buttontitle == 'Submit'){
            try {
                const formattedData = {
                    address: data.Address,
                    phone: data.Contact,
                    email: data.Email,
                    name: data.Name,
                };
                const response = await GetData(`/customers`, {
                    method: "POST",
                    body: formattedData,
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
                if (response) {
                    fetchUserInfo();
                }
                console.log("API Response:", response);
            } catch (error) {
                console.error("Failed to update title:", error);
            }
        }
        else  if (buttontitle == 'Delete'){
            try {
                const response = await GetData(`/customers/${data.ID}`, {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
                if (response) {
                    fetchUserInfo();
                }
                console.log("API Response:", response);
            } catch (error) {
                console.error("Failed to update title:", error);
            }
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
                <Table data={data} gettitle={getTitle} />
            </motion.div>
        </>
    )
}