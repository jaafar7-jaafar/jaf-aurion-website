const make = (d) => function Icon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden="true">
      <path d={d} />
    </svg>
  );
};
export const Arrow = make('M5 12h13M12.5 5.5 19 12l-6.5 6.5');
export const ArrowOut = make('M7 17 17 7M8.5 7H17v8.5');
export const ArrowUp = make('M12 19V6M5.5 12.5 12 6l6.5 6.5');
export const Check = make('M4.5 12.5 10 18 19.5 7');
