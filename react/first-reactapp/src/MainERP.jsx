import React from "react";
import "./MainERP.css";

const MainERP = () => {
  return (
    <div className="grid-container">
      <header>
        <section className="parent">
          <section className="parent_image">
            <img src="klverp.png" alt="Not found" />
            <img src="klherp.png" alt="Not found" />
          </section>
          <section className="parent_title">
            <h1>
              Student Portal{" "}
              <span style={{ color: "cornflowerblue", fontStyle: "italic" }}>
                -ERP
              </span>
            </h1>
          </section>
        </section>

        <section className="red-header">
          <h2>KLU ERP</h2>
          <a href="begin.html">
            <i className="fa fa-lock"></i> Log out
          </a>
        </section>
      </header>

      <aside className="leftmenu">
        <details>
          <summary>
            <a href="home">Home</a>
          </summary>
        </details>

        <details>
          <summary>
            <a href="academicreg">Academic Registration</a>
          </summary>
          <a href="rcr">≫ Regular Course Registration</a><br />
          <a href="bcr">≫ Betterment Course Registration</a><br />
          <a href="frcr">≫ Fail/ReCourse Registration</a><br />
          <a href="dcr">≫ Detain Course Registration</a><br />
          <a href="ccr">≫ Certificate Course Registration</a>
        </details>

        <details>
          <summary>
            <a href="attreg">Attendance Register</a>
          </summary>
        </details>

        <details>
          <summary>
            <a href="careerchoice">Career Choice</a>
          </summary>
        </details>

        <details>
          <summary>
            <a href="courses">Courses</a>
          </summary>
          <a href="ass">≫ Assignments</a><br />
          <a href="hand">≫ Handouts</a><br />
          <a href="mat">≫ Material</a><br />
          <a href="int">≫ Internals</a><br />
          <a href="sf">≫ Session Feedback</a>
        </details>

        {/* Continue similarly for all other details */}
        {/* For brevity, you can copy the rest of your <details> sections as-is here */}
      </aside>

      <main className="body">
        <h2 style={{ textAlign: "center" }}>Welcome!</h2>
        <br />
        <img
          src="mainerppic.png"
          alt="img ledu bhayya"
          width="1000"
          height="500"
        />
      </main>
    </div>
  );
};

export default MainERP;
