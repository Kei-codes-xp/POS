export default function Button({ label, variant = 'primary' }) {

    const variants = {
        primary: {
            backgroundColor: '#2563eb',
            color: '#ffffff',
        },
        secondary: {
            backgroundColor: '#64748b',
            color: '#ffffff',
        },
        danger: {
            backgroundColor: '#dc2626',
            color: '#ffffff',
        },
        success: {
            backgroundColor: '#16a34a',
            color: '#ffffff',
        },
    };

    const baseStyle = {
        padding: '10px 20px',
        border: 'none',
        borderRadius: '6px',
        fontSize: '14px',
        cursor: 'pointer',
    };

    const buttonStyle = {
        ...baseStyle,
        ...(variants[variant] || variants.primary),
    };

    return (
        <button style={buttonStyle}>
            {label}
        </button>
    );
}
