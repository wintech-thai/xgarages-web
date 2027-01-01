import { FaLine } from 'react-icons/fa6'

export function LineIcon({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-[22%] bg-[#06C755] ${className}`}>
      <FaLine className="w-[78%] h-[78%] text-white" />
    </span>
  )
}
