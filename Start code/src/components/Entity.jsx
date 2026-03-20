import React from "react";

const Entity = ({ name, health }) => {
  return (
    <section className="container" id={`${name.toLowerCase()}-health`}>
      <h2>{name} Health</h2>
      <div className="healthbar">
        <div className="healthbar__value" style={{ width: `${health}%` }}></div>
      </div>
    </section>
  );
};

export default Entity;
