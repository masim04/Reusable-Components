import React from "react";

const Card = (props) => {
const { children, title, footer, variant='shadow', className = '' } = props;

const baseClass = "p-10 h-80 font-semibold w-full border rounded";

const variantClasses = {
    shadow: "shadow-md border shadow-blue-400",
    outline: "border border-red-800",
};

return (
    <div className={`${baseClass} ${variantClasses[variant]} ${className}`}>
        <h2>{title}</h2>
        <div className="mb-2">{children}</div>
        <div>{footer}</div>
    </div>
);
};
export default Card;
