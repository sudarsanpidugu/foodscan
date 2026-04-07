import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaPrint } from "react-icons/fa";
import { BsChevronLeft } from "react-icons/bs";

export default function ReceiptPage() {
  const handlePrint = () => {
    window.print();
  };

  const handleClose = () => {
    window.history.back();
  };

  return (
    <div className="popup">
      <div className="receipt">
        <div className="btn-container">
          <button className="btn btn-close-custom" onClick={handleClose}>
            <BsChevronLeft /> Close
          </button>

          <button className="btn btn-print">
            <FaPrint /> Print Invoice
          </button>
        </div>

        <div className="header mt-2">
          <p>
            FoodScan - QrCode Restaurant Menu Maker and Contactless Menu
            Ordering system
          </p>
          <p className="address">
            House : 25, Road No: 2, Block A, Mirpur-1, Dhaka 1216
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
            <thead>
              <tr>
                <th>Qty</th>
                <th>Item Description</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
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
            Subtotal: <span className="float-end">₹0.00</span>
          </p>
          <p>
            Total Tax: <span className="float-end">₹0.00</span>
          </p>
          <p>
            Discount: <span className="float-end">₹0.00</span>
          </p>
          <p>
            <strong>
              Total: <span className="float-end">₹2.50</span>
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

          <p className="text-muted small">
            Powered by FoodScan - QrCode Restaurant Menu Maker and Contactless
            Menu Ordering system
          </p>
        </div>
      </div>

      <style jsx>{`
        .popup {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.3);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .receipt {
          max-width: 350px;
          width: 100%;
          border: 1px solid #ccc;
          padding: 15px;
          border-radius: 8px;
          background: #fff;
          box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
          font-family: Arial, sans-serif;
        }

        .header {
          text-align: center;
          font-size: 18px;
        }

        .address {
          font-size: 12px;
          font-weight: normal;
        }

        .order-info,
        .items,
        .totals,
        .footer {
          margin-top: 10px;
          font-size: 12px;
        }

        .order-info {
          border-top: 1px dotted #000;
          border-bottom: 1px dotted #000;
          padding: 10px;
        }

        .order-info p {
          margin-bottom: 0;
        }

        .totals {
          font-size: 14px;
        }

        .totals p {
          margin-bottom: 5px;
        }

        .token {
          text-align: center;
          font-size: 18px;
          border-bottom: 1px dotted #000;
          padding: 10px;
        }

        .btn-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px;
          font-size: 12px;
          border-bottom: 1px solid #ccc;
          border-radius: 8px 8px 0 0;
        }

        .btn {
          font-size: 12px;
          color: white;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .btn-close-custom {
          background: rgb(248, 69, 69);
        }

        .btn-print {
          background: rgb(3, 182, 3);
        }

        .btn-close-custom:hover {
          background: red;
          color: white;
        }

        .btn-print:hover {
          background: green;
          color: white;
        }

        .table th {
          font-weight: bold;
          text-align: left;
          border-bottom: 1px solid #000;
        }
      `}</style>
    </div>
  );
}