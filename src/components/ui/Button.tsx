import React, { type ReactElement } from "react";

type Variants = "primary" | "secondary";

export interface ButtonProps {
  variant: Variants;
  size: "sm" | "md" | "lg";
  text: string;
  startIcon?: ReactElement;
  endIcon?: ReactElement;
  onClick?: () => void;
  fullWidth?: boolean;
  loading?: boolean;
}

const variantStyle = {
  primary: "bg-purple-600 text-white",
  secondary: "bg-purple-200 text-purple-600",
};

const sizeStyles = {
  sm: "px-4 py-2",
  md: "px-6 py-4",
  lg: "p-6",
};

const defaultStyle =
  "rounded-md flex justify-center items-center gap-2 font-normal cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

const Button = (props: ButtonProps) => {
  return (
    <button
      className={`${variantStyle[props.variant]} ${defaultStyle} ${sizeStyles[props.size]} ${props.fullWidth && "w-full"}`}
      disabled={props.loading}
      onClick={props.onClick}
    >
      {props.startIcon && props.startIcon}
      {props.text}
      {props.endIcon && props.endIcon}
    </button>
  );
};

export default Button;
