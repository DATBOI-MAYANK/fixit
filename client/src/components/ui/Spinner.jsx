const Spinner = ({ size = 18, color = "white" }) => (
  <span
    className="inline-block rounded-full border-2 animate-spin"
    style={{
      width: size,
      height: size,
      borderColor: `${color}40`,
      borderTopColor: color,
    }}
  />
);

export default Spinner;
