// components/InputField.jsx
import React, { useState } from "react";
import { MdOutlineEmail, MdLockOutline, MdVisibility, MdVisibilityOff } from "react-icons/md";

const iconMap = {
  email: MdOutlineEmail,
  password: MdLockOutline,
};

const InputField = ({
  label,
  type = "text",
  placeholder,
  icon,
  value,
  onChange,
  className = "",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const IconComponent = icon ? iconMap[icon] : null;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-xs font-medium text-gray-600">{label}</label>
      )}
      <div className="relative flex items-center">
        {IconComponent && (
          <span className="absolute left-3 text-gray-400 text-base">
            <IconComponent />
          </span>
        )}
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={[
            "w-full bg-gray-100 rounded-lg text-sm text-gray-700 placeholder-gray-400",
            "border border-transparent focus:border-teal-400 focus:bg-white focus:outline-none",
            "transition-all duration-150 py-2.5",
            IconComponent ? "pl-9 pr-4" : "px-4",
            isPassword ? "pr-10" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <MdVisibilityOff size={16} /> : <MdVisibility size={16} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default InputField;