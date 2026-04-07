import React, { useState } from "react";

export default function Cds() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>

      <section className="kds">
        <div className="d-flex">
          <div className="left">
            <div className="card">
              <div className="top">
                <h3>Items Board</h3>
              </div>

              <div className="bottom">
                <div>
                  <p>Vegan Hum-burger with Cheese</p>
                  <p className="size">Size: Regular</p>
                </div>

                <p className="count">1</p>
              </div>
            </div>
          </div>

          <div className="right w-100">
            <div className="top-header d-flex align-items-center gap-2 flex-wrap justify-content-between">
              <div className="d-flex gap-2 flex-wrap">
                <button className="tab-btn active">All Orders</button>
                <button className="tab-btn">Confirmed</button>
                <button className="tab-btn">Preparing</button>
                <button className="tab-btn">Done</button>
              </div>

              <div className="search-box">
                <i className="bi bi-search text-muted me-2"></i>
                <input type="text" placeholder="Search Order" />
              </div>
            </div>

            <div className="container-fluid px-0">
              <div className="row g-3">
                {/* Dine-In */}
                <div className="col-md-6">
                  <div className="order-container pb-1">
                    <div className="section-title">
                      <span>Dine-In Orders</span>
                    </div>

                    <div className="order-card">
                      <div className="order-header">
                        <span className="order-id">
                          <i className="bi bi-bag-fill"></i> #0604256
                        </span>

                        <span className="status-pill">
                          Confirmed
                        </span>
                      </div>

                      <div className="second-section">
                        <div className="order-details">
                          <p>Table No:</p>
                          <p>
                            Token No: <strong>1234</strong>
                          </p>
                          <p>04:02 PM, 06-04-2025</p>
                        </div>

                        <a
                          href="#"
                          className="toggle-collapse"
                          onClick={(e) => {
                            e.preventDefault();
                            setIsOpen(!isOpen);
                          }}
                        >
                          <i
                            className={`bi ${
                              isOpen
                                ? "bi-chevron-up"
                                : "bi-chevron-down"
                            }`}
                          ></i>
                        </a>
                      </div>

                      <div
                        className={`collapseElement ${
                          isOpen ? "active" : ""
                        }`}
                      >
                        <div className="top">
                          <span>1x</span>

                          <div className="order-details">
                            <p>
                              <strong>
                                Fried Cheese wonton
                              </strong>
                            </p>
                            <p className="size">
                              Size: Regular-8 Pcs
                            </p>
                          </div>
                        </div>

                        <a
                          href="#"
                          className="btn btn-primary"
                        >
                          Start Preparing
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Takeaway */}
                <div className="col-md-6">
                  <div className="order-container">
                    <div className="section-title">
                      Takeaway
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}