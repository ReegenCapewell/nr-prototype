export interface TeamMember {
  id: number
  name: string
  role: string
  bio: string
  imageUrl: string
}

export interface BlogPost {
  id: number
  type: 'Review' | 'Spotlight'
  title: string
  author: string
  bookCoverUrl: string
  excerpt: string
  date: string
}

export interface Volume {
  id: number
  title: string
  issueNumber: number
  coverImageUrl: string
  publishDate: string
  mockContent: string[]
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Seraphina Voss',
    role: 'Editor-in-Chief',
    bio: 'A lifelong devotee of high fantasy and mythological fiction, Seraphina founded The Nonsense Realm to give voice to the wonderfully strange. She has a particular weakness for talking dragons and unreliable narrators.',
    imageUrl: 'https://picsum.photos/seed/seraphina/400/400',
  },
  {
    id: 2,
    name: 'Dorian Ashcroft',
    role: 'Lead Writer & Reviewer',
    bio: 'Dorian has read more dragon-themed novels than any human should reasonably admit. His reviews are equal parts scholarly analysis and gleeful chaos. He is also the resident keeper of the office goldfish, Merlin.',
    imageUrl: 'https://picsum.photos/seed/dorian/400/400',
  },
  {
    id: 3,
    name: 'Lyra Moonwhisper',
    role: 'Art Director',
    bio: 'Lyra brings the visual magic. With a background in illuminated manuscripts and digital illustration, she crafts the layouts and cover art that make every issue feel like it arrived from another dimension—the good kind.',
    imageUrl: 'https://picsum.photos/seed/lyramoon/400/400',
  },
  {
    id: 4,
    name: 'Tobias Grim',
    role: 'Spotlight Correspondent',
    bio: 'Tobias haunts libraries the way others haunt coffee shops. He specialises in unearthing forgotten gems of magical realism and mythic fiction, dragging them into the light for the world to appreciate.',
    imageUrl: 'https://picsum.photos/seed/tobiasgrim/400/400',
  },
]

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    type: 'Review',
    title: 'The Ember Court: A Blazing Triumph',
    author: 'Dorian Ashcroft',
    bookCoverUrl: 'https://picsum.photos/seed/embercourt/300/450',
    excerpt:
      'Few debut novels arrive with this much assured mythological weight. The Ember Court builds a dragon-ruled society with meticulous detail, and its protagonist—a reluctant fire-keeper—burns brilliantly on the page.',
    date: '2026-02-14',
  },
  {
    id: 2,
    type: 'Spotlight',
    title: 'Author Spotlight: Mira Valdene on Writing the Fae',
    author: 'Tobias Grim',
    bookCoverUrl: 'https://picsum.photos/seed/miravaldene/300/450',
    excerpt:
      'We sat down with Mira Valdene, author of the acclaimed Thornwood Accord series, to discuss her research into Celtic mythology, why she insists her Fae never grant easy wishes, and what comes next.',
    date: '2026-02-01',
  },
  {
    id: 3,
    type: 'Review',
    title: 'A Library of Lost Stars: Gorgeous but Slow',
    author: 'Dorian Ashcroft',
    bookCoverUrl: 'https://picsum.photos/seed/loststars/300/450',
    excerpt:
      'The celestial library at the heart of this novel is one of the most stunning settings committed to page this year. The plot to save it, however, meanders like a lost constellation. Beautiful but trying.',
    date: '2026-01-20',
  },
  {
    id: 4,
    type: 'Spotlight',
    title: 'The Cartographers of Dream: A Hidden Gem',
    author: 'Tobias Grim',
    bookCoverUrl: 'https://picsum.photos/seed/cartographers/300/450',
    excerpt:
      'Published quietly two years ago, The Cartographers of Dream has finally found its audience. Tobias argues it is one of the finest works of mythic cartography fiction in a generation. Yes, that is a genre.',
    date: '2026-01-05',
  },
  {
    id: 5,
    type: 'Review',
    title: "The Serpent's Crown: Epic Fantasy Done Right",
    author: 'Seraphina Voss',
    bookCoverUrl: 'https://picsum.photos/seed/serpentcrown/300/450',
    excerpt:
      "A thousand-page tome that earns every single page. The Serpent's Crown is a masterwork of political fantasy, weaving dragon-blood inheritance laws with genuinely surprising human drama. Read it immediately.",
    date: '2025-12-10',
  },
  {
    id: 6,
    type: 'Spotlight',
    title: 'Publisher Spotlight: Wyrmwood Press',
    author: 'Lyra Moonwhisper',
    bookCoverUrl: 'https://picsum.photos/seed/wyrmwood/300/450',
    excerpt:
      'Lyra profiles the small indie press that has been quietly publishing the most visually stunning editions of mythic fiction for the last decade. Their gilded spines alone are worth the price of admission.',
    date: '2025-11-28',
  },
  {
    id: 7,
    type: 'Review',
    title: 'Featherweight: When Magic Fails to Lift Off',
    author: 'Dorian Ashcroft',
    bookCoverUrl: 'https://picsum.photos/seed/featherweight/300/450',
    excerpt:
      "Despite a compelling premise—a gryphon who has lost the ability to fly seeks a mythical cure—Featherweight never quite gets airborne itself. The magic system feels underexplained and the pacing is uneven.",
    date: '2025-11-15',
  },
  {
    id: 8,
    type: 'Spotlight',
    title: 'The Bestiary Illustrators Keeping Magic Alive',
    author: 'Lyra Moonwhisper',
    bookCoverUrl: 'https://picsum.photos/seed/bestiary/300/450',
    excerpt:
      'From illuminated manuscripts to modern graphic novels, Lyra traces the long lineage of artists who have dedicated their careers to depicting the creatures of myth and magic with reverence, detail, and wonder.',
    date: '2025-10-30',
  },
]

export const volumes: Volume[] = [
  {
    id: 1,
    title: 'The Dragon Issue',
    issueNumber: 1,
    coverImageUrl: 'https://picsum.photos/seed/vol1dragon/400/600',
    publishDate: '2025-07-01',
    mockContent: [
      "Welcome to the very first issue of The Nonsense Realm. We began this magazine as a love letter to the fantastical, the mythic, and the beautifully absurd. In this inaugural edition, we dive headlong into the world of dragons—not as mere monsters, but as complex, ancient intelligences who have shaped human mythology for millennia.",
      "Our lead essay examines the linguistic roots of the word 'dragon' across cultures, from the Greek 'drákōn' (meaning 'to see clearly') to the Sanskrit 'ahi' (the serpent). What strikes the philologist immediately is that dragons are almost universally associated with vision, wisdom, and an uncanny perception that mortals lack.",
      "Dorian Ashcroft reviews three recent dragon-centric novels, finding that modern fantasy has finally moved beyond the treasure-hoarding beast of Tolkien's era. Today's fictional dragons are bureaucrats, diplomats, and reluctant heroes. One remarkable new novel features a dragon who works as a municipal archivist in a city that does not officially acknowledge his existence.",
      "Lyra Moonwhisper presents our first visual essay: a curated gallery of dragon illustrations spanning five centuries. From the coiled, menacing wyrms of medieval bestiaries to the sinuous, cloud-dancing dragons of Chinese scrollwork, she traces how humanity's artistic relationship with these creatures reveals our own evolving relationship with power and the unknown.",
      "In our Letters from the Realm column—new this issue—readers have written in with their earliest dragon memories. The responses were overwhelming. There is something universal in the child who first encounters a dragon in a storybook and feels not fear, but recognition, as though meeting a very old friend.",
      "We close this first issue with Tobias Grim's spotlight on the Dragon Riders of Pern series, arguing that Anne McCaffrey's work was more radically feminist than readers of its era often credited. The partnership between rider and dragon, he argues, was never really about domination—it was always about trust.",
    ],
  },
  {
    id: 2,
    title: 'Enchanted Libraries',
    issueNumber: 2,
    coverImageUrl: 'https://picsum.photos/seed/vol2library/400/600',
    publishDate: '2025-08-01',
    mockContent: [
      "Libraries in fantasy fiction occupy a peculiar and beloved space. They are simultaneously the most mundane of settings—rows of shelves, whispering readers, a stern librarian—and the most explosively dangerous. The Nonsense Realm's second issue is dedicated entirely to the enchanted library as a literary device, a cultural symbol, and a genuine architectural fantasy.",
      "The issue opens with a sprawling essay by Seraphina Voss entitled 'Why We Dream of Living Libraries.' She argues that the enchanted library—one where books speak, shelves rearrange themselves, and the right volume always finds the reader who needs it—is not escapism but a profound statement about how we wish knowledge actually worked: responsive, alive, and fundamentally on our side.",
      "We examine the Unseen University Library from Terry Pratchett's Discworld, the Library of Babel from Borges, the Hogwarts library, and the great Library of Alexandria as it appears in dozens of fantastical retellings. Each version tells us something different about the culture that imagined it and what that culture feared losing.",
      "Dorian reviews five recent novels where the library itself functions as a primary character. His favorite—which he refuses to spoil—features a library that is also sentient, deeply passive-aggressive, and apparently holds a grudge against readers who dog-ear pages. He finds it entirely relatable.",
      "Lyra presents the visual centrepiece of this issue: a detailed illustrated map of a fictional Grand Archive, complete with its Forbidden Wing, its Whispering Gallery, and the infamous Room of First Editions where the books are allegedly still being written by their authors' ghosts.",
      "Tobias closes the issue with a meditation on the personal library—the home bookshelf as a private mythology. He argues that the books we choose to keep, display, and return to constitute a kind of enchanted library of the self: a collection that reflects not who we are, but who we are trying to become.",
    ],
  },
  {
    id: 3,
    title: 'Witches & Wonders',
    issueNumber: 3,
    coverImageUrl: 'https://picsum.photos/seed/vol3witch/400/600',
    publishDate: '2025-09-01',
    mockContent: [
      "The witch is the most persistently reinvented figure in all of fantasy literature. From the crone at the forest's edge to the revolutionary, from the healer to the scapegoat, the witch carries within her a thousand years of cultural anxiety, projection, and—increasingly—triumphant reclamation. This issue of The Nonsense Realm is her domain.",
      "Seraphina's opening essay traces the literary witch from the earliest folk tales through the Malleus Maleficarum's paranoid demonology, through Shakespeare and the fairy tale collectors, to the modern fantasy witch who is more likely to run an herb shop with excellent ratings on a fictional Yelp than to dance at a sabbat. Each reinvention, she argues, tells us exactly what a given era feared and desired from powerful women.",
      "We conduct an extended roundtable with three contemporary fantasy authors who have all placed witches at the centre of their work. The conversation ranges from research methods (one spent six months studying historical herbalism; another consulted extensively with modern practitioners of Wicca) to the ethics of reclaiming a historically weaponised identity.",
      "Dorian reviews the latest wave of cozy witch fiction, a subgenre he approaches with some trepidation and leaves with genuine affection. 'The cozy witch novel,' he admits in print for the first time, 'is doing something quietly radical: it insists that magic should make life better, not more dramatic. After years of epic fantasy, this is extremely refreshing.'",
      "The visual essay this month, curated by Lyra, focuses on the iconography of the witch's space: the cottage, the apothecary, the tower room. She finds that across centuries of illustration, these spaces share a visual language of productive clutter, of tools in use, of a life organized entirely around the work of knowing things.",
      "Tobias concludes with a spotlight on under-read witches of classic literature—figures from non-Western traditions and pre-modern texts who have not yet received the modern fantasy reassessment they deserve. He makes a compelling case for several, and readers responded with enthusiasm in our subsequent Letters column.",
    ],
  },
  {
    id: 4,
    title: 'Mythic Seas',
    issueNumber: 4,
    coverImageUrl: 'https://picsum.photos/seed/vol4ocean/400/600',
    publishDate: '2025-10-01',
    mockContent: [
      "Below the surface of every ocean in every mythology lies a world more strange and more ancient than anything above it. The sea in myth is not merely a setting—it is a state of consciousness, a threshold between the known and the unknowable, a vast and indifferent intelligence that occasionally, terrifyingly, pays attention to you.",
      "This issue of The Nonsense Realm descends into the mythic sea in all its forms: the abyssal terror of Lovecraftian oceanic horror, the baroque wonder of the mermaid traditions across Pacific, Atlantic, and Caribbean cultures, the philosophical weight of the Odyssean sea as a space of transformation, and the joyful absurdity of Pratchett's Ankh-Morpork seafaring.",
      "Seraphina's lead essay examines why the ocean is the single most consistent site of the monstrous across human mythology. From Leviathan to the Kraken, from the Charybdis to the Bermuda Triangle's pop-cultural mythology, the deep water has always been where we put the things we cannot face on dry land. She finds this deeply understandable and slightly hilarious.",
      "Dorian reviews six novels of oceanic fantasy published in the last three years, ranging from a Caribbean-set sea-witch story that he calls 'the most transportive read of the decade so far' to a Nordic mythological thriller that he admires more than he enjoys. He is honest about both.",
      "Our visual feature is a stunning collection of sea-monster illustrations from historical natural history texts, where the line between zoology and mythology was, to put it charitably, blurry. The creatures depicted are wondrous and alarming. Several appear to be heavily embellished real animals. Several others appear to be the illustrator's fever dreams given ink and parchment.",
      "Tobias closes with a meditation on the mermaid as a figure of specifically literary desire—the creature who exists at the edge of human understanding, beautiful and alien, who cannot quite come to land and whom we cannot quite follow into the water. He finds this liminal quality explains their persistent hold on our imaginations.",
    ],
  },
  {
    id: 5,
    title: 'The Fae Courts',
    issueNumber: 5,
    coverImageUrl: 'https://picsum.photos/seed/vol5fae/400/600',
    publishDate: '2025-11-01',
    mockContent: [
      "Nothing in the fantasy genre has enjoyed a more dramatic rehabilitation than the faeries. From the twee, flower-dwelling sprites of Victorian illustration to the genuinely terrifying, morally absolute beings of contemporary dark fantasy, the Fae have been thoroughly and delightfully reborn. This issue examines how and why.",
      "Seraphina begins with the history of fairy lore in the British Isles and Ireland, drawing on actual folklore collections to illustrate that the 'original' faeries were never remotely cute. They stole babies, made men dance to death, and operated according to a moral code so alien as to be functionally incomprehensible to ordinary humans. Victorian sanitization, she argues, was a dramatic step backward.",
      "The modern Fae renaissance—led by authors like Holly Black, Cassandra Clare, and a dozen others—has restored much of this original menace while adding a political sophistication that the old tales lacked. The Fae Court, with its rigid hierarchies, binding oaths, and baroque rules of power, has become a remarkably durable vehicle for exploring how power actually operates in the human world.",
      "Dorian reviews the five most recent entries in the Dark Fae subgenre, ranking them with a rubric he has invented specifically for this piece: how believably alien the Fae feel, how internally consistent the rules of their world are, and how successfully the author avoids what he calls 'Fae-in-name-only' syndrome, where the creatures are essentially just humans with pointed ears and better cheekbones.",
      "Lyra's visual essay this month explores Fae architecture across fantasy illustration—the impossible towers, the living-tree halls, the courts that seem to be growing even as you look at them. She is particularly interested in how illustrators convey age without decay, a fundamental quality of the immortal Fae.",
      "Tobias' spotlight covers an overlooked corner of the Fae tradition: the brownie, the hob, the household spirit. These domestic faeries, far from the glamorous courts, represent an older, more intimate relationship between humans and the uncanny—a relationship built not on awe but on mutual, cautious cohabitation.",
    ],
  },
  {
    id: 6,
    title: 'Year One: Looking Back',
    issueNumber: 6,
    coverImageUrl: 'https://picsum.photos/seed/vol6yearone/400/600',
    publishDate: '2025-12-01',
    mockContent: [
      "One year. Six issues. More words about dragons, witches, and enchanted libraries than any reasonable editorial team should have produced. And yet here we are, unrepentant, with a bumper anniversary issue that attempts to do three things: look back at what we have published, celebrate the community that has grown around this little magazine, and look forward to the Nonsense Realm's second year.",
      "Seraphina opens with a personal essay about founding the magazine—the initial conviction that there was an audience for serious, affectionate, slightly chaotic coverage of fantastical fiction; the terror of the first issue; the slowly dawning realization that not only was the audience there, but that it was enthusiastic, opinionated, and possessed of truly impressive knowledge of mythological trivia.",
      "We publish, with their permission, a selection of the best letters and responses we have received over the year. The range is extraordinary: a retired literature professor in Edinburgh who found us via a grandchild and has become one of our most rigorous correspondents; a teenager in Jakarta who is reading their way through our back-issue review recommendations; a working archivist who writes in to correct Dorian's footnotes with what can only be described as gleeful precision.",
      "Each member of the team contributes a short piece on the book that surprised them most this year—the one they expected to merely like and ended up genuinely loving, or the one they expected to love and found themselves respecting in a more complicated way. The results are revealing and occasionally embarrassing.",
      "Lyra presents the visual retrospective: a gallery of all the original illustrations commissioned over the year's six issues, with brief notes from the artists themselves on their process and the images they were trying to create. It is a record of a specific aesthetic project, self-consciously building a visual language for this particular corner of the fantasy world.",
      "We close, as we always do, with Tobias—and he closes, appropriately, with a list. Sixty books that defined the Nonsense Realm's first year of reading: the classics we returned to for context, the new releases we championed, the forgotten gems we unearthed, and the few we read so we could tell you, honestly, that you don't have to. It is a list we stand behind completely and will absolutely argue about in year two.",
    ],
  },
]
