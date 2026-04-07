import React, { useRef, useState } from "react";

export default function Pos() {
    const menuRef = useRef(null);

    const [activeMenu, setActiveMenu] = useState(0);
    const [showCustomer, setShowCustomer] = useState(false);
    const [showItems, setShowItems] = useState(false);
    const [showPayment, setShowPayment] = useState(false);
    const [showReceipt, setShowReceipt] = useState(false);

    const menuItems = [
        "All Items",
        "Appetizers",
        "Flame Grill Burgers",
        "Veggie Burgers",
        "Sandwiches",
        "Chicken Entrees",
        "Beef Entrees",
        "Seafood Entrees",
        "House Special Salads",
        "Zoop Soup",
    ];

    const scrollMenu = (direction) => {
        if (menuRef.current) {
            menuRef.current.scrollBy({
                left: direction * 200,
                behavior: "smooth",
            });
        }
    };

    const closeAll = () => {
        setShowCustomer(false);
        setShowItems(false);
        setShowPayment(false);
        setShowReceipt(false);
    };

    return (
        <section className="pos">
            <div className="pop-content">
                <div className="pop-left">
                    <div className="search-container">
                        <input
                            type="text"
                            className="form-control search-input"
                            placeholder="Search by Menu Item"
                        />
                        <button className="search-button">
                            <i className="fas fa-search"></i>
                        </button>
                    </div>

                    <div className="menu-container">
                        <button
                            className="scroll-btn left-arrow"
                            onClick={() => scrollMenu(-1)}
                        >
                            &#10094;
                        </button>

                        <div className="menu-items" id="menu" ref={menuRef}>
                            {menuItems.map((item, index) => (
                                <div
                                    key={index}
                                    className={`menu-item ${activeMenu === index ? "active" : ""
                                        }`}
                                    onClick={() => setActiveMenu(index)}
                                >
                                    <img
                                        src="/assets/images/all-category.png"
                                        alt={item}
                                    />
                                    <p>{item}</p>
                                </div>
                            ))}
                        </div>

                        <button
                            className="scroll-btn right-arrow"
                            onClick={() => scrollMenu(1)}
                        >
                            &#10095;
                        </button>
                    </div>

                    <div className="menu-container pos-items">
                        {Array.from({ length: 10 }).map((_, index) => (
                            <div className="items-card" key={index}>
                                <div className="item-image">
                                    <img
                                        src="/assets/images/chicken_dumplings-thumb.png"
                                        alt="Chicken Dumplings"
                                    />
                                </div>

                                <div className="item-info">
                                    <h6>Chicken Dumplings</h6>
                                    <div className="buttons">
                                        <span className="price">2.50F</span>
                                        <a
                                            href="#"
                                            className="add-button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setShowItems(true);
                                            }}
                                        >
                                            <i className="bi bi-cart4"></i> Add
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pop-right">
                    <div className="first">
                        <select className="form-select">
                            <option>Search Customer</option>
                            <option>John Doe</option>
                            <option>Walking Customer</option>
                            <option>Will Smith</option>
                            <option>Kiron Khan</option>
                            <option>Farha Israt</option>
                            <option>Rohim Miya</option>
                            <option>Sakib Duronto</option>
                            <option>Maruf Khan</option>
                        </select>

                        <a
                            href="#"
                            className="btn btn-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                setShowCustomer(true);
                            }}
                        >
                            <i className="bi bi-plus-circle"></i> Add
                        </a>
                    </div>

                    <div className="token">
                        <input type="text" placeholder="Token No" />
                    </div>

                    <div className="order">
                        <div className="order-container">
                            <label className="order-label">
                                Select Order Type
                            </label>

                            <div className="order-type">
                                <label className="order-option">
                                    <input type="radio" name="order" defaultChecked />
                                    <span>Dine-In</span>
                                </label>

                                <label className="order-option">
                                    <input type="radio" name="order" />
                                    <span>Takeaway</span>
                                </label>
                            </div>

                            <select className="select-table form-select">
                                <option>Select Table</option>
                                <option>Table 1</option>
                                <option>Table 2</option>
                                <option>Table 3</option>
                            </select>
                        </div>
                    </div>

                    <div className="invoice">
                        <table className="invoice-table">
                            <thead>
                                <tr>
                                    <th className="item">Item</th>
                                    <th>Qty</th>
                                    <th className="items-price">Price</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr className="border-bottom">
                                    <td className="itemname">
                                        <span className="me-2">
                                            <i className="bi bi-trash text-danger"></i>
                                        </span>
                                        <p>
                                            Chicken Dumplings <br />
                                            <span>Size: Regual - 8 Pcs.</span>
                                        </p>
                                    </td>

                                    <td>
                                        <h6>
                                            <i className="bi bi-plus-circle"></i>{" "}
                                            <span>1</span>{" "}
                                            <i className="bi bi-dash-circle"></i>
                                        </h6>
                                    </td>

                                    <td className="items-price">$2.50</td>
                                </tr>
                                <tr>
                                    <td colSpan="3">
                                        <div
                                            style={{
                                                display: "flex",
                                                gap: "3px",
                                                alignItems: "center",
                                            }}
                                        >
                                            <select className="select-table form-select">
                                                <option>Select Table</option>
                                                <option>Table 1</option>
                                                <option>Table 2</option>
                                                <option>Table 3</option>
                                            </select>

                                            <input
                                                type="text"
                                                placeholder="Add Discount"
                                                className="form-control"
                                            />

                                            <button className="btn">Apply</button>
                                        </div>
                                    </td>
                                </tr>

                                <tr>
                                    <td className="items-name">Sub Total</td>
                                    <td></td>
                                    <td className="items-price">$0.00</td>
                                </tr>

                                <tr>
                                    <td className="items-name">Discount</td>
                                    <td></td>
                                    <td className="items-price">$0.00</td>
                                </tr>

                                <tr>
                                    <td className="items-name">
                                        <strong>Total</strong>
                                    </td>
                                    <td></td>
                                    <td className="items-price">
                                        <strong>$0.00</strong>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <div className="buttons w-100 d-flex gap-4 px-2 py-4">
                            <a href="#" className="btn">
                                Cancel
                            </a>

                            <a
                                href="#"
                                className="btn order"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setShowPayment(true);
                                }}
                            >
                                Order
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {showCustomer && (
                <div
                    className="add-customer"
                    id="addcustomer"
                    style={{ display: "flex" }}
                >
                    <div className="popup-add-customer">
                        <div className="header">
                            <h5>Customers</h5>

                            <span
                                className="close closePopup"
                                onClick={() => setShowCustomer(false)}
                            >
                                <i className="bi bi-x-circle text-danger"></i>
                            </span>
                        </div>

                        <form>
                            <div className="form-group">
                                <label>Name *</label>
                                <input type="text" required />
                            </div>

                            <div className="form-group">
                                <label>Emaile *</label>
                                <input type="email" required />
                            </div>

                            <div className="form-group">
                                <label>Phone</label>
                                <input type="number" />
                            </div>

                            <div className="form-group">
                                <label>Status *</label>

                                <div className="radio-group">
                                    <div className="d-flex me-3">
                                        <input
                                            type="radio"
                                            name="status"
                                            defaultChecked
                                        />
                                        <span className="mx-2">Active</span>
                                    </div>

                                    <div className="d-flex">
                                        <input type="radio" name="status" />
                                        <span className="mx-2">Inactive</span>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Password *</label>
                                <input type="password" />
                            </div>

                            <div className="form-group">
                                <label>Conform Password *</label>
                                <input type="password" />
                            </div>

                            <div className="col-md-12 mt-3 d-flex align-items-center buttons">
                                <button
                                    type="submit"
                                    className="btn btn-primary me-2"
                                >
                                    <i className="bi bi-check-circle-fill"></i> Save
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary closePopup"
                                    onClick={() => setShowCustomer(false)}
                                >
                                    <i className="bi bi-x-circle-fill"></i> Close
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showItems && (
                <div
                    className="add-items"
                    id="additems"
                    style={{ display: "flex" }}
                >
                    <div className="popup-additems">
                        <div className="items-header">
                            <div className="left">
                                <img
                                    src="/assets/images/chicken_dumplings-thumb.png"
                                    alt=""
                                />

                                <div className="itemname">
                                    <h6>
                                        Chicken Dumplings{" "}
                                        <i className="bi bi-exclamation-circle-fill text-secondary fs-6"></i>
                                    </h6>

                                    <p>
                                        With a side of fried rice or supreme soy noodles,
                                        and steamed chinese greens with oyster sauce
                                    </p>

                                    <p className="price">₹2.50</p>
                                </div>
                            </div>

                            <span
                                className="close"
                                onClick={() => setShowItems(false)}
                            >
                                <i className="bi bi-x-circle text-danger"></i>
                            </span>
                        </div>

                        <div className="quantity">
                            <h6>
                                Quantity:{" "}
                                <i className="bi bi-plus-circle"></i>{" "}
                                <span>1</span>{" "}
                                <i className="bi bi-dash-circle"></i>
                            </h6>
                        </div>

                        <div className="p-3">
                            <div className="d-flex justify-content-between gap-3">
                                <div className="dropdown">
                                    <h6>Size</h6>

                                    <button
                                        className="btn btn-outline-primary dropdown-toggle"
                                        type="button"
                                    >
                                        Regular +Rs0.00
                                    </button>

                                    <ul className="dropdown-menu">
                                        <li>
                                            <a className="dropdown-item" href="#">
                                                Action
                                            </a>
                                        </li>
                                        <li>
                                            <a className="dropdown-item" href="#">
                                                Another action
                                            </a>
                                        </li>
                                        <li>
                                            <a className="dropdown-item" href="#">
                                                Something else here
                                            </a>
                                        </li>
                                    </ul>
                                </div>

                                <div className="dropdown">
                                    <h6>Stack Temparature</h6>

                                    <button
                                        className="btn btn-outline-primary dropdown-toggle"
                                        type="button"
                                    >
                                        Medium +Rs5.00
                                    </button>

                                    <ul className="dropdown-menu">
                                        <li>
                                            <a className="dropdown-item" href="#">
                                                Action
                                            </a>
                                        </li>
                                        <li>
                                            <a className="dropdown-item" href="#">
                                                Another action
                                            </a>
                                        </li>
                                        <li>
                                            <a className="dropdown-item" href="#">
                                                Something else here
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <form>
                            <div className="form-group">
                                <h6>Extras</h6>

                                <div className="d-flex gap-3">
                                    {[1, 2, 3, 4].map((item) => (
                                        <div className="radio-group" key={item}>
                                            <input type="radio" name="status" />
                                            <span>
                                                Big - 12 pcs <br />
                                                +₹1.00
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </form>

                        <div className="addon">
                            <h6>Addons</h6>

                            <div className="addons-details">
                                <img
                                    src="/assets/images/chicken_dumplings-thumb.png"
                                    alt=""
                                />

                                <div className="addons-itemsdetails">
                                    <div className="addons-itemname">
                                        <p>Soda (can)</p>
                                        <p className="price">₹2.50</p>
                                    </div>

                                    <div className="right">
                                        <span>
                                            <i className="bi bi-exclamation-circle-fill text-secondary fs-6"></i>
                                        </span>

                                        <p>
                                            <i className="bi bi-plus-circle"></i>
                                            <span>1</span>
                                            <i className="bi bi-dash-circle"></i>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="instruction">
                            <h6>Special Instructions</h6>

                            <textarea
                                rows="10"
                                placeholder="Add note (extra mayo, cheese, etc.)"
                            ></textarea>
                        </div>

                        <div className="add-cart">
                            <button
                                type="button"
                                className="btn btn-primary"
                            >
                                Add to Cart - <span>$2.50</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showPayment && (
                <div
                    className="payment-modal"
                    id="payment"
                    style={{ display: "flex" }}
                >
                    <div className="order">
                        <div className="header">
                            <h5>Customers</h5>

                            <span
                                className="close"
                                onClick={() => setShowPayment(false)}
                            >
                                <i className="bi bi-x-circle text-danger"></i>
                            </span>
                        </div>

                        <div className="totalamount">
                            <p>Total Amount</p>
                            <div className="amount">$2.25</div>
                        </div>

                        <div className="cards">
                            <h5>Select Payment Method</h5>

                            <div className="payment-methods">
                                <button>
                                    <i className="bi bi-cash-coin"></i>Cash
                                </button>

                                <button>
                                    <i className="bi bi-credit-card-fill"></i>Card
                                </button>

                                <button>
                                    <i className="bi bi-tablet-fill"></i>MFS
                                </button>

                                <button>
                                    <i className="bi bi-bookmarks-fill"></i>Other
                                </button>
                            </div>
                        </div>

                        <div className="inputbox">
                            <h5>Enter Received Amount</h5>

                            <input
                                type="text"
                                style={{
                                    width: "100%",
                                    padding: "13px",
                                    marginBottom: "10px",
                                }}
                            />
                        </div>

                        <div className="keypad-container">
                            <div className="keypad">
                                <button>1</button>
                                <button>2</button>
                                <button>3</button>
                                <button>4</button>
                                <button>5</button>
                                <button>6</button>
                                <button>7</button>
                                <button>8</button>
                                <button>9</button>
                                <button>00</button>
                                <button>0</button>
                                <button>.</button>
                            </div>

                            <div className="side-buttons">
                                <button>
                                    <i className="bi bi-backspace-fill"></i>
                                </button>

                                <button>Clear</button>
                            </div>
                        </div>

                        <div className="buttons">
                            <button
                                className="confirm"
                                onClick={() => {
                                    setShowPayment(false);
                                    setShowReceipt(true);
                                }}
                            >
                                Confirm & Print Receipt
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showReceipt && (
                <div
                    className="receiptpopup"
                    id="receipt"
                    style={{ display: "flex" }}
                >
                    <div className="receipt">
                        <div className="btn-container">
                            <button
                                className="btn btn-close"
                                onClick={() => setShowReceipt(false)}
                            >
                                <i className="fas fa-close"></i> Close
                            </button>

                            <button className="btn btn-print">
                                <i className="fas fa-print"></i> Print Invoice
                            </button>
                        </div>

                        <div className="header mt-2">
                            <p>
                                FoodScan - QrCode Restaurant Menu Maker and
                                Contactless Menu Ordering system
                            </p>

                            <p className="address">
                                House : 25, Road No: 2, Block A, Mirpur-1,
                                Dhaka 1216
                                <br />
                                Tel: +536464646464
                            </p>
                        </div>

                        <div className="order-info">
                            <p>
                                <strong>Order #1603256</strong>
                                <br />
                                16-03-2025 07:47 PM
                            </p>
                        </div>

                        <div className="items">
                            <table className="table">
                                <tbody>
                                    <tr>
                                        <th>Qty</th>
                                        <th>Item Description</th>
                                        <th>Price</th>
                                    </tr>

                                    <tr>
                                        <td>1</td>
                                        <td>
                                            Chicken Dumplings
                                            <br />
                                            <small>Size: Regular - 8 pcs</small>
                                        </td>
                                        <td>₹2.38</td>
                                    </tr>

                                    <tr>
                                        <td></td>
                                        <td>VAT (5.00%)</td>
                                        <td>₹0.12</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="totals">
                            <p>
                                Discount:
                                <span className="float-end">₹0.00</span>
                            </p>

                            <p>
                                <strong>
                                    Total:
                                    <span className="float-end">₹2.50</span>
                                </strong>
                            </p>
                        </div>

                        <div className="order-info">
                            <p>
                                Order Type: Takeaway
                                <br />
                                Payment Type: Cash
                            </p>
                        </div>

                        <div className="token">Token #1234</div>

                        <div className="footer text-center mt-2">
                            <p>
                                Thank You
                                <br />
                                Please Come Again
                            </p>

                            <p className="text-muted">
                                Powered by FoodScan - QrCode Restaurant Menu
                                Maker and Contactless Menu Ordering system
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}