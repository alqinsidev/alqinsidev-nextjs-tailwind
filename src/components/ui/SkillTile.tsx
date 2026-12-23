import { ReactNode } from 'react'

type Props = {
  name: string
  category: string
  detail?: string
  icon: ReactNode
}

const SkillTile = ({ name, category, detail, icon }: Props) => {
  return (
    <div className='flex items-start gap-4 rounded-2xl border border-b-4 border-yellow-200/90 border-b-yellow-300 bg-white p-5 md:p-6'>
      <div
        aria-hidden='true'
        className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-base text-sky-600'
      >
        {icon}
      </div>
      <div className='min-w-0'>
        <div className='text-sm font-extrabold text-gray-900'>{name}</div>
        <div className='mt-0.5 text-xs font-semibold text-sky-700'>
          {category}
        </div>
        {detail && (
          <p className='mt-2 font-mono text-xs text-gray-500'>{detail}</p>
        )}
      </div>
    </div>
  )
}

export default SkillTile
