import React from "react";
import styles from "./styles.module.scss";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  color?: "blue" | "green";
  children: React.ReactNode;
};

export const Button: React.FC<ButtonProps> = ({
  color = "blue",
  children,
  className = "",
  disabled,
  ...props
}) => {
  const buttonClasses = [
    styles.button,
    styles[`button--${color}`],
    disabled ? styles["button--disabled"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={buttonClasses} disabled={disabled} {...props}>
      {children}
    </button>
  );
};
