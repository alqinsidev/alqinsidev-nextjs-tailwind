const Logo = ({ href = '/' }: { href?: string }) => {
  return (
    <a
      href={href}
      className='tactile-press flex items-center overflow-hidden rounded-2xl border-2 border-b-4 border-sky-600 border-b-sky-700 text-base font-extrabold tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 md:text-lg'
    >
      <span className='bg-sky-500 px-2.5 py-1 text-white md:px-3'>alqinsi</span>
      <span className='bg-yellow-300 px-2 py-1 text-gray-800 md:px-2.5'>
        dev
      </span>
    </a>
  )
}

export default Logo
