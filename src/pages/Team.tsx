import { motion } from 'framer-motion'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import { Card, CardContent } from '../components/ui/Card'
import { teamMembers } from '../data'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Team() {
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
          Behind the Pages
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#4A1D88] mb-4">
          Meet the Team
        </h1>
        <p className="font-body text-gray-500 max-w-xl mx-auto">
          The dedicated humans behind The Nonsense Realm—equal parts scholars, enthusiasts, and chaos agents.
        </p>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {teamMembers.map((member) => (
          <motion.div key={member.id} variants={item} whileHover={{ scale: 1.02 }}>
            <Card className="h-full border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="flex flex-col items-center text-center gap-4 pt-6">
                <Avatar
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-24 h-24 ring-4 ring-[#4A1D88]/10"
                />
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#1E293B] mb-1">
                    {member.name}
                  </h3>
                  <Badge variant="purple">{member.role}</Badge>
                </div>
                <p className="font-body text-sm text-gray-500 leading-relaxed">{member.bio}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
