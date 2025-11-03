import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

interface Props {
  label: string
  type?: string
  placeholder?: string
  required?: boolean
  name: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function InputForms({
  label,
  type = 'text',
  placeholder = '',
  required = false,
  name,
  value,
  onChange,
}: Props) {
  const [showPassword, setShowPassword] = useState(false)

  const isPassword = type === 'password'

  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="flex items-center justify-between">
        <label className="font-medium text-sm text-gray-700 w-full flex flex-row items-end justify-between pr-1">
          {label}
          {required && <span className="text-red-500 ml-1 leading-1">*</span>}
        </label>
      </div>

      <div className="relative">
        <input
          name={name}
          type={isPassword && showPassword ? 'text' : type}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
          className="w-full border border-gray-300 rounded-[7px] px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  )
}

export default InputForms
