import React, { useEffect, useState } from "react";
import Table from "../Table/Table.tsx";
import { motion } from 'framer-motion';
import './PointOfSale.css';
import { useNavigate } from "react-router-dom";
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Alert } from "@mui/material";
import { GetData } from "../../Common/GetData.tsx";

export default function PointofSale() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const [data, setData] = useState({
        data: [],
        headers: ["Products", "Price", "Action",],
        button: [],
        Actions: [
            { title: 'Add to Cart', color: "#16DBCC", width: "120px", height: "35px" },
        ],
        TableName: ['Point of Sale'],
        Search: true,
    })

    const [customers, setCustomers] = useState([]);

    const [selectedCustomer, setSelectedCustomer] = useState("");

    const handleCustomerChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedValue = event.target.value;
        setSelectedCustomer(selectedValue);

        setCartItems(cartData);

        setTimeout(() => {
            // alert(selectedValue);
        }, 100);
    };

    const addNewCustomer = () => {
        navigate("/customers");
    };


    // cart 
    let cartData = []
    const [cartItems, setCartItems] = useState(cartData);

    const rowsPerPage = 4;
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(cartItems.length / rowsPerPage);

    const startIndex = (currentPage - 1) * rowsPerPage;
    let totalamount = [];
    const displayedItems = cartItems.slice(startIndex, startIndex + rowsPerPage);

    for (let i = 0; i < displayedItems.length; i++) {
        totalamount.push(displayedItems[i]?.quantity * displayedItems[i].unitPrice);
    }
    const totalAmount = totalamount.reduce((acc, curr) => acc + curr, 0);

    const clearCart = () => {
        setCartItems([]);
        setCurrentPage(1);
    };

    const [alertData, setalertData] = useState('');
    const [alertSgin, setalertSgin] = useState('');
    const [dialogTitle, setdialogTitle] = useState('');
    const transformData = (data: any) => {
        return {
            totalAmount: data.totalAmount, // Keep total amount
            items: data.items.map((item: any) => ({
                product: item._id, // Store product ID
                quantity: item.quantity, // Keep quantity
                price: item.Price // Keep price
            })),
            customer: data.customer // Keep customer ID
        };
    };
    const proceedToPay = () => {

        if (selectedCustomer !== null && selectedCustomer !== '') {

            let cartitemToSend = cartItems;
            let dataToSend = {
                "totalAmount": totalAmount,
                "items": cartitemToSend,
                "customer": selectedCustomer
            }
            dataToSend = transformData(dataToSend);

            const postData = async () => {
                try {
                  const response = await GetData("/receipts", {
                    method: "POST",
                    body: dataToSend,
                    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
                  });
              
                  console.log("API Response:", response);
                } catch (error) {
                  console.error("Error posting data:", error);
                }
              };
              
              // Trigger the function
              postData();

            // navigate("/viewKhata");
            setalertSgin('success');
            setdialogTitle("Success");
            setalertData('Products has been added to Customer Khaata');
            setCartItems([]);
            setOpen(true);
        } else {
            alert("Please Select Customer");
        }
    };

    const gettitle = (data: any) => {
        console.log("add", data);
        data.quantity = 1;
        data.unitPrice = data.Price;
        data.total = 10;
        data.product = data.Products;
        if (selectedCustomer !== null && selectedCustomer !== '') {

            setCartItems(prevCartItems => {
                const existingItem = prevCartItems.find(item => item.product === data.Products);

                if (existingItem) {
                    return prevCartItems.map(item =>
                        item.product === data.Products ? { ...item, quantity: item.quantity + 1 } : item
                    );
                } else {
                    cartData.push(data);
                    return [...prevCartItems, { ...data, Quantity: 1 }];
                }
            });

        } else {
            setalertSgin('error');
            setdialogTitle("Error");
            setalertData('Please Select Customer');
            setOpen(true);
        }
    }

    const fetchUserInfo = async () => {
        try {
            const apidata = await GetData("/products", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });

            setData((prevData: any) => ({
                ...prevData,
                data: Array.isArray(apidata)
                    ? apidata.map(({ product_name, price, _id }) => ({ Products: product_name, Price: price, _id: _id }))
                    : [],
            }));
        } catch (error) {
            console.error("Failed to fetch user info:", error);
        }
    };

    const customersformapi = async () => {
        try {
            const apidata = await GetData("/customers", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });
            // const namesArray = apidata.map((item:any) => item.name);
            const namesArray = apidata.map((item: any) => ({
                name: item.name,
                id: item._id
            }));
            setCustomers(namesArray);
        } catch (error) {
            console.error("Failed to fetch user info:", error);
        }
    };

    useEffect(() => {
        fetchUserInfo();
        customersformapi();
        setCartItems([]);
    }, []);

    const GetCustomerID = (id: any) => {
        console.log(id);
    }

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
                <div className="pointOfSaleMainDiv">
                    <Table data={data} gettitle={gettitle} />
                    <div className="cartDivMain">
                        <div className="cartSelectorDiv">
                            <h3 className="tableNameSelectCust">Select Customer</h3>
                            <select
                                className="w-50 px-1 py-1 rounded-full shadow-sm bg-white text-[#8BA3CB] focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                value={selectedCustomer}
                                onChange={handleCustomerChange}
                            >
                                <option value="" disabled>
                                    Please select a customer
                                </option>
                                {customers.map((customer, index) => (
                                    <option key={index} value={customer?.id} >
                                        {customer?.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="cartSelectorDiv">
                            <h3 className="tableNameSelectCust">Cart Summary</h3>
                            <button
                                className="tableButtonAddCust"
                                style={{ background: "linear-gradient(107.38deg, #4C49ED 2.61%, #0A06F4 101.2%)" }}
                                onClick={() => addNewCustomer()}
                            >
                                + Add New Customer
                            </button>
                        </div>

                        <div className="rounded-lg w-[500px] tableCart">
                            {/* Scrollable Table */}
                            <div className="overflow-auto max-h-64 border border-gray-300 rounded-md w-full">
                                <table className="w-full border-collapse min-w-max">
                                    <thead className="sticky top-0 bg-white shadow-md">
                                        <tr className="border-b border-gray-300 text-gray-500">
                                            <th className="text-left px-4 py-2">Products</th>
                                            <th className="text-left px-4 py-2">Quantity</th>
                                            <th className="text-left px-4 py-2">Unit Price</th>
                                            <th className="text-left px-4 py-2">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {displayedItems.length > 0 ? (
                                            displayedItems.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200">
                                                    <td className="px-4 py-2 text-gray-500">{item.product}</td>
                                                    <td className="px-4 py-2 text-gray-500">{item.quantity}</td>
                                                    <td className="px-4 py-2 text-gray-500">Rs {item.unitPrice}</td>
                                                    <td className="px-4 py-2 text-gray-500">Rs {item.quantity * item.unitPrice}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4" className="px-4 py-2 text-center font-semibold text-red-600 opacity-60">
                                                    your cart is empty now!
                                                </td>
                                            </tr>

                                        )}
                                    </tbody>

                                </table>
                            </div>

                            {/* Pagination Controls */}
                            <div className="flex justify-between items-center mt-2">
                                <button
                                    className={`px-3 py-1 rounded-md ${currentPage === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 text-white hover:bg-blue-600"
                                        }`}
                                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                >
                                    Previous
                                </button>
                                <span className="text-gray-600">Page {currentPage} of {totalPages}</span>
                                <button
                                    className={`px-3 py-1 rounded-md ${currentPage === totalPages ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 text-white hover:bg-blue-600"
                                        }`}
                                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                >
                                    Next
                                </button>
                            </div>

                            {/* Subtotal, Tax, Total */}
                            <div className="cartFooter">
                                <div className="mt-4 px-4 text-gray-600">
                                    {/* <p className="font-semibold">Sub Total: <span className="ml-2">{subtotal} Rs</span></p>
                                    <p className="font-semibold">Tax: <span className="ml-2">{tax.toFixed(2)} Rs</span></p> */}
                                    <p className="font-semibold text-lg">Total:<span className="ml-2">{totalAmount}</span></p>
                                </div>

                                <div className="mt-4 flex gap-2 flex-col">
                                    <button
                                        className={`px-4 py-2 rounded-md text-white ${cartItems.length === 0
                                            ? "bg-gray-400 cursor-not-allowed"
                                            : "bg-red-400 hover:bg-red-500"
                                            }`}
                                        onClick={clearCart}
                                    >
                                        Clear Cart
                                    </button>
                                    <button
                                        className={`px-4 py-2 rounded-md text-white ${cartItems.length === 0
                                            ? "bg-gray-400 cursor-not-allowed"
                                            : "bg-blue-700 hover:bg-blue-800"
                                            }`}
                                        onClick={proceedToPay}
                                        disabled={cartItems.length === 0}
                                    >
                                        Proceed to Payment
                                    </button>

                                </div>
                            </div>
                        </div>

                    </div>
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
                </div >

            </motion.div >
        </>
    )
}