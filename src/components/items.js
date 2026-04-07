import React, { useState } from "react";

export default function Items() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="Items">
      <div className="header">
        Dashboard / Items / <span className="text-primary">View</span>
      </div>

      <div className="dashboard-items">
        <div className="top-bar">
          <h5 className="card-title">Items</h5>

          <div className="buttons d-flex gap-2">
            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline-primary dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                10
              </button>
              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-lg-start">
                <li>
                  <a className="dropdown-item" href="#">
                    1
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    2
                  </a>
                </li>
              </ul>
            </div>

            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline-primary"
                data-bs-toggle="collapse"
                data-bs-target="#filterCollapse"
              >
                <i className="bi bi-funnel"></i> Filter
              </button>
            </div>

            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline-primary dropdown-toggle"
                data-bs-toggle="dropdown"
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

            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline-primary dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-box-arrow-in-down"></i> Import
              </button>
              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-lg-start">
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-folder"></i> Sample File
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-folder-plus"></i> Upload File
                  </a>
                </li>
              </ul>
            </div>

            <button
              className="add-item btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              <i className="bi bi-plus-circle"></i> Add Item
            </button>
          </div>
        </div>

        {/* FORM */}
        {showForm && (
          <div id="formContainer" className="show">
            <div className="card card-body">
              <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                <h5 className="m-0">Items</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowForm(false)}
                ></button>
              </div>

              <form>
                <div className="row my-3">
                  <div className="col-md-6">
                    <label className="form-label">Name *</label>
                    <input type="text" className="form-control" required />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Price *</label>
                    <input type="number" className="form-control" required />
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Category *</label>
                    <select className="form-select">
                      <option>--</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Tax (Including)</label>
                    <select className="form-select">
                      <option>--</option>
                    </select>
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Image</label>
                    <input type="file" className="form-control" />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Item Type</label>
                    <br />
                    <input type="radio" name="itemType" defaultChecked /> Veg
                    <input type="radio" name="itemType" className="ms-3" /> Non
                    Veg
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Is Featured</label>
                    <br />
                    <input type="radio" name="featured" defaultChecked /> Yes
                    <input type="radio" name="featured" className="ms-3" /> No
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Status</label>
                    <br />
                    <input type="radio" name="status" defaultChecked /> Active
                    <input type="radio" name="status" className="ms-3" />{" "}
                    Inactive
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Caution</label>
                  <textarea className="form-control"></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea className="form-control"></textarea>
                </div>

                <div className="col-md-12 d-flex align-items-end">
                  <button type="submit" className="btn btn-primary me-2">
                    <i className="bi bi-check-circle"></i> Submit
                  </button>

                  <button type="reset" className="btn btn-outline-secondary">
                    <i className="bi bi-x-circle"></i> Clear
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* FILTER */}
        <div className="collapse mt-3" id="filterCollapse">
          <div className="filter-container">
            <form>
              <div className="row">
                <div className="col-md-3">
                  <label>NAME</label>
                  <input
                    type="text"
                    className="form-control custom-input"
                    placeholder="Enter name"
                  />
                </div>

                <div className="col-md-3">
                  <label>PRICE</label>
                  <input
                    type="number"
                    className="form-control custom-input"
                    placeholder="Enter price"
                  />
                </div>

                <div className="col-md-3">
                  <label>CATEGORY</label>
                  <select className="form-select custom-select">
                    <option>--</option>
                    <option>Electronics</option>
                    <option>Fashion</option>
                  </select>
                </div>

                <div className="col-md-3">
                  <label>TAX</label>
                  <select className="form-select custom-select">
                    <option>--</option>
                    <option>5%</option>
                    <option>10%</option>
                  </select>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* TABLE */}
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {[1, 2, 3].map((item) => (
              <tr key={item}>
                <td>Soda (Can)</td>
                <td>Beverages</td>
                <td>$1.50</td>
                <td>
                  <span className="status">Active</span>
                </td>
                <td className="actions">
                  <a href="/view" className="tooltip-container">
                    <i className="fas fa-eye view"></i>
                    <span className="tooltip-text">View</span>
                  </a>

                  <a className="tooltip-container">
                    <i className="fas fa-edit edit"></i>
                    <span className="tooltip-text">Edit</span>
                  </a>

                  <a className="tooltip-container">
                    <i className="fas fa-trash delete"></i>
                    <span className="tooltip-text">Delete</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="table-footer">
          <span className="add-content">Showing 1 to 10 of 55 entries</span>

          <div className="pagination">
            <li className="page-item">
              <a className="page-link" href="#">
                &laquo;
              </a>
            </li>

            <li className="page-item">
              <a className="page-link" href="#">
                1
              </a>
            </li>

            <li className="page-item">
              <a className="page-link" href="#">
                2
              </a>
            </li>

            <li className="page-item">
              <a className="page-link" href="#">
                ...
              </a>
            </li>

            <li className="page-item">
              <a className="page-link" href="#">
                6
              </a>
            </li>

            <li className="page-item">
              <a className="page-link" href="#">
                &raquo;
              </a>
            </li>
          </div>
        </div>
      </div>
    </section>
  );
}