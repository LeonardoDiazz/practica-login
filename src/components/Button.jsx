const StylesButtonPrimary = {
  backgroundColor: "#f069f3",
  border: "none",
  borderRadius: "5px",
  height: "40px",
  width: "200px",
  margin: "10px auto",
  display: "block",
  color: "white",
};

const StylesButtonSecondary = {
  backgroundColor: "#ffffff",
    border: "none",
  borderRadius: "5px",
  height: "40px",
  width: "200px",
  margin: "10px auto",
  display: "block",
  color: "rgb(69, 69, 69)",
};

function Button({
  variant = "secondary",      // primary o secondary (visual)
  text = "NO TEXT DEFINED",
  action = () => alert("NO ACTION DEFINED"),
  type = "button"             // button o submit (HTML)
}) {
  return (
    <button
      type={type}
      style={
        variant === "primary"
          ? StylesButtonPrimary
          : {
              ...StylesButtonSecondary,
              backgroundColor: "#ffffff",
              cursor: "pointer",
            }
      }
      onClick={action}
    >
      {text}
    </button>
  );
}

export default Button;