import React from "react";
import "./Value.css";

const Value = () => {
  return (
    <section className="value">
      <div className="val-left">
        <div className="img-container">
          <img src="src\assets\value.png" alt="" />
        </div>
      </div>

      <div className="val-right">
        <div className="span-div">
          <span className="val-text">Our Value</span>
          <br />
          <span className="val-give">Value We Give to You</span>
          <br />
        </div>
        <span>
          We always ready to help by providing the best service for You
          <br />
          We believe a good blace to live can make your life better
        </span>
        <h3 className="val-question">Why should I choose your agency over others?</h3>
        <p>
          We combine local expertise with modern technology to give you the best
          property solutions. Our experienced agents work personally with every
          client to ensure a smooth and stress-free buying, selling, or renting
          experience.
        </p>
        <h3 className="val-question">Are there hidden charges when buying or renting a property?</h3>
        <p>
          No, we maintain 100% transparency in all transactions. All costs are
          clearly outlined before you make any commitment. What you see is what
          you pay — no surprises.
        </p>
        <h3 className="val-question">How do you ensure I find the right property for my needs?</h3>
        <p>
          We start by understanding your lifestyle, preferences, and budget.
          Then we match you with verified listings and give you expert guidance
          throughout the process — from property visits to final paperwork.
        </p>
      </div>
    </section>
  );
};

export default Value;
