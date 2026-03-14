import { motion } from 'framer-motion'
import { Card, CardContent } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { blogPosts } from '../data'
import { CalendarDays, User } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

export default function Reviews() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14"
      >
        <p className="font-body text-sm font-medium tracking-widest text-[#1CA3C4] uppercase mb-3">
          Opinions & Discoveries
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#4A1D88] mb-4">
          Reviews & Spotlights
        </h1>
        <p className="font-body text-gray-500 max-w-xl mx-auto">
          Honest reviews, passionate spotlights, and the occasional gentle evisceration. All written with love.
        </p>
      </motion.div>

      {/* Posts list */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-5"
      >
        {blogPosts.map((post) => (
          <motion.div key={post.id} variants={item} whileHover={{ scale: 1.01 }}>
            <Card className="border border-gray-100 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-row gap-0">
                  {/* Thumbnail */}
                  <div className="flex-shrink-0 w-24 sm:w-32">
                    <div className="aspect-square h-full overflow-hidden">
                      <img
                        src={post.bookCoverUrl}
                        alt={post.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <Badge variant={post.type === 'Spotlight' ? 'teal' : 'purple'}>
                          {post.type}
                        </Badge>
                      </div>
                      <h2 className="font-heading text-base sm:text-lg font-semibold text-[#1E293B] mb-2 leading-snug">
                        {post.title}
                      </h2>
                      <p className="font-body text-sm text-gray-500 leading-relaxed line-clamp-2 sm:line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50 flex-wrap">
                      <span className="flex items-center gap-1.5 font-body text-xs text-gray-400">
                        <User size={12} />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1.5 font-body text-xs text-gray-400">
                        <CalendarDays size={12} />
                        {new Date(post.date).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
