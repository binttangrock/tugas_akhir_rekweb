// Pastikan komponen menerima props 'className'
export default function Button({ className, children, ...props }) {
    return (
        <button
            {...props}
            // GABUNGKAN CLASS DARI PARENT DENGAN STYLING DASAR
            className={`
                px-4 py-2 font-bold rounded-lg transition duration-300 ease-in-out
                ${className} 
            `}
        >
            {children}
        </button>
    );
}