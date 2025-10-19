import React from "react";
import Products from "../components/Porduct/Products.tsx";
import SubCategories from "../components/SubCategory/SubCategories.tsx";
import PointofSale from "../components/PointofSale/PointOfSale.tsx";
import Ledger from "../components/Ledger/Ledgers.tsx";
import Category from "../components/Category/Category.tsx";
import Customers from "../components/Customer/Customers.tsx";
import DailyInvoice from "../components/DailyInvoice/DailyInvoice.tsx";
import Dashboard from '../components/Dashboard/Dashboard.tsx';
import dashboardIcon from './routerIcons/dashboard.svg';
import categoryIcon from "./routerIcons/category.svg";
import subCategoriesIcon from "./routerIcons/subCategoy.svg";
import productIcon from './routerIcons/products.svg';
import customersIcon from './routerIcons/customers.svg';
import dailyInvoiceIcon from './routerIcons/dailyInvoice.svg';
import LedgerIcon from "./routerIcons/Ledger.svg";
import pointofsaleIcon from './routerIcons/pointofSale.svg';
import Login from "../components/Login/Login.tsx";
import Test from "../Home/test.jsx";


export const navList = [
    { path: '/Dashboard', element: <Dashboard />, label: 'Dashboard',icon:dashboardIcon },
    // { path: '/Text', element: <Test />, label: 'Dashboard',icon:dashboardIcon },
    { path: '/Categories', element: <Category />, label: 'Categories' ,icon:categoryIcon},
    { path: '/Sub_Categories', element: <SubCategories />, label: 'Sub Categories',icon:subCategoriesIcon },
    { path: '/products', element: <Products />, label: 'Products',icon:productIcon },
    { path: '/customers', element: <Customers/>, label: 'Customers' ,icon:customersIcon},
    { path: '/daily_Invoice', element: <DailyInvoice />, label: 'Daily Invoice' ,icon:dailyInvoiceIcon},
    { path: '/Khaata', element: <Ledger />, label: 'Khaata',icon:LedgerIcon },
    { path: '/Point_of_Sale', element: <PointofSale />, label: 'Point of Sale',icon:pointofsaleIcon },
];