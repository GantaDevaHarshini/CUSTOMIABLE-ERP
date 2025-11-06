import React from "react";
import "./BeginPage.css";

const BeginPage = () => {
  return (
    <div className="parent">
      {/* Header */}
      <div className="header">
        <section className="header_menu1">
          <a href="loginerp.html">
            <i className="fa fa-lock"></i> Login
          </a>
        </section>
        <section className="header_menu2">
          <a href="#aboutus">About Us</a>
          <a href="#contactus">Contact Us</a>
        </section>
      </div>

      {/* Body */}
      <div className="body">
        <section className="body_image">
          <img src="klerpbegin.png" alt="error broo" />
        </section>
      </div>

      {/* Footer */}
      <div className="footer">
        <section className="footer_title">
          <h3>
            &copy; Copyright 2021 by K L Deemed to be University. All Rights
            Reserved.
          </h3>
        </section>
      </div>
    </div>
  );
};

export default BeginPage;


