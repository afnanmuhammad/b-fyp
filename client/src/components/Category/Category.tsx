import React, { useEffect, useState } from "react";
import Table from "../Table/Table.tsx";
import { motion } from 'framer-motion';
import { GetData } from "../../Common/GetData.tsx";

export default function Category() {

    const [data, setData] = useState({
        data: [],
        headers: ["ID", "Name", "Description", "Action", "Sub Category"],
        button: [
            { title: "+ Add New Category", color: "linear-gradient(107.38deg, #4C49ED 2.61%, #0A06F4 101.2%)" },
            { title: "Export PDF", color: "#FE5C73" },
        ],
        Actions: [
            { title: "Edit", color: "#16DBCC", width: "65px", height: "35px" },
            { title: "Delete", color: "#FE5C73", width: "65px", height: "35px" },
        ],
        subCategory: [{ title: "View", color: "#123288", width: "65px", height: "35px" }],
        TableName: ["List of Categories"],
        Search: true,
    });

      const getTitle = async (data: any) => {
            let buttontitle = localStorage.getItem("buttonTitle");
            if (buttontitle == 'Update') {
                try {
                    const formattedData = {
                        description: data.Description,
                        name: data.Name,
                    };
                    const response = await GetData(`/categories/${data.ID}`, {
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
                        description: data.Description,
                        name: data.Name,
                    };
                    const response = await GetData(`/categories`, {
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
                    const response = await GetData(`/categories/${data.ID}`, {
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
            const apidata = await GetData("/categories/all", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });

            setData((prevData: any) => ({
                ...prevData,
                data: Array.isArray(apidata)
                    ? apidata.map(({ name, _id, description }) => ({ Name: name, ID: _id, Description: description }))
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
                transition={{ duration: 1, ease: "easeOut", type: "spring", stiffness: 100, damping: 20, }}
            >
                <Table data={data} gettitle={getTitle} />
            </motion.div>
        </>
    )
}