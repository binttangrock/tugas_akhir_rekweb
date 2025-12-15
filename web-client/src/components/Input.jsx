// Pastikan komponen menerima props 'className'
export default function Input({ className, ...props }) {
    return (
        <input
            {...props}
            // GABUNGKAN CLASS DARI PARENT DENGAN STYLING DASAR
            className={`
                p-3 w-full rounded-md text-white 
                bg-[#1a1a1a] border-b border-b-gray-700 
                focus:border-b-[#00eaff] focus:ring-0
                ${className} 
            `}
        />
    );
}