import React from "react";

const Sidebar = () => {
  return (
    <div className="sidebar" id="sidebar">
      <ul>
        <li><a href="#Dashboard"><i className="fas fa-th-large"></i> <span>Dashboard</span></a></li>
        <li><a href="/items"><i className="fas fa-utensils"></i> <span>Items</span></a></li>
        <li><a href="#"><i className="fas fa-table"></i> <span>Dining Tables</span></a></li>

        <li className="sidebar-heading">POS & ORDERS</li>
        <li><a href="/pos"><i className="fas fa-desktop"></i> <span>POS</span></a></li>
        <li><a href="/posorder"><i className="fas fa-receipt"></i> <span>POS Orders</span></a></li>
        <li><a href="/receipt"><i className="fas fa-clipboard-list"></i> <span>Table Orders</span></a></li>
        <li><a href="/cds"><span>C.D.S</span></a></li>
        <li><a href="/oss"><span>O.S.S</span></a></li>

        <li className="sidebar-heading">PROMO</li>
        <li><a href="#"><i className="fas fa-tags"></i> <span>Offers</span></a></li>

        <li className="sidebar-heading">USERS</li>
        <li><a href="#"><i className="fas fa-user-shield"></i> <span>Administrators</span></a></li>
        <li><a href="#"><i className="fas fa-users"></i> <span>Customers</span></a></li>
        <li><a href="#"><i className="fas fa-user-tie"></i> <span>Employees</span></a></li>

        <li className="sidebar-heading">ACCOUNTS</li>
        <li><a href="#"><i className="fas fa-wallet"></i> <span>Transactions</span></a></li>

        <li className="sidebar-heading">REPORTS</li>
        <li><a href="#"><i className="fas fa-chart-line"></i> <span>Sales Report</span></a></li>
        <li><a href="#"><i className="fas fa-box"></i> <span>Items Report</span></a></li>
        <li><a href="#"><i className="fas fa-credit-card"></i> <span>Credit Balance Report</span></a></li>

        <li className="sidebar-heading">SETUP</li>
        <li><a href="#"><i className="fas fa-cogs"></i> <span>Settings</span></a></li>
      </ul>
    </div>
  );
};

export default Sidebar;