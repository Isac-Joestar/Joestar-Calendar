import { MdOutlineKeyboardDoubleArrowRight } from 'react-icons/md'

interface ButtonFormsProps {
  title: string
  next?: boolean
  onClick?: () => void
}

function ButtonForms({ title, next, onClick }: ButtonFormsProps) {
  return (
    <button
      onClick={onClick}
      type="submit"
      className="w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] bg-blue-600 mt-25 mb-2 cursor-pointer"
    >
      <p className="text-white font-semibold test-16px">{title}</p>

      {next && (
        <p className="text-2xl text-white">
          <MdOutlineKeyboardDoubleArrowRight />
        </p>
      )}
    </button>
  )
}

export default ButtonForms
