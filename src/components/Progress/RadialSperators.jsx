import React from "react";
import _ from "lodash";

function Separator({ turns, style }) {
  return (
    <div
      style={{
        position: "absolute",
        height: "100%",
        transform: `rotate(${turns}turn)`,
      }}
    >
      <div style={style} />
    </div>
  );
}

function RadialSeparators({ count, style }) {
  // Мы рисуем половину круга (0.5 turn = 180°)
  const startTurn = -0.25; // Начало сверху (12 часов)
  const endTurn = 0.25; // Конец справа (6 часов)
  const totalTurns = endTurn - startTurn;
  const turnsPerSegment = totalTurns / count;

  return _.range(count).map((index, i) => (
    <Separator
      key={i}
      turns={startTurn + index * turnsPerSegment}
      style={style}
    />
  ));
}

export default RadialSeparators;
