import React from 'react'

const Button = (props) => {
    const {children, onClick, variant = 'primary', size = 'md'} = props;
    const baseClass = 'rounded-lg font-medium transition focus:outline-none m-4';
    const variantClasses = {
        primary: "bg-blue-900 hover:bg-blue-600 text-white",
        secondary: "bg-gray-800 hover:bg-gray-600 text-white"
    }
    const sizeClasses = {
        sm: "px-3 py-1 text-sm",
        md: "px-6 py-2 text-lg",
        lg: "px-8 py-3 text-xl"
    }
  return (
    <div>
        <button className={`${baseClass} ${variantClasses[variant]} ${sizeClasses[size]}`} onClick={onClick}>{children}</button>
    </div>
  )
}

export default Button