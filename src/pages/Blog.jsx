import { Link } from 'react-router-dom'

const Blog = () => {
  return (
    <div className="h-[90.8vh] w-full bg-zinc-800">
      <h1 className="text-6xl text-zinc-100 mb-8">Blog</h1>
      <Link className='px-4 py-2 text-lg text-zinc-100 rounded-lg bg-zinc-600 mr-4' to='/blog/blog1'>Blog 1</Link>
      <Link className='px-4 py-2 text-lg text-zinc-100 rounded-lg bg-zinc-600' to='/blog/blog2'>Blog 2</Link>
    </div>
  )
}

export default Blog
