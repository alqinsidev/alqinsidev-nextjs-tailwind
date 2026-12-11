import { ReactNode } from 'react'

type Props = {
  name: string
  category: string
  icon: ReactNode
}

const SkillTile = ({ name, category, icon }: Props) => {
  return (
    <div className='tactile-card flex items-center gap-3 rounded-2xl border-2 border-b-4 border-yellow-300 border-b-yellow-400 bg-white p-4'>
      <div className='flex items-center gap-3'>
        <div className='flex h-11 w-11 items-center justify-center rounded-xl border-2 border-sky-200 bg-sky-100 text-base text-sky-600'>
          {icon}
        </div>
        <div>
          <div className='text-sm font-extrabold text-gray-800'>{name}</div>
          <div className='text-[11px] font-bold uppercase tracking-wider text-gray-400'>
            {category}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkillTile
