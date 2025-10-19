
import React, { useEffect, useMemo, useState } from "react";
import "./table.css";
import Tooltip from "@mui/material/Tooltip";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TablePagination from "@mui/material/TablePagination";
import { jsPDF } from "jspdf";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import "jspdf-autotable";
import { motion } from 'framer-motion';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Alert } from "@mui/material";
import { GetData } from "../../Common/GetData.tsx";
import { List, ListItem, ListItemButton, ListItemText } from "@mui/material";


const trimValue = (value: any, maxLength: number = 5): string => {
    const valueString = value == null ? "" : String(value);
    return valueString.length > maxLength
        ? valueString.slice(0, maxLength) + "..."
        : valueString;
};


export default function Table({ data, gettitle = (data: any) => { } }) {
    const [check, setCheck] = useState(false)
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(25);
    const [openModal, setOpenModal] = useState(false);
    const [formButton, setFormButton] = useState('');
    const [selectedRow, setSelectedRow] = useState(null);

    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    const [datas, setdatas] = useState(data.data);

    const [formData, setFormData] = useState(
        data.headers.reduce((acc: any, header: string) => {
            if (header !== "Actions" && header !== "Sub Category") {
                acc[header] = "";
            }
            return acc;
        }, {})
    );


    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
        setPage(0);
    };

    const handleChangePage = (
        event: React.MouseEvent<HTMLButtonElement> | null,
        newPage: number
    ) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };


    const generatePDF = () => {
        const doc = new jsPDF();

        const headingText = `${data.TableName}`;
        const pageWidt = doc.internal.pageSize.width;
        const pageHeigh = doc.internal.pageSize.height;
        const textWidt = doc.getStringUnitWidth(headingText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
        const x1 = (pageWidt - textWidt) / 2;
        const y1 = 10;

        doc.text(headingText, x1, y1);

        const filteredHeaders = data.headers.filter((header: any) => header !== "Action" && header !== "Sub Category");

        const rows = paginatedData.map((row: any) =>
            filteredHeaders.map((header: any) => row[header] || "")
        );

        doc.autoTable({
            head: [filteredHeaders],
            body: rows,
            theme: 'grid',
            styles: {
                fontSize: 10,
                cellPadding: 3,
                font: 'helvetica',
                overflow: 'linebreak',
            },
            headStyles: {
                fillColor: [22, 160, 133],
                textColor: [255, 255, 255],
                fontStyle: 'bold',
            },
            bodyStyles: {
                fillColor: [255, 255, 255],
                textColor: [0, 0, 0],
            },
            margin: { top: 20 },
        });

        const customText = "Project Developed By KASHIF UR REHMAN";
        const pageWidth = doc.internal.pageSize.width;
        const pageHeight = doc.internal.pageSize.height;
        const textWidth = doc.getStringUnitWidth(customText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
        const x = pageWidth - textWidth - 10;
        const y = pageHeight - 10;


        doc.text(customText, x, y);
        doc.save(`${data.TableName}.pdf`);
        setalertSgin('success');
        setdialogTitle("");
        setalertData('Create PDF Successfully');
        setOpen(true);
    };

    const handleButtonClick = (header: any) => {
        if (header.title === "Export PDF") {
            generatePDF();
        } else {
            if (data.TableName == "List of Products") {
                if (data.headers.includes("Category")) {
                    fetchSubCategories();
                }
            } else if (data.headers.includes("Category")) {
                fetchCategories();
            }
            setFormButton("Submit");
            let button = "Submit"
            localStorage.setItem("buttonTitle", button);
            setOpenModal(true);
            setFormData('');
        }
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev: any) => ({ ...prev, [field]: value }));
    };

    const [alertData, setalertData] = useState('');
    const [alertSgin, setalertSgin] = useState('');
    const [dialogTitle, setdialogTitle] = useState('');

    const handleFormSubmit = () => {

        setOpenModal(false);
        if (formData.hasOwnProperty('ID') || formData.hasOwnProperty('Action') || formData.hasOwnProperty('Sub Category')) {
            delete formData.Action;
        };
        console.log(formData);
        gettitle(formData);
    };

    const [categories, setCategories] = useState([]);

    const fetchCategories = async () => {
        try {
            const apidata = await GetData("/categories/all", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });
            setCategories(apidata); // Store categories
        } catch (error) {
            console.error("Failed to fetch categories:", error);
        }
    };

    const fetchSubCategories = async () => {
        try {
            const apidata = await GetData("/subcategories", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });
            setCategories(apidata); // Store categories
        } catch (error) {
            console.error("Failed to fetch categories:", error);
        }
    };



    const handleViewButtonClick = (row: any, item: any) => {
        if (data.TableName == "List of Products") {
            // alert('call');
            if (data.headers.includes("Category")) {
                fetchSubCategories();
            }
        } else if (data.headers.includes("Category")) {
            fetchCategories();
        }

        if (item.title == "Edit") {
            setFormData(
                data.headers.reduce((acc: any, header: string) => {
                    if (header !== "Action" && header !== "Sub Category") {
                        acc[header] = row[header] || "";
                    }
                    return acc;
                }, {})
            );
            setSelectedRow(row);
            setFormButton("Update");
            let button = "Update"
            localStorage.setItem("buttonTitle", button);
            setOpenModal(true);
        } else if (item.title == "View") {
            setFormData(
                data.headers.reduce((acc: any, header: string) => {
                    if (header !== "Action" && header !== "Sub Category") {
                        acc[header] = row[header] || "";
                    }
                    return acc;
                }, {})
            );
            setSelectedRow(row);
            setFormButton("Close");
            let button = "View"
            localStorage.setItem("buttonTitle", button);
            setOpenModal(true);
        }

    };

    const AddToCart = (row: any) => {
        return gettitle(row);
    };


    const handleAction = (row: any, item: any) => {
        if (item.title === "View Khaata") {
            fetchDataById(row.ID);
        }
        else {
            let button = "Delete";
            localStorage.setItem("buttonTitle", button);
            setalertSgin('error');
            setdialogTitle("");
            setalertData('Delete Successfully');
            setOpen(true);
            setTimeout(() => {
                gettitle(row);
            }, 100);

        }
    };

    const fetchDataById = async (id: string | number) => {
        try {
            const data = await GetData(`/receipts/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });
            if (data.length > 0) {
                setReceipts(data);
                setOpendate(true);
            } else {
                setalertSgin('error');
                setdialogTitle("");
                setalertData('Data not found');
                setOpen(true);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };
    const [opendate, setOpendate] = useState(false);
    const [receipts, setReceipts] = useState([]);


    const formatDate = (dateString: any) => {
        const date = new Date(dateString);
        return date.toLocaleDateString(); // Format as "MM/DD/YYYY"
    };

    const handleReceiptClick = (receipt: any) => {
        localStorage.setItem("selected_receipt", JSON.stringify(receipt));
        setOpen(false);
        setTimeout(() => {
            navigate('/viewKhata');
        }, 100);
    };

    const filteredData = useMemo(() => {
        return data.data.filter((row: any) => {
            if (data.Search === false) {
                const rowDate = new Date(row.Date);
                // const rowDate = parseDate(row.Date); 
                const start = startDate ? new Date(startDate) : null;
                const end = endDate ? new Date(endDate) : null;
                if (start && rowDate < start) return false;
                if (end && rowDate > end) return false;
                return true;
            } else {
                return data.headers?.some((header: any) =>
                    row[header]?.toString().toLowerCase().includes(inputValue.toLowerCase())
                );
            }
        });
    }, [datas, startDate, endDate, inputValue, data.data, data.TableName]);

    const paginatedData = filteredData.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );


    // console.log("table data",data.data)

    //    useEffect(() => {
    //        console.log(data.data);
    //        if(data?.data?.length>0){
    //          setCheck(true)
    //        }
    //     }, []);
    return (
        <div className="table-container">

            <Dialog open={opendate} onClose={() => setOpendate(false)}>
                <DialogTitle>Customer Receipts
                    <br /> Please Select Date
                </DialogTitle>
                <DialogContent>
                    <List>
                        {receipts.map((receipt) => (
                            <ListItem key={receipt._id}>
                                <ListItemButton onClick={() => handleReceiptClick(receipt)}>
                                    <ListItemText primary={`Total: $${receipt.totalAmount}`} secondary={`Date: ${formatDate(receipt.createdAt)}`} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </DialogContent>
            </Dialog>

            <header className="tableHeader">
                {data.button.map((header: any, index: any) => (
                    <button
                        key={index}
                        className="tableButton"
                        style={{ background: header.color }}
                        onClick={() => handleButtonClick(header)}
                    >
                        {header.title}
                    </button>
                ))}
            </header>

            <div className="tableNameDiv">
                <h1 className="tableName">{data.TableName}</h1>

                {data.Search === false && (


                    <span className="searchDate">

                        <div className="relative flex items-center gap-2 z-20">
                            <FaRegCalendarAlt className="text-blue-500" />
                            <DatePicker
                                selected={startDate}
                                onChange={(date: any) => setStartDate(date)}
                                selectsStart
                                startDate={startDate}
                                endDate={endDate}
                                placeholderText="From"
                                //  dateFormat="dd/MM/yyyy"
                                className="outline-none bg-transparent text-blue-500 cursor-pointer"
                            />
                        </div>
                        {/* To Date Picker */}
                        <div className="relative flex items-center gap-2 z-20 mr-10">
                            <FaRegCalendarAlt className="text-blue-500" />
                            <DatePicker
                                selected={endDate}
                                onChange={(date: any) => setEndDate(date)}
                                selectsEnd
                                startDate={startDate}
                                endDate={endDate}
                                placeholderText="To"
                                //  dateFormat="dd/MM/yyyy"
                                className="outline-none bg-transparent text-blue-500 cursor-pointer"
                            />
                        </div>

                    </span>

                )}

                {data.Search === true && (
                    <span className="search">
                        <SearchRoundedIcon className="Search-icon" />
                        <input
                            type="text"
                            className="inputSearch"
                            value={inputValue}
                            onChange={handleSearchChange}
                            placeholder="Search for something"
                        />
                    </span>
                )}

            </div>

            <div
                className="overflow-y-auto scrollbar-thin"
                id="container"
                style={{
                    borderRadius: '10px',
                    WebkitOverflowScrolling: "touch",
                }}
            >
                <table className="customtable overflow-x-auto">
                    <thead className="tableHaed">
                        <tr>
                            {data?.headers?.map((header: any, index: any) => (
                                <motion.th
                                    initial={{ y: -20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    key={index}
                                    className={
                                        header.toLowerCase() === "action" ||
                                            header.toLowerCase() === "sub category"
                                            ? "specialheader"
                                            : "tableHeading"
                                    }
                                >
                                    {header.replace(/_/g, ' ')}

                                </motion.th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="tablebodyscroll">
                        {
                            paginatedData && paginatedData.length > 0 ? (
                                paginatedData?.map((row: any, rowIndex: any) => (
                                    <motion.tr
                                        initial={{ y: -20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: rowIndex * 0.25 }}
                                        key={rowIndex}

                                        style={{ border: "solid #F2F4F7 1px" }}>
                                        {data.headers.map((header: any, colIndex: any) => (
                                            <td key={colIndex}>
                                                {header === "Action" ? (
                                                    <div className="actionButtonDiv">
                                                        {data.Actions.map((item: any, index: any) => (
                                                            <button
                                                                className="actionButton"
                                                                onClick={() => {
                                                                    if (item.title === "Edit") handleViewButtonClick(row, item);
                                                                    else if (item.title === "Add to Cart") AddToCart(row);
                                                                    else handleAction(row, item);
                                                                }}
                                                                style={{
                                                                    color: item.color,
                                                                    height: `${item.height}`,
                                                                    width: `${item.width}`,
                                                                    border: `1px solid ${item.color}`,
                                                                }}
                                                                key={index}
                                                            >
                                                                {item.title}
                                                            </button>
                                                        ))}
                                                    </div>
                                                ) : header === "Sub Category" ? (
                                                    <div className="actionButtonDiv">
                                                        {data.subCategory.map((item: any, index: any) => (
                                                            <button
                                                                className="actionButton"
                                                                onClick={() => handleViewButtonClick(row, item)}
                                                                style={{
                                                                    color: item.color,
                                                                    height: `${item.height}`,
                                                                    width: `${item.width}`,
                                                                    border: `1px solid ${item.color}`,
                                                                }}
                                                                key={index}
                                                            >
                                                                {item.title}
                                                            </button>
                                                        ))}
                                                    </div>
                                                ) :
                                                    header === "ID" ? (
                                                        <div className="tableDatadiv">
                                                            <p className="tableData">{rowIndex + 1}</p>
                                                        </div>
                                                    )
                                                        : header === "Date" ? (
                                                            <p className="tableData">
                                                                {row[header]} <br />
                                                                <span className={`text-gray-400 text-[12px] opacity-100 font-light transition-opacity`}>
                                                                    MM/DD/YYYY
                                                                </span>
                                                            </p>
                                                        ) : (
                                                            <div className="tableDatadiv">
                                                                {String(row[header]).length > 20 ? (
                                                                    <Tooltip
                                                                        title={
                                                                            <div style={{ padding: "2px", borderRadius: "4px" }}>
                                                                                <ul
                                                                                    style={{
                                                                                        margin: 0,
                                                                                        padding: 0,
                                                                                        listStyleType: "none",
                                                                                    }}
                                                                                >
                                                                                    {String(row[header])}
                                                                                </ul>
                                                                            </div>
                                                                        }
                                                                        placement="top"
                                                                        enterDelay={200}
                                                                        leaveDelay={200}
                                                                        arrow
                                                                    >
                                                                        <p className="tableData">
                                                                            {trimValue(row[header], 20)}
                                                                        </p>
                                                                    </Tooltip>
                                                                ) : (
                                                                    <p className="tableData">

                                                                        {row[header]}
                                                                    </p>
                                                                )}

                                                            </div>
                                                        )}
                                            </td>
                                        ))}
                                    </motion.tr>
                                ))
                            ) : (
                                <div className="DatanotFound">Data not found</div>
                            )
                        }
                    </tbody>
                </table>
            </div>

            <TablePagination
                component="div"
                count={filteredData.length}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                rowsPerPageOptions={[25, 50, 75, 100]}
                labelDisplayedRows={({ from, to, count }) => (
                    <span className="custom-pagination-numbers">
                        {`${from}-${to} of ${count}`}
                    </span>
                )}
                style={{
                    color: '#5a739b',
                    display: 'flex',
                    justifyContent: 'center',
                }}
                classes={{
                    root: "custom-pagination-root",
                    toolbar: "custom-pagination-toolbar",
                    selectRoot: "custom-pagination-select-root",
                    select: "custom-pagination-select",
                    actions: "custom-pagination-actions",
                }}
            />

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

            <Modal open={openModal} onClose={() => setOpenModal(false)}>
                <Box
                    className="boxModal"
                    sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: {
                            xs: "80%",
                            sm: "30%",
                        },
                        bgcolor: "background.paper",
                        boxShadow: 24,
                        p: 2,
                        borderRadius: 2,
                    }}
                >
                    <div
                        className="addForm"
                    >
                        <form
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "4px",
                            }}
                        >
                            {data.headers.map((header: string, index: number) => {
                                if (header === "ID" || header === "Action" || header === "Sub Category") {
                                    return null; // Skip rendering these headers
                                }

                                return (
                                    <div
                                        key={index}
                                        className="form-group"
                                        style={{
                                            marginBottom: "2px",
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "flex-start",
                                        }}
                                    >
                                        <label
                                            style={{
                                                fontWeight: "bold",
                                                fontSize: "14px",
                                                color: "#718EBF",
                                                marginBottom: "5px",
                                            }}
                                        >
                                            {header}
                                        </label>

                                        {header === "Category" ? (
                                            <select
                                                value={formData[header]}
                                                onChange={(e) => setFormData({ ...formData, [header]: e.target.value })}
                                                style={{
                                                    width: "100%",
                                                    padding: "8px",
                                                    color: "#b1b1b1",
                                                    border: "1px solid #ccc",
                                                    borderRadius: "4px",
                                                    fontSize: "14px",
                                                    fontWeight: "bold",
                                                    outline: "none",
                                                    transition: "border-color 0.3s ease",
                                                }}
                                                onFocus={(e) => (e.target.style.borderColor = "#1976d2")}
                                                onBlur={(e) => (e.target.style.borderColor = "#ccc")}
                                            >
                                                <option value="">Select Category</option>
                                                {categories.map((category) => (
                                                    <option key={category?.id} value={category?.id}>
                                                        {category?.name}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                type="text"
                                                value={formData[header]}
                                                onChange={(e) => handleInputChange(header, e.target.value)}
                                                className="form-input"
                                                style={{
                                                    width: "100%",
                                                    padding: "8px",
                                                    color: "#b1b1b1",
                                                    border: "1px solid #ccc",
                                                    borderRadius: "4px",
                                                    fontSize: "14px",
                                                    fontWeight: "bold",
                                                    outline: "none",
                                                    transition: "border-color 0.3s ease",
                                                }}
                                                onFocus={(e) => (e.target.style.borderColor = "#1976d2")}
                                                onBlur={(e) => (e.target.style.borderColor = "#ccc")}
                                            />
                                        )}
                                    </div>
                                );
                            })}

                            <button
                                type="button"
                                onClick={handleFormSubmit}
                                className="submit-button"
                                style={{
                                    marginTop: "4px",
                                    padding: "12px 32px",
                                    backgroundColor: "linear-gradient(107.38deg, #4C49ED 2.61%, #0A06F4 101.2%)",
                                    color: "white",
                                    background: 'linear-gradient(107.38deg, #4C49ED 2.61%, #0A06F4 101.2%)',
                                    borderRadius: "8px",
                                    cursor: "pointer",
                                    fontSize: "16px",
                                    fontWeight: "bold",
                                    transition: "background-color 0.3s ease",
                                    alignSelf: "center",
                                }}
                            >

                                {formButton}
                            </button>
                        </form>
                    </div>

                </Box>
            </Modal>
        </div>
    );
}
