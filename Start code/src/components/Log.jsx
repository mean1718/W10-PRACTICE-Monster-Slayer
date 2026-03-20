import React from "react";

const Log = ({ logs }) => {
  return (
    <section id="log" className="container">
      <h2>Battle Log</h2>

      <ul>
        {logs.map((log, index) => {
          const entityClass = log.isPlayer ? "log--player" : "log--monster";

          // split text to find number
          const parts = log.text.split(/(\d+)/);

          return (
            <li key={index} className={entityClass}>
              {log.isPlayer ? "Player " : "Monster "}
              {parts.map((part, i) =>
                /\d+/.test(part) ? (
                  <span
                    key={i}
                    className={log.isDamage ? "log--damage" : "log--heal"}
                  >
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Log;
