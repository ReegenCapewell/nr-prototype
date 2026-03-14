import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Star } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { volumes, blogPosts } from '../data'

const latestVolume = volumes[volumes.length - 1]
const featuredPost = blogPosts.find((p) => p.type === 'Spotlight') || blogPosts[0]

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Hero */}
      <section className="text-center py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-body text-sm font-medium tracking-widest text-[#1CA3C4] uppercase mb-4">
            A Digital Fantasy Magazine
          </p>
          <motion.h1
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-[#4A1D88] leading-tight mb-6"
          >
            Welcome to<br />
            <span className="text-[#1CA3C4]">The Nonsense Realm</span>
          </motion.h1>
          <p className="font-body text-lg text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            A monthly celebration of dragons, witches, enchanted libraries, and all the beautifully absurd corners of fantasy and mythic fiction.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/volumes">
              <Button variant="primary" size="lg">
                <BookOpen size={20} />
                Browse Volumes
              </Button>
            </Link>
            <Link to="/reviews">
              <Button variant="outline" size="lg">
                <Star size={20} />
                Reviews & Spotlights
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Decorative floating orbs */}
        <div className="relative mt-16 h-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-20"
              style={{
                width: 12 + i * 8,
                height: 12 + i * 8,
                background: i % 2 === 0 ? '#1CA3C4' : '#4A1D88',
                left: `${25 + i * 25}%`,
              }}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
            />
          ))}
        </div>
      </section>

      {/* Quick Links Cards */}
      <section className="grid sm:grid-cols-2 gap-6 pb-12">
        {/* Latest Volume */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="h-full border border-gray-100 hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-48 overflow-hidden">
              <img
                src={latestVolume.coverImageUrl}
                alt={latestVolume.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-[#1CA3C4] text-white text-xs font-medium px-2.5 py-1 rounded-full font-body">
                  Latest Issue #{latestVolume.issueNumber}
                </span>
              </div>
            </div>
            <CardHeader>
              <CardTitle>{latestVolume.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-body text-gray-500 text-sm mb-4">
                {latestVolume.mockContent[0].slice(0, 140)}...
              </p>
              <Link to="/volumes">
                <Button variant="primary" size="sm">
                  Read Now <ArrowRight size={16} />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>

        {/* Featured Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="h-full border border-gray-100 hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-48 overflow-hidden">
              <img
                src={featuredPost.bookCoverUrl}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-[#4A1D88] text-white text-xs font-medium px-2.5 py-1 rounded-full font-body">
                  Featured Spotlight
                </span>
              </div>
            </div>
            <CardHeader>
              <CardTitle>{featuredPost.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-body text-gray-500 text-sm mb-4">
                {featuredPost.excerpt.slice(0, 140)}...
              </p>
              <Link to="/reviews">
                <Button variant="secondary" size="sm">
                  Read More <ArrowRight size={16} />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </div>
  )
}
