import { useEffect, useState } from "react";
import Battery from "../../../public/battery.svg?react";

export default function SemiCircleProgress({
  percent = 75, // Процент прогресса
  segments = 100, // Количество палочек
  size = 260, // Размер SVG (ширина и высота/2)
  stroke = 20, // Толщина палочек
  segmentLength = 18, // Длина палочек
  color = "#01DC82", // Цвет прогресса
  textColor = "#111827", // Цвет текста процентов
}) {
  const [progress, setProgress] = useState(0);

  // Линейная анимация прогресса
  useEffect(() => {
    let start = null;
    function animate(timestamp) {
      if (!start) start = timestamp;
      const runtime = timestamp - start;
      const newProgress = Math.min((runtime / 1000) * percent, percent);
      setProgress(newProgress);
      if (newProgress < percent) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }, [percent]);

  const radius = size / 2 - stroke;
  const center = size / 2;

  return (
    <div className="relative  top-5 left-2 w-[260px] h-[120px] flex items-end justify-center">
      <svg width={size} height={size / 2}>
        {/* Фоновые палочки */}
        {[...Array(segments)].map((_, i) => {
          const angle = 180 - (180 / (segments - 1)) * i; // слева направо
          const rad = (Math.PI * angle) / 180;
          const x1 = center + Math.cos(rad) * radius;
          const y1 = center - Math.sin(rad) * radius;
          const x2 = center + Math.cos(rad) * (radius + segmentLength);
          const y2 = center - Math.sin(rad) * (radius + segmentLength);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#e5e7eb"
              strokeWidth="2"
            />
          );
        })}

        {/* Прогресс палочки */}
        {[...Array(segments)].map((_, i) => {
          const segmentPercent = (i / (segments - 1)) * 100;
          if (segmentPercent > progress) return null;
          const angle = 180 - (180 / (segments - 1)) * i;
          const rad = (Math.PI * angle) / 180;
          const x1 = center + Math.cos(rad) * radius;
          const y1 = center - Math.sin(rad) * radius;
          const x2 = center + Math.cos(rad) * (radius + segmentLength);
          const y2 = center - Math.sin(rad) * (radius + segmentLength);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* Процент в центре полукруга */}
      <div
        className="absolute top-8 flex items-center flex-col justify-center"
        style={{ width: size, height: size / 2 }}
      >
        <Battery className="absolute w-7.5 h-7.5 top-[-3%]" />
        <span className="text-5xl  font-extrabold" style={{ color: textColor }}>
          {Math.round(progress)}%
        </span>
        <span className="text-[#9ba1a1] font-light ">Energy Savings</span>
      </div>
    </div>
  );
}
