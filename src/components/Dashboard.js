import React from "react";

const Dashboard = () => {
  return (
    <section className="content" id="Dashboard">
      <div className="remider">
        <h5>Remider!</h5>
        <span>Dummy data will be reset in every 30 minutes.</span>
      </div>

      <div className="message py-3">
        <h4>Good Morning!</h4>
        <h5>Sudarsan.</h5>
      </div>

      <div className="overview d-flex align-items-center justify-content-between">
        <h5>Overview</h5>
        <div className="date-picker-container d-flex align-items-center">
          <input
            type="text"
            className="form-control"
            placeholder="Select Date"
          />
          <i className="fas fa-calendar-alt calendar-icon"></i>
        </div>
      </div>

      <div className="section1">
        <div className="cards sales">
          <div className="icon">
            <i className="bi bi-currency-dollar"></i>
          </div>
          <div>Total Sales</div>
        </div>

        <div className="cards orders">
          <div className="icon">
            <i className="bi bi-box-fill"></i>
          </div>
          <div>Total Orders</div>
        </div>

        <div className="cards customers">
          <div className="icon">
            <i className="bi bi-people-fill"></i>
          </div>
          <div>Total Customers</div>
        </div>

        <div className="cards menu-items">
          <div className="icon">
            <i className="bi bi-file-earmark-post"></i>
          </div>
          <div>Total Menu Items</div>
        </div>
      </div>

      <div className="graph d-flex justify-content-between mt-5">
        <div className="sales-summary-container">
          <div className="sales-header">
            <div className="sales-text">
              <h5 className="mb-1">Sales Summary</h5>
            </div>

            <div className="date-picker-container">
              <input
                type="text"
                className="form-control"
                placeholder="Select Date"
              />
              <i className="fas fa-calendar-alt calendar-icon"></i>
            </div>
          </div>

          <div className="graph-container">
            <div className="graph-placeholder"></div>
          </div>
        </div>

        <div className="sales-summary-container">
          <div className="sales-header">
            <div className="sales-text">
              <h5 className="mb-1">Order Stats</h5>
            </div>

            <div className="date-picker-container">
              <input
                type="text"
                className="form-control"
                placeholder="Select Date"
              />
              <i className="fas fa-calendar-alt calendar-icon"></i>
            </div>
          </div>

          <div className="graph-container">
            <div className="graph-placeholder"></div>
          </div>
        </div>
      </div>

      <div className="graph d-flex justify-content-between mt-5">
        <div className="sales-summary-container">
          <div className="sales-header">
            <div className="sales-text">
              <h5 className="mb-1">Featured Items</h5>
            </div>
          </div>

          <div className="featured-items">
            <div className="row g-3">
              {[
                "Espresso",
                "Egg Roll",
                "Whopper",
                "BBQ Pulled Pork",
                "Bacon Double Cheeseburger",
                "Szechuan Shrimp",
                "Chicken Noodles Soup",
                "French Fries",
              ].map((item, index) => (
                <div className="col-md-3" key={index}>
                  <div className="item-card">
                    <img
                      src="/assets/images/espresso-thumb.png"
                      alt={item}
                    />
                    <p>{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sales-summary-container">
          <div className="sales-header">
            <div className="sales-text">
              <h5 className="mb-1">Most Popular Items</h5>
            </div>
          </div>

          <div className="popular-items p-3">
            <h4>Most Popular Items</h4>

            <div className="row g-3">
              {[
                {
                  name: "Baked Potato",
                  category: "Side Orders",
                  price: "$1.50",
                },
                {
                  name: "French Fries",
                  category: "Side Orders",
                  price: "$1.00",
                },
                {
                  name: "Homemade Mashed Potato",
                  category: "Side Orders",
                  price: "$1.50",
                },
                {
                  name: "Cappuccino",
                  category: "Beverages",
                  price: "$1.50",
                },
              ].map((item, index) => (
                <div className="col-md-6" key={index}>
                  <div className="item-card">
                    <img
                      src="/assets/images/mojito-thumb.png"
                      alt={item.name}
                    />
                    <div className="item-details">
                      <div className="item-title">{item.name}</div>
                      <a href="#" className="item-category">
                        {item.category}
                      </a>
                      <div className="item-price">{item.price}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;