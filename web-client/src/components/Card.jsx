// src/components/Card.jsx
export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-[#1a1a1a] border border-[#00eaff33] p-4 rounded-xl shadow-lg ${className}`}>
      {children}
    </div>
  );
}
