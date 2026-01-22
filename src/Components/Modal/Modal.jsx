import React from 'react'

const Modal = (props) => {
    const { IsOpen, onClose, title, children } = props;
    if (!IsOpen) return null;

return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded shadow-lg w-1/3">
            <h2 className="text-xl mb-4">{title}</h2>
            <div className="mb-4">{children}</div>
        </div>
    </div>
)
}

export default Modal