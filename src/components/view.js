import React, { useState } from "react";

export default function View() {
    const [variationPopup, setVariationPopup] = useState(false);
    const [extraPopup, setExtraPopup] = useState(false);
    const [addonPopup, setAddonPopup] = useState(false);

    return (
        <>
            <section className="view-section">
                <div className="header mb-3" id="defaultOpen">
                    Dashboard / Items /{" "}
                    <span className="text-secondary">View</span>
                </div>

                <div className="view-content">
                    <ul className="nav nav-tabs" id="myTabs">
                        <li className="nav-item">
                            <a
                                className="nav-link active"
                                data-bs-toggle="tab"
                                href="#info"
                            >
                                <i className="bi bi-info-circle-fill"></i> Information
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" data-bs-toggle="tab" href="#images">
                                <i className="bi bi-image"></i> Images
                            </a>
                        </li>

                        <li className="nav-item">
                            <a
                                className="nav-link"
                                data-bs-toggle="tab"
                                href="#variation"
                            >
                                <i className="bi bi-grid-fill"></i> Variation
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" data-bs-toggle="tab" href="#extra">
                                <i className="bi bi-link-45deg"></i> Extra
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" data-bs-toggle="tab" href="#addon">
                                <i className="bi bi-puzzle-fill"></i> Addon
                            </a>
                        </li>
                    </ul>

                    <div className="tab-content">
                        {/* INFO */}
                        <div className="tab-pane fade show active" id="info">
                            <div className="info-section">
                                <div className="info-left">
                                    <p>Name</p>
                                    <p>Category</p>
                                    <p>Type</p>
                                    <p>Status</p>
                                    <p>Caution</p>
                                    <p>Description</p>
                                </div>

                                <div className="info-right">
                                    <p>Price</p>
                                    <p>Tax</p>
                                    <p>Featured</p>
                                </div>
                            </div>
                        </div>

                        {/* IMAGES */}
                        <div className="tab-pane fade" id="images">
                            <div className="image-container">
                                <img
                                    src="/assets/images/mojito-thumb.png"
                                    alt="slider"
                                />
                                <div className="righ">
                                    <p>Size: (262px, 182px)</p>
                                    <button className="btn btn-primary">
                                        <i className="bi bi-images"></i> Upload New Image
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* VARIATION */}
                        <div className="tab-pane fade" id="variation">
                            <a
                                href="#"
                                className="btn btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setVariationPopup(true);
                                }}
                            >
                                <i className="bi bi-plus-circle"></i> Add Variation
                            </a>

                            <h5 className="fw-normal mt-3">Egg Variation</h5>

                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Price</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr>
                                        <td>Sudarsan</td>
                                        <td>1234.00</td>
                                        <td>Active</td>
                                        <td className="actions">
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
                                </tbody>
                            </table>
                        </div>

                        {/* EXTRA */}
                        <div className="tab-pane fade" id="extra">
                            <a
                                href="#"
                                className="btn btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setExtraPopup(true);
                                }}
                            >
                                <i className="bi bi-plus-circle"></i> Add Extra
                            </a>

                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Price</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr>
                                        <td>Sudarsan</td>
                                        <td>1234.00</td>
                                        <td>Active</td>
                                        <td className="actions">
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
                                </tbody>
                            </table>
                        </div>

                        {/* ADDON */}
                        <div className="tab-pane fade" id="addon">
                            <a
                                href="#"
                                className="btn btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setAddonPopup(true);
                                }}
                            >
                                <i className="bi bi-plus-circle"></i> Add Addon
                            </a>

                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Price</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr>
                                        <td>Sudarsan</td>
                                        <td>1234.00</td>
                                        <td>Active</td>
                                        <td className="actions">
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
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Variation Popup */}
            {variationPopup && (
                <div className="popup" style={{ display: "flex" }}>
                    <div className="popup-content">
                        <div className="header">
                            <h5>Variations</h5>

                            <span
                                className="close"
                                onClick={() => setVariationPopup(false)}
                            >
                                &times;
                            </span>
                        </div>

                        <form>
                            <div className="form-group">
                                <label>Name *</label>
                                <input type="text" required />
                            </div>

                            <div className="form-group">
                                <label>Additional Price *</label>
                                <input type="number" required />
                            </div>

                            <div className="form-group">
                                <label>Attribute</label>
                                <select className="form-select">
                                    <option>--</option>
                                    <option>Size</option>
                                    <option>Color</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Status *</label>
                                <div className="radio-group">
                                    <input type="radio" name="status" defaultChecked /> Active
                                    <input type="radio" name="status" className="ms-3" /> Inactive
                                </div>
                            </div>

                            <div className="form-group full-width">
                                <label>Caution</label>
                                <textarea></textarea>
                            </div>

                            <div className="col-md-12 my-4 d-flex align-items-center justify-content-end buttons">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => setVariationPopup(false)}
                                >
                                    <i className="bi bi-x-circle-fill"></i> Close
                                </button>

                                <button type="submit" className="btn btn-primary ms-2">
                                    <i className="bi bi-check-circle-fill"></i> Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Extra Popup */}
            {extraPopup && (
                <div className="popup" style={{ display: "flex" }}>
                    <div className="popup-content">
                        <div className="header">
                            <h5>Extras</h5>
                            <span
                                className="close"
                                onClick={() => setExtraPopup(false)}
                            >
                                &times;
                            </span>
                        </div>

                        <form>
                            <div className="form-group">
                                <label>Name *</label>
                                <input type="text" required />
                            </div>

                            <div className="form-group">
                                <label>Additional Price *</label>
                                <input type="number" required />
                            </div>

                            <div className="form-group">
                                <label>Status *</label>
                                <div className="radio-group">
                                    <input
                                        type="radio"
                                        name="extraStatus"
                                        defaultChecked
                                    />{" "}
                                    Active
                                    <input
                                        type="radio"
                                        name="extraStatus"
                                        className="ms-3"
                                    />{" "}
                                    Inactive
                                </div>
                            </div>

                            <div className="col-md-12 my-4 d-flex align-items-center justify-content-end buttons">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => setExtraPopup(false)}
                                >
                                    <i className="bi bi-x-circle-fill"></i> Close
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary ms-2"
                                >
                                    <i className="bi bi-check-circle-fill"></i> Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {/* Addon Popup */}
            {addonPopup && (
                <div className="popup" style={{ display: "flex" }}>
                    <div className="popup-content">
                        <div className="header">
                            <h5>Addons</h5>
                            <span
                                className="close"
                                onClick={() => setAddonPopup(false)}
                            >
                                &times;
                            </span>
                        </div>

                        <form>
                            <div className="form-group full-width">
                                <label>Addon Item *</label>
                                <select className="form-select" required>
                                    <option>--</option>
                                    <option>Option 1</option>
                                    <option>Option 2</option>
                                </select>
                            </div>

                            <div className="col-md-12 my-4 d-flex align-items-center justify-content-end buttons">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => setAddonPopup(false)}
                                >
                                    <i className="bi bi-x-circle-fill"></i> Close
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary ms-2"
                                >
                                    <i className="bi bi-check-circle-fill"></i> Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}