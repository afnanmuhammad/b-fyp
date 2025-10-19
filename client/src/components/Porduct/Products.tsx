import React, { useEffect, useState } from "react";
import Table from "../Table/Table.tsx";
import { motion } from 'framer-motion';
import { GetData } from "../../Common/GetData.tsx";

export default function Products() {

    const [data, setData] = useState({
        data: [],
        headers: ["ID", "Name", "Price", "Quantity", "Category", "Action"],
        button: [
            { title: '+ Add New Products', color: 'linear-gradient(107.38deg, #4C49ED 2.61%, #0A06F4 101.2%)' },
        ],
        Actions: [
            { title: 'Edit', color: '#16DBCC', width: "65px", height: "35px" },
            { title: 'Delete', color: '#FE5C73', width: "65px", height: "35px" },
        ],
        subCategory: [{ title: 'View', color: '#123288' },],
        TableName: ['List of Products'],
        Search: true,
    });

    const getTitle = async (data: any) => {
        let buttontitle = localStorage.getItem("buttonTitle");
        if (buttontitle == 'Update') {
            try {
                const formattedData = {
                    subcategory_id: data.Category,
                    quantity_in_stock: data.Quantity,
                    price: data.Price,
                    product_name: data.Name,
                };
                const response = await GetData(`/products/${data.ID}`, {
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
                    subcategory_id: data.Category,
                    quantity_in_stock: data.Quantity,
                    price: data.Price,
                    product_name: data.Name,
                };
                const response = await GetData(`/products`, {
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
                const response = await GetData(`/products/${data.ID}`, {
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
            const apidata = await GetData("/products", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });

            setData((prevData: any) => ({
                ...prevData,
                data: Array.isArray(apidata)
                    ? apidata.map(({ product_name, _id, subcategory_id, quantity_in_stock, price }) => ({ Name: product_name, ID: _id, Category: subcategory_id?.category?.name, Quantity: quantity_in_stock, Price: price }))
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