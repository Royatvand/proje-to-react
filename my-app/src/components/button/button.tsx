import type { ComponentProps } from "react";
//از علامت & استفاده کردیم برای یعنی و و تایپ پرایمری دنجر ... بهشون میگیم یونیون تایپ
//برای اینکه تایپ هامون تمیز بشه بالا رنگ هارو تعریف کردیم بعد پاس دادیم
//یونیون تایپ چرا تعریف میکنیم برای زمانی که میخایم شرطی کنیم اگه فلان اتفاق افتاد فلان کار کن
type TVariant = "primary" | "danger" | "secondary" | "warning" | "success";

type TButton = ComponentProps<"button"> & {
  variant?: TVariant;
};

function Button({ children, variant, style, ...rest }: TButton) {
  return (
    <button
      {...rest}
      style={{
        borderRadius: "6px",
        padding: "4px 8px",
        ...style,
        ...checkVariant(variant),
      }}
    >
      {children}
    </button>
  );
}

export default Button;

function checkVariant(variant?: TVariant) {
  if (variant === "primary") {
    return { backgroundColor: "blue", color: "white" };
  }
}
