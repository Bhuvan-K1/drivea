import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";

export function Dropdown({ trigger, children, align = "right", className = "" }) {
    const [isOpen, setIsOpen] = useState(false);
    const [position, setPosition] = useState(null);
    const dropdownRef = useRef(null);
    const menuRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (event) => {
            const clickedTrigger = dropdownRef.current?.contains(event.target);
            const clickedMenu = menuRef.current?.contains(event.target);
            if (!clickedTrigger && !clickedMenu) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    useLayoutEffect(() => {
        if (!isOpen) return;

        const updatePosition = () => {
            const triggerElement = dropdownRef.current;
            const menuElement = menuRef.current;
            if (!triggerElement || !menuElement) return;

            const triggerRect = triggerElement.getBoundingClientRect();
            const menuRect = menuElement.getBoundingClientRect();
            const padding = 8;
            const gap = 8;
            const maxLeft = Math.max(padding, window.innerWidth - menuRect.width - padding);
            const desiredLeft = align === "right"
                ? triggerRect.right - menuRect.width
                : triggerRect.left;
            const left = Math.min(Math.max(padding, desiredLeft), maxLeft);

            let top = triggerRect.bottom + gap;
            if (top + menuRect.height > window.innerHeight - padding) {
                top = triggerRect.top - menuRect.height - gap;
            }
            top = Math.min(Math.max(padding, top), Math.max(padding, window.innerHeight - menuRect.height - padding));

            setPosition({ left, top });
        };

        updatePosition();
        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, true);
        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition, true);
        };
    }, [isOpen, align]);

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            <div
                onClick={() => {
                    setPosition(null);
                    setIsOpen((open) => !open);
                }}
            >
                {trigger}
            </div>

            {isOpen && createPortal(
                <div
                    ref={menuRef}
                    className={`fixed w-56 max-h-[calc(100vh-1rem)] overflow-y-auto rounded-xl bg-white border border-slate-200 py-1.5 z-50 animate-fade-in ${className}`}
                    style={{
                        left: position?.left ?? 0,
                        top: position?.top ?? 0,
                        visibility: position ? "visible" : "hidden",
                    }}
                    onClick={() => setIsOpen(false)}
                >
                    {children}
                </div>,
                document.body
            )}
        </div>
    );
}

export function DropdownItem({ children, icon: Icon, onClick, danger = false, disabled = false }) {
    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2.5 transition ${
                danger ? "text-red-600 hover:bg-red-50 hover:text-red-700" : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
            {Icon && <Icon className="size-4 shrink-0" />}
            <span>{children}</span>
        </button>
    );
}
