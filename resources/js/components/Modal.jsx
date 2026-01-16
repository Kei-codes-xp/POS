import React from "react";

const Modal = ({ isOpen, isClose, title, children, footer }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-20 flex items-center justify-center z-50" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="bg-white rounded-lg shadow-lg w-96">
                {title && (
                    <div className="px-4 py-2 ">
                        <h2 className="text-lg font-bold">{title}</h2>
                    </div>
                )}

                <div className="p-4">{children}</div>

                {footer && (
                    <div className="px-4 py-2  flex justify-end gap-2">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Modal;
