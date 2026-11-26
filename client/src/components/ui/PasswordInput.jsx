import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import InputField from "./InputField";

const PasswordInput = ({ label = "Password", id = "password", ...props }) => {
  const [show, setShow] = useState(false);

  const toggle = (
    <button
      type="button"
      onClick={() => setShow((v) => !v)}
      className="text-text-placeholder hover:text-text-primary transition-colors"
    >
      {show ? <EyeOff size={16} /> : <Eye size={16} />}
    </button>
  );

  return (
    <InputField
      label={label}
      id={id}
      type={show ? "text" : "password"}
      rightElement={toggle}
      {...props}
    />
  );
};

export default PasswordInput;
