// src/components/Select.jsx
export default function Select({ className = "", children, ...props }) {
  return (
    <select
      {...props}
      className={
        `bg-[#1a1a1a] border border-gray-700 rounded-lg px-3 py-2 
         text-white focus:border-[#00eaff] outline-none transition ` + className
      }
    >
      {children}
    </select>
  );
}
