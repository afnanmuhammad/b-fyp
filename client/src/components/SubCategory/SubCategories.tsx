import React, { useEffect, useState } from "react";
import Table from "../Table/Table.tsx";
import { motion } from 'framer-motion';
import { GetData } from "../../Common/GetData.tsx";

export default function SubCategories() {

    const [data, setData] = useState({
        data: [],
        headers: ["ID", "Name", "Category", "Action",],
        button: [
            { title: '+ Add New Sub-Category', color: 'linear-gradient(107.38deg, #4C49ED 2.61%, #0A06F4 101.2%)' },
            { title: 'Export PDF', color: '#FE5C73' },
        ],
        Actions: [
            { title: 'Edit', color: '#16DBCC', width: "65px", height: "35px" },
            { title: 'Delete', color: '#FE5C73', width: "65px", height: "35px" },
        ],
        subCategory: [{ title: 'View', color: '#123288' },],
        TableName: ['List of Sub-Categories'],
        Search: true,
    })

    const getTitle = async (data: any) => {
        let buttontitle = localStorage.getItem("buttonTitle");
        if (buttontitle == 'Update') {
            try {
                const formattedData = {
                    category: data.Category,
                    name: data.Name,
                };
                const response = await GetData(`/subcategories/${data.ID}`, {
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
        } else if (buttontitle == 'Submit') {
            try {
                const formattedData = {
                    category: data.Category,
                    name: data.Name,

                };
                const response = await GetData(`/subcategories`, {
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
        else if (buttontitle == 'Delete') {
            try {
                const response = await GetData(`/subcategories/${data.ID}`, {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
                // if (response) {
                fetchUserInfo();
                // }
                console.log("API Response:", response);
            } catch (error) {
                console.error("Failed to update title:", error);
            }
        }
    };

    const fetchUserInfo = async () => {
        try {
            const apidata = await GetData("/subcategories", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });

            setData((prevData: any) => ({
                ...prevData,
                data: Array.isArray(apidata)
                    ? apidata.map(({ name, _id, category }) => ({ Name: name, ID: _id, Category: category?.name }))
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
                <Table data={data} gettitle={getTitle} />
            </motion.div>
        </>
    )
}