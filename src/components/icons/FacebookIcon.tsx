import { FaFacebookF } from 'react-icons/fa6'

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-[22%] bg-[#1877F2] ${className}`}>
      <FaFacebookF className="w-[55%] h-[55%] text-white" />
    </span>
  )
}
