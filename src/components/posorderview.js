import React from "react";

export default function PosOrderView() {
  return (
    <section className="posorderview">
      <div className="header">
        Dashboard /POS Orders /
        <span className="text-secondary">View</span>
      </div>

      <div className="dashboard-items">
        <div className="order-header">
          <div className="orderid">
            <h5 className="fs-4 pb-2 align-items-center">
              <span className="text-secondary">Order ID:</span> #0603255
              <span
                style={{
                  marginLeft: "20px",
                  fontSize: "14px",
                  color: "rgb(3, 138, 3)",
                  background: "rgba(179, 248, 179, 0.425)",
                  padding: "3px 10px",
                  borderRadius: "20px",
                }}
              >
                Paid
              </span>
              <span
                style={{
                  marginLeft: "10px",
                  fontSize: "14px",
                  color: "rgb(29, 118, 235)",
                  background: "rgba(179, 215, 248, 0.425)",
                  padding: "3px 10px",
                  borderRadius: "20px",
                }}
              >
                Prepared
              </span>
            </h5>

            <div className="order-details">
              <p className="text-secondary">
                <i className="bi bi-calendar3 me-3"></i>
                <span>09:41 AM, 09-03-2025</span>
              </p>

              <p>
                <span>Payment Type:</span> Cash
              </p>

              <p>
                <span>Order Type:</span> Daning Table
              </p>

              <p>
                <span>Delivery Time:</span> 09-03-2025
                08:30 PM-09:00 PM
              </p>

              <p>
                <span>Token No:</span> #0108
              </p>

              <p>
                <span>Table Name:</span> Table 1
              </p>
            </div>
          </div>

          <div className="buttons d-flex gap-2">
            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline-primary dropdown-toggle"
              >
                Paid
              </button>
            </div>

            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline-primary dropdown-toggle"
                data-bs-toggle="dropdown"
                data-bs-display="static"
                aria-expanded="false"
              >
                Prepared
              </button>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-lg-start">
                <li>
                  <a className="dropdown-item" href="#">
                    Accept
                  </a>
                </li>

                <li>
                  <a className="dropdown-item" href="#">
                    Preparing
                  </a>
                </li>
              </ul>
            </div>

            <button className="add-item btn btn-primary">
              <i className="bi bi-printer"></i> Print Invoice
            </button>
          </div>
        </div>
      </div>

      <div className="section2">
        <div className="w-50">
          <div className="items-img">
            <div className="heading">
              <h5>Delivery Information</h5>
            </div>

            {[1, 2, 3, 4].map((item) => (
              <div className="order-items" key={item}>
                <div className="left">
                  <span>1</span>
                  <img
                    src="/assets/images/vegan_hum-burger_with_cheese-thumb.png"
                    alt=""
                  />
                </div>

                <div className="item-details">
                  <p>
                    <strong>
                      Vegan Hum-Burger With Cheese
                    </strong>
                  </p>
                  <p>Size: Regular</p>
                  <p>
                    <strong>$2.50</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-50">
          <div className="amount-details">
            <div className="left">
              <p>Subtotal</p>
              <p>Discount</p>
              <p className="mt-4">
                <strong>Total</strong>
              </p>
            </div>

            <div className="right">
              <p>$8.50</p>
              <p>$0.00</p>
              <p className="mt-4">
                <strong>$8.50</strong>
              </p>
            </div>
          </div>

          <div className="delivery-information">
            <div className="heading">
              <h5>Delivery Information</h5>
            </div>

            <div className="profile">
              <img
                src="/assets/images/profile.png"
                alt=""
              />
              <h6>Will Smith</h6>
            </div>

            <div className="contact-details">
              <p>
                <i className="bi bi-envelope-at-fill"></i>{" "}
                customer@emaple.com
              </p>
              <p>
                <i className="bi bi-telephone"></i>{" "}
                +8801234444455
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}