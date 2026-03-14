import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Columns, AlignLeft } from 'lucide-react'
import Dialog from '../components/ui/Dialog'
import { Tabs, TabsList, TabsTrigger } from '../components/ui/Tabs'
import { volumes, Volume } from '../data'

function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.innerWidth < 768)
  useEffect(() => {
    const handler = () => setMobile(window.innerWidth < 768)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return mobile
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

function MagazineReader({ volume }: { volume: Volume }) {
  const half = Math.ceil(volume.mockContent.length / 2)
  const left = volume.mockContent.slice(0, half)
  const right = volume.mockContent.slice(half)
  return (
    <div className="grid grid-cols-2 gap-8 p-8 font-body text-sm text-[#1E293B] leading-relaxed">
      <div className="space-y-4 border-r border-gray-200 pr-6">
        {left.map((para, i) => <p key={i}>{para}</p>)}
      </div>
      <div className="space-y-4 pl-2">
        {right.map((para, i) => <p key={i}>{para}</p>)}
      </div>
    </div>
  )
}

function ArticleReader({ volume }: { volume: Volume }) {
  return (
    <div className="p-6 sm:p-8 space-y-6 font-body text-sm text-[#1E293B] leading-relaxed max-w-prose mx-auto">
      {volume.mockContent.map((para, i) => (
        <div key={i}>
          {i === 1 && (
            <img
              src={volume.coverImageUrl}
              alt={volume.title}
              className="w-full aspect-[2/3] object-cover rounded-xl shadow-lg mb-6 max-h-64 object-top"
            />
          )}
          <p>{para}</p>
        </div>
      ))}
    </div>
  )
}

export default function Volumes() {
  const [selected, setSelected] = useState<Volume | null>(null)
  const [mode, setMode] = useState<'magazine' | 'article'>('magazine')
  const isMobile = useIsMobile()

  const handleOpen = (vol: Volume) => {
    setSelected(vol)
    setMode(isMobile ? 'article' : 'magazine')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14"
      >
        <p className="font-body text-sm font-medium tracking-widest text-[#1CA3C4] uppercase mb-3">
          The Archive
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#4A1D88] mb-4">
          Volumes
        </h1>
        <p className="font-body text-gray-500 max-w-xl mx-auto">
          Every issue of The Nonsense Realm, from our inaugural dragon-fuelled debut to the latest chapter of our story.
        </p>
      </motion.div>

      {/* Grid of covers */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-8"
      >
        {volumes.map((vol) => (
          <motion.div
            key={vol.id}
            variants={item}
            className="group cursor-pointer"
            onClick={() => handleOpen(vol)}
          >
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-lg group-hover:shadow-2xl group-hover:-translate-y-1.5 transition-all duration-300">
              <img
                src={vol.coverImageUrl}
                alt={vol.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Spine effect */}
              <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/20" />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="bg-[#1CA3C4] text-white text-xs px-2 py-0.5 rounded font-body">
                  Read
                </span>
              </div>
            </div>
            <div className="mt-3">
              <p className="font-body text-xs text-gray-400 mb-0.5">Issue #{vol.issueNumber}</p>
              <h3 className="font-heading text-base font-semibold text-[#1E293B] leading-snug">
                {vol.title}
              </h3>
              <p className="font-body text-xs text-gray-400 mt-0.5">
                {new Date(vol.publishDate).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Reader Dialog */}
      {selected && (
        <Dialog
          open={!!selected}
          onClose={() => setSelected(null)}
          className="w-full max-w-4xl max-h-[90vh]"
        >
          {/* Dialog header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 border-b border-gray-200 bg-white">
            <div className="flex items-center gap-3 pr-8">
              <BookOpen size={18} className="text-[#4A1D88] flex-shrink-0" />
              <div>
                <p className="font-body text-xs text-gray-400">Issue #{selected.issueNumber}</p>
                <h2 className="font-heading text-lg font-semibold text-[#1E293B] leading-tight">
                  {selected.title}
                </h2>
              </div>
            </div>
            {!isMobile && (
              <Tabs
                value={mode}
                onValueChange={(v) => setMode(v as 'magazine' | 'article')}
              >
                <TabsList>
                  <TabsTrigger value="magazine">
                    <span className="flex items-center gap-1.5">
                      <Columns size={14} /> Magazine
                    </span>
                  </TabsTrigger>
                  <TabsTrigger value="article">
                    <span className="flex items-center gap-1.5">
                      <AlignLeft size={14} /> Article
                    </span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            )}
          </div>

          {/* Dialog content */}
          <div className="overflow-y-auto flex-1">
            {(isMobile || mode === 'article') ? (
              <ArticleReader volume={selected} />
            ) : (
              <MagazineReader volume={selected} />
            )}
          </div>
        </Dialog>
      )}
    </div>
  )
}
