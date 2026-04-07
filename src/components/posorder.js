import React, { useState } from "react";

export default function PosOrders() {
  const [showFilter, setShowFilter] = useState(false);

  return (
    <section className="Items">
      <div className="header">
        Dashboard / <span className="text-secondary">POS Orders</span>
      </div>

      <div className="dashboard-items">
        <div className="top-bar">
          <h5 className="card-title">POS Orders</h5>

          <div className="buttons d-flex gap-2">
            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={() => setShowFilter(!showFilter)}
              >
                <i className="bi bi-funnel"></i> Filter
              </button>
            </div>

            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline-primary dropdown-toggle"
              >
                <i className="fa fa-file-export"></i> Export
              </button>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-lg-start">
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-printer"></i> Print
                  </a>
                </li>

                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-filetype-xls"></i> XLS
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {showFilter && (
          <div className="collapse mt-3 show" id="filterCollapse">
            <div className="filter-container">
              <form>
                <div className="row">
                  <div className="col-md-3">
                    <label htmlFor="name">ORDER ID</label>
                    <input
                      type="text"
                      className="form-control custom-input"
                      id="name"
                      placeholder="Enter name"
                    />
                  </div>

                  <div className="col-md-3">
                    <label htmlFor="price">STATUS</label>
                    <select
                      className="form-select custom-select"
                      id="category"
                    >
                      <option>--</option>
                      <option>Electronics</option>
                      <option>Fashion</option>
                    </select>
                  </div>

                  <div className="col-md-3">
                    <label htmlFor="category">CUSTOMER</label>
                    <select
                      className="form-select custom-select"
                      id="category"
                    >
                      <option>--</option>
                      <option>Electronics</option>
                      <option>Fashion</option>
                    </select>
                  </div>

                  <div className="col-md-3">
                    <label htmlFor="tax">DATE</label>
                    <input
                      type="text"
                      className="form-control custom-input"
                      id="date"
                      placeholder="Enter Date"
                    />
                  </div>
                </div>

                <div className="row mt-3">
                  <div className="col-md-12 my-4 d-flex align-items-end">
                    <button
                      type="submit"
                      className="btn btn-search me-2"
                    >
                      <i className="bi bi-search"></i> Search
                    </button>

                    <button
                      type="reset"
                      className="btn btn-clear"
                    >
                      <i className="bi bi-x-circle"></i> Clear
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        <table>
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>ORDER TYPE</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {[1, 2, 3].map((item) => (
              <tr key={item}>
                <td>0603255</td>

                <td>
                  <span className="text-danger">
                    Dining Table
                  </span>
                </td>

                <td>Will Smith</td>

                <td>8.50</td>

                <td>09:41 AM, 09-03-2025</td>

                <td>
                  <span className="status">
                    Preparing
                  </span>
                </td>

                <td className="actions">
                  <a
                    href="/posorderview"
                    className="tooltip-container"
                  >
                    <i className="fas fa-eye view"></i>
                    <span className="tooltip-text">
                      View
                    </span>
                  </a>

                  <a className="tooltip-container">
                    <i className="fas fa-trash delete"></i>
                    <span className="tooltip-text">
                      Delete
                    </span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}