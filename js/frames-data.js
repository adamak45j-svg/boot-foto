/* =========================================================
   FUNFRAME STUDIO – 93+ Unique Inspired Frame Definitions
   All artwork is original & procedurally rendered on Canvas.
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});

  const CATEGORIES = [
    { id: 'animation', i18nKey: 'catAnimation', emoji: '🎬', tint: 'linear-gradient(135deg,#FFE3EC,#FFF5D6)' },
    { id: 'cartoon', i18nKey: 'catCartoon', emoji: '🧸', tint: 'linear-gradient(135deg,#FFE8F7,#E5F3FF)' },
    { id: 'anime', i18nKey: 'catAnime', emoji: '⚡', tint: 'linear-gradient(135deg,#EFE5FF,#FFE4EC)' },
    { id: 'aesthetic', i18nKey: 'catAesthetic', emoji: '🌸', tint: 'linear-gradient(135deg,#E2F1FF,#F5E6FF)' },
    { id: 'friendship', i18nKey: 'catFriendship', emoji: '🎉', tint: 'linear-gradient(135deg,#FFF3D1,#FFE3F0)' },
    { id: 'gaming', i18nKey: 'catGaming', emoji: '🎮', tint: 'linear-gradient(135deg,#DCFFF3,#E3EAFF)' }
  ];

  /*
    Each frame specifies:
    - id: unique slug
    - name: display name
    - inspired: subtle inspired vibe subtitle
    - category: one of CATEGORIES.id
    - tags: searchable keywords (including original theme names for easy discovery)
    - bg: [color1, color2] gradient background
    - accent, secondary, textColor, borderStyle
    - pattern: background art pattern key
    - motif: corner & header/footer illustration key
    - font: 'Fredoka' | 'Playfair Display' | 'Space Mono' | 'Caveat'
    - headerText, footerText, emoji
    - trending, isNew flags
  */
  const FRAMES = [
    // ==================== A. ANIMATION & MOVIE (20) ====================
    {
      id: 'toy-box-space', name: 'Toy Box Space', inspired: 'Toy Story Vibe', category: 'animation',
      tags: 'toy story space clouds cowboy rocket stars',
      bg: ['#6CC6FF', '#9BE0FF'], accent: '#FFD43B', secondary: '#FF4D4D', textColor: '#1E2952',
      borderStyle: 'checkered-toy', pattern: 'clouds', motif: 'rocket-stars',
      font: 'Fredoka', headerText: 'TO INFINITY & BEYOND!', footerText: 'TOY BOX STUDIO', emoji: '🚀', trending: true
    },
    {
      id: 'turbo-racing-95', name: 'Turbo Racing 95', inspired: 'Cars Racing Vibe', category: 'animation',
      tags: 'cars lightning racing road checkered flag automotive',
      bg: ['#262936', '#D92626'], accent: '#FFD12E', secondary: '#FFFFFF', textColor: '#FFFFFF',
      borderStyle: 'racing-curb', pattern: 'asphalt', motif: 'checkered-flags',
      font: 'Space Mono', headerText: 'SPEEDWAY 95', footerText: 'FINISH LINE', emoji: '🏎️', trending: true
    },
    {
      id: 'cyber-mecha-grid', name: 'Cyber Mecha Grid', inspired: 'Transformers Vibe', category: 'animation',
      tags: 'transformers mecha robot futuristic cyber neon',
      bg: ['#182038', '#2C3A63'], accent: '#38E8FF', secondary: '#FF3B6B', textColor: '#EAF8FF',
      borderStyle: 'mecha-bevel', pattern: 'circuit', motif: 'mecha-hud',
      font: 'Space Mono', headerText: 'CYBER CORE // MK-V', footerText: 'AUTOBOT MODE', emoji: '🤖', isNew: true
    },
    {
      id: 'banana-buddy-denim', name: 'Banana Buddy Denim', inspired: 'Minions Vibe', category: 'animation',
      tags: 'minions yellow blue denim goggles banana',
      bg: ['#FFE246', '#FFD026'], accent: '#2D6CDF', secondary: '#222638', textColor: '#1E2540',
      borderStyle: 'denim-stitch', pattern: 'polka-banana', motif: 'goggles',
      font: 'Fredoka', headerText: 'BELLO!! 🍌', footerText: 'BANANA SQUAD', emoji: '🍌', trending: true
    },
    {
      id: 'bikini-reef-bubbles', name: 'Sea Sponge Bubbles', inspired: 'SpongeBob Vibe', category: 'animation',
      tags: 'spongebob ocean bubbles pineapple sea floral',
      bg: ['#4CC9FF', '#2898E8'], accent: '#FFE64D', secondary: '#FF7EC3', textColor: '#FFFFFF',
      borderStyle: 'wavy-sea', pattern: 'bubbles', motif: 'sea-flowers',
      font: 'Fredoka', headerText: 'OCEAN VIBES', footerText: 'BUBBLE REEF', emoji: '🫧'
    },
    {
      id: 'emotion-memory-orbs', name: 'Emotion Memory Orbs', inspired: 'Inside Out Vibe', category: 'animation',
      tags: 'inside out orbs pastel emotions joy rainbow',
      bg: ['#2E2157', '#5E3FA3'], accent: '#FFE066', secondary: '#67D4FF', textColor: '#FFFFFF',
      borderStyle: 'glow-orbs', pattern: 'bokeh-orbs', motif: 'memory-orbs',
      font: 'Fredoka', headerText: 'CORE MEMORY', footerText: 'HAPPY THOUGHTS', emoji: '🔮', isNew: true
    },
    {
      id: 'coral-reef-explorer', name: 'Coral Reef Explorer', inspired: 'Finding Nemo Vibe', category: 'animation',
      tags: 'finding nemo ocean coral clownfish sea',
      bg: ['#0E74B8', '#38B6E8'], accent: '#FF7A2F', secondary: '#FFFFFF', textColor: '#FFFFFF',
      borderStyle: 'clown-stripe', pattern: 'sunbeams', motif: 'coral-reef',
      font: 'Fredoka', headerText: 'JUST KEEP SWIMMING', footerText: 'REEF EXPLORER', emoji: '🐠'
    },
    {
      id: 'monstrous-doorway', name: 'Monstrous Doorway', inspired: 'Monsters Inc. Vibe', category: 'animation',
      tags: 'monsters inc doors teal purple fur cute',
      bg: ['#45D6C9', '#8C62E8'], accent: '#FFE066', secondary: '#FF73A1', textColor: '#FFFFFF',
      borderStyle: 'fuzzy-dots', pattern: 'polka-spots', motif: 'closet-doors',
      font: 'Fredoka', headerText: 'LAUGH FLOOR', footerText: 'DOOR #2319', emoji: '🚪'
    },
    {
      id: 'jade-dragon-dojo', name: 'Jade Dragon Dojo', inspired: 'Kung Fu Panda Vibe', category: 'animation',
      tags: 'kung fu panda dojo bamboo lantern scroll',
      bg: ['#F5E4C3', '#E8C58E'], accent: '#C92A2A', secondary: '#2D6A4F', textColor: '#3A2318',
      borderStyle: 'bamboo-frame', pattern: 'ink-clouds', motif: 'lanterns',
      font: 'Playfair Display', headerText: 'DRAGON WARRIOR', footerText: 'JADE DOJO', emoji: '🐼'
    },
    {
      id: 'safari-sunset-squad', name: 'Safari Sunset Squad', inspired: 'Madagascar Vibe', category: 'animation',
      tags: 'madagascar safari jungle zebra tropical',
      bg: ['#FFB443', '#FF784F'], accent: '#2D6A4F', secondary: '#261C15', textColor: '#261C15',
      borderStyle: 'zebra-trim', pattern: 'tropical-leaves', motif: 'palm-leaves',
      font: 'Fredoka', headerText: 'MOVE IT! 🌴', footerText: 'SAFARI CREW', emoji: '🦁'
    },
    {
      id: 'enchanted-swamp-tale', name: 'Storybook Fairytale', inspired: 'Shrek Vibe', category: 'animation',
      tags: 'shrek fairytale storybook forest green castle',
      bg: ['#A3D977', '#6AB04C'], accent: '#FFF0B3', secondary: '#6D4C41', textColor: '#243B1B',
      borderStyle: 'wood-sign', pattern: 'clover', motif: 'storybook-crest',
      font: 'Playfair Display', headerText: 'ONCE UPON A SNAP', footerText: 'FAR FAR AWAY', emoji: '🏰'
    },
    {
      id: 'ice-crystal-palace', name: 'Ice Crystal Palace', inspired: 'Frozen Vibe', category: 'animation',
      tags: 'frozen ice snow crystal winter aurora blue',
      bg: ['#BFEFFF', '#7CC6FE'], accent: '#FFFFFF', secondary: '#A594F9', textColor: '#184A7A',
      borderStyle: 'frost-glow', pattern: 'snowflakes', motif: 'ice-crystals',
      font: 'Playfair Display', headerText: 'CRYSTAL MAGIC', footerText: 'WINTER PALACE', emoji: '❄️', trending: true
    },
    {
      id: 'metro-critter-city', name: 'Metro Critter City', inspired: 'Zootopia Vibe', category: 'animation',
      tags: 'zootopia city skyline paw pastel badge',
      bg: ['#A8E6CF', '#FFD3B6'], accent: '#FF8B94', secondary: '#4A5568', textColor: '#2D3748',
      borderStyle: 'city-stripe', pattern: 'paw-prints', motif: 'skyline-badge',
      font: 'Fredoka', headerText: 'ANYONE CAN SHINE', footerText: 'CRITTER METRO', emoji: '🐾'
    },
    {
      id: 'villain-gadget-lab', name: 'Gadget Lab Blueprint', inspired: 'Despicable Me Vibe', category: 'animation',
      tags: 'despicable me blueprint gears yellow black lab',
      bg: ['#2C303D', '#434A5E'], accent: '#FFD43B', secondary: '#74C0FC', textColor: '#FFF9DB',
      borderStyle: 'hazard-stripe', pattern: 'blueprint-grid', motif: 'gears',
      font: 'Space Mono', headerText: 'SECRET LAB #01', footerText: 'MEGA GADGET', emoji: '⚙️'
    },
    {
      id: 'viking-sky-dragon', name: 'Night Sky Dragon', inspired: 'How to Train Your Dragon Vibe', category: 'animation',
      tags: 'how to train your dragon night scales nordic viking',
      bg: ['#131B2E', '#243B55'], accent: '#64DFDF', secondary: '#FF9E44', textColor: '#E6F4F1',
      borderStyle: 'dragon-scales', pattern: 'starfield', motif: 'dragon-wings',
      font: 'Playfair Display', headerText: 'SKY RIDERS', footerText: 'DRAGON FLIGHT', emoji: '🐉'
    },
    {
      id: 'heroic-family-shield', name: 'Super Family Shield', inspired: 'The Incredibles Vibe', category: 'animation',
      tags: 'incredibles superhero red gold retro midcentury',
      bg: ['#C9182B', '#8F0F1E'], accent: '#FFD166', secondary: '#1D1E2C', textColor: '#FFFFFF',
      borderStyle: 'atomic-retro', pattern: 'diagonal-stripes', motif: 'hero-emblem',
      font: 'Fredoka', headerText: 'SUPER SQUAD', footerText: 'HERO MODE ON', emoji: '🦸'
    },
    {
      id: 'solar-bot-cosmos', name: 'Solar Bot Cosmos', inspired: 'WALL-E Vibe', category: 'animation',
      tags: 'wall-e robot space solar plant stars',
      bg: ['#1C2238', '#3B425E'], accent: '#F4A261', secondary: '#70E000', textColor: '#FAF0CA',
      borderStyle: 'rivet-metal', pattern: 'starfield', motif: 'sprout-bot',
      font: 'Space Mono', headerText: 'DIRECTIVE: SMILE', footerText: 'SOLAR BOT', emoji: '🌱'
    },
    {
      id: 'fiesta-marigold-night', name: 'Fiesta Marigold Night', inspired: 'Coco Vibe', category: 'animation',
      tags: 'coco marigold fiesta papel picado guitar',
      bg: ['#311859', '#5A248A'], accent: '#FF9F1C', secondary: '#FF4D8D', textColor: '#FFF5E1',
      borderStyle: 'papel-picado', pattern: 'marigold-petals', motif: 'fiesta-banner',
      font: 'Playfair Display', headerText: 'REMEMBER THIS!', footerText: 'MARIGOLD NIGHT', emoji: '🎸', isNew: true
    },
    {
      id: 'parisian-bistro-chef', name: 'Parisian Bistro Chef', inspired: 'Ratatouille Vibe', category: 'animation',
      tags: 'ratatouille paris bistro gingham chef',
      bg: ['#FFF6EA', '#FFE4D1'], accent: '#D62828', secondary: '#1D3557', textColor: '#2B2118',
      borderStyle: 'gingham-red', pattern: 'tiny-sparkles', motif: 'chef-paris',
      font: 'Playfair Display', headerText: 'BON APPÉTIT!', footerText: 'LE PETIT STUDIO', emoji: '🥐'
    },
    {
      id: 'aloha-ohana-hibiscus', name: 'Aloha Hibiscus Wave', inspired: 'Lilo & Stitch Vibe', category: 'animation',
      tags: 'lilo stitch aloha ohana hibiscus tropical beach',
      bg: ['#48CAE4', '#0096C7'], accent: '#FF6B9D', secondary: '#FFD166', textColor: '#FFFFFF',
      borderStyle: 'surf-stripe', pattern: 'waves', motif: 'hibiscus',
      font: 'Fredoka', headerText: 'ALOHA OHANA 🌺', footerText: 'ISLAND VIBES', emoji: '🌺'
    },

    // ==================== B. CARTOON & CUTE CHARACTERS (18) ====================
    {
      id: 'sweet-ribbon-kitty', name: 'Sweet Ribbon Kitty', inspired: 'Hello Kitty Vibe', category: 'cartoon',
      tags: 'hello kitty pink bow ribbon cute strawberry cat',
      bg: ['#FFD6E7', '#FFF0F6'], accent: '#FF4D8D', secondary: '#FFE066', textColor: '#7A1C4B',
      borderStyle: 'scallop-lace', pattern: 'polka-hearts', motif: 'kitty-bow',
      font: 'Fredoka', headerText: 'SWEET KITTY ♡', footerText: 'RIBBON CLUB', emoji: '🎀', trending: true
    },
    {
      id: 'punk-goth-bunny', name: 'Punk Goth Bunny', inspired: 'Kuromi Vibe', category: 'cartoon',
      tags: 'kuromi purple black gothic cute bunny skull heart',
      bg: ['#231936', '#462B6E'], accent: '#D580FF', secondary: '#FF66B2', textColor: '#FCE8FF',
      borderStyle: 'goth-lace', pattern: 'goth-hearts', motif: 'jester-bunny',
      font: 'Fredoka', headerText: 'CHEEKY CUTIE 🖤', footerText: 'PURPLE PUNK', emoji: '😈', trending: true
    },
    {
      id: 'strawberry-hood-bunny', name: 'Strawberry Hood Bunny', inspired: 'My Melody Vibe', category: 'cartoon',
      tags: 'my melody pink bunny strawberry lace cute',
      bg: ['#FFC2D9', '#FFE8F1'], accent: '#FF5C93', secondary: '#FFFFFF', textColor: '#7D2245',
      borderStyle: 'scallop-lace', pattern: 'tiny-berries', motif: 'melody-hood',
      font: 'Fredoka', headerText: 'BERRY SWEET ♡', footerText: 'PASTEL BUNNY', emoji: '🍓'
    },
    {
      id: 'fluffy-cloud-pup', name: 'Fluffy Cloud Pup', inspired: 'Cinnamoroll Vibe', category: 'cartoon',
      tags: 'cinnamoroll sky blue cloud puppy cute pastel',
      bg: ['#CFEFFF', '#F0FAFF'], accent: '#6CC4FF', secondary: '#FFB3D9', textColor: '#2B5B84',
      borderStyle: 'cloud-puff', pattern: 'clouds', motif: 'cloud-pup-ears',
      font: 'Fredoka', headerText: 'CLOUD CAFE ☁️', footerText: 'FLUFFY PUP', emoji: '☁️', trending: true
    },
    {
      id: 'caramel-pudding-pup', name: 'Caramel Pudding Pup', inspired: 'Pompompurin Vibe', category: 'cartoon',
      tags: 'pompompurin yellow caramel pudding brown beret',
      bg: ['#FFF0A6', '#FFE169'], accent: '#7F4F24', secondary: '#FF9EBB', textColor: '#582F0E',
      borderStyle: 'pudding-drip', pattern: 'polka-dots', motif: 'pudding-beret',
      font: 'Fredoka', headerText: 'PUDDING TIME 🍮', footerText: 'CARAMEL PUP', emoji: '🍮'
    },
    {
      id: 'future-pocket-robot', name: 'Future Pocket Cat', inspired: 'Doraemon Vibe', category: 'cartoon',
      tags: 'doraemon blue bell pocket robot cat cute',
      bg: ['#3CA7FF', '#73C2FF'], accent: '#FF3B3B', secondary: '#FFD93D', textColor: '#FFFFFF',
      borderStyle: 'collar-bell', pattern: 'tiny-sparkles', motif: 'golden-bell',
      font: 'Fredoka', headerText: 'FUTURE POCKET', footerText: '22ND CENTURY', emoji: '🔔'
    },
    {
      id: 'crayon-mischief-sketch', name: 'Crayon Mischief Sketch', inspired: 'Shinchan Vibe', category: 'cartoon',
      tags: 'shinchan crayon shapes playful yellow red',
      bg: ['#FFF8D6', '#FFE8A3'], accent: '#FF4757', secondary: '#2ED573', textColor: '#2F3542',
      borderStyle: 'crayon-doodle', pattern: 'memphis-shapes', motif: 'crayon-stars',
      font: 'Caveat', headerText: 'HEHE! SO FUN!', footerText: 'CRAYON CLUB', emoji: '🖍️'
    },
    {
      id: 'monster-catcher-ball', name: 'Monster Catcher Arena', inspired: 'Pokemon Vibe', category: 'cartoon',
      tags: 'pokemon pokeball red white arena game',
      bg: ['#EF4444', '#FFFFFF'], accent: '#1F2937', secondary: '#FACC15', textColor: '#111827',
      borderStyle: 'split-capsule', pattern: 'energy-rings', motif: 'capsule-orb',
      font: 'Fredoka', headerText: 'GOTTA SNAP EM!', footerText: 'TRAINER CARD', emoji: '🔴'
    },
    {
      id: 'electric-cheek-spark', name: 'Electric Cheek Spark', inspired: 'Pikachu Vibe', category: 'cartoon',
      tags: 'pikachu yellow lightning electric cute cheeks',
      bg: ['#FFDF38', '#FFF07C'], accent: '#FF4D4D', secondary: '#2B2523', textColor: '#2B2523',
      borderStyle: 'zigzag-bolt', pattern: 'lightning-bolts', motif: 'electric-cheeks',
      font: 'Fredoka', headerText: 'PIKA SPARK ⚡', footerText: 'VOLT CUTIE', emoji: '⚡', isNew: true
    },
    {
      id: 'rainy-pond-froggy', name: 'Rainy Pond Froggy', inspired: 'Keroppi Vibe', category: 'cartoon',
      tags: 'keroppi frog green stripes lily pad cute',
      bg: ['#C4F5B8', '#E9FFE3'], accent: '#40B549', secondary: '#FF758F', textColor: '#1E5622',
      borderStyle: 'candy-stripe', pattern: 'lily-pads', motif: 'froggy-bow',
      font: 'Fredoka', headerText: 'RIBBIT SMILE 🐸', footerText: 'RAINY POND', emoji: '🐸'
    },
    {
      id: 'rainbow-belly-clouds', name: 'Rainbow Belly Clouds', inspired: 'Care Bears Vibe', category: 'cartoon',
      tags: 'care bears rainbow pastel clouds heart',
      bg: ['#FFE2F5', '#DDF3FF'], accent: '#FF7EB6', secondary: '#FFD166', textColor: '#5B3A70',
      borderStyle: 'rainbow-band', pattern: 'clouds', motif: 'rainbow-heart',
      font: 'Fredoka', headerText: 'SHARE THE LOVE', footerText: 'CLOUDLAND', emoji: '🌈'
    },
    {
      id: 'comic-beagle-house', name: 'Comic Beagle Strip', inspired: 'Snoopy Vibe', category: 'cartoon',
      tags: 'snoopy comic beagle doghouse classic monochrome',
      bg: ['#FFFDF7', '#F4EFE6'], accent: '#D62828', secondary: '#1D1D1F', textColor: '#1D1D1F',
      borderStyle: 'comic-ink', pattern: 'comic-dots', motif: 'beagle-roof',
      font: 'Space Mono', headerText: 'SUNDAY COMIC', footerText: 'GOOD GRIEF!', emoji: '🐶'
    },
    {
      id: 'lasagna-monday-strip', name: 'Tabby Cat Mondays', inspired: 'Garfield Vibe', category: 'cartoon',
      tags: 'garfield orange cat comic monday lasagna',
      bg: ['#FFB347', '#FFD580'], accent: '#D9480F', secondary: '#2B2118', textColor: '#2B2118',
      borderStyle: 'comic-ink', pattern: 'tabby-stripes', motif: 'comic-bubble',
      font: 'Fredoka', headerText: 'HAPPY MOOD!', footerText: 'TABBY STRIP', emoji: '🧡'
    },
    {
      id: 'stacked-cozy-bears', name: 'Stacked Cozy Bears', inspired: 'We Bare Bears Vibe', category: 'cartoon',
      tags: 'we bare bears cozy coffee boba pastel stack',
      bg: ['#FFF7ED', '#EEDCC8'], accent: '#8B5E3C', secondary: '#5FA8D3', textColor: '#3D2B1F',
      borderStyle: 'tricolor-bear', pattern: 'tiny-sparkles', motif: 'bear-stack',
      font: 'Fredoka', headerText: 'BEAR BESTIES', footerText: 'BOBA & CHILL', emoji: '🐻'
    },
    {
      id: 'candy-pixel-sword', name: 'Candy Pixel Kingdom', inspired: 'Adventure Time Vibe', category: 'cartoon',
      tags: 'adventure time candy kingdom pastel green sky',
      bg: ['#9BF6FF', '#CAFFBF'], accent: '#FF70A6', secondary: '#FFD670', textColor: '#233D4D',
      borderStyle: 'pixel-border', pattern: 'clouds', motif: 'candy-crown',
      font: 'Fredoka', headerText: 'ADVENTURE TIME!', footerText: 'CANDY LAND', emoji: '🗡️'
    },
    {
      id: 'classic-chase-cheese', name: 'Classic Chase Cheese', inspired: 'Tom and Jerry Vibe', category: 'cartoon',
      tags: 'tom and jerry cheese slapstick vintage cartoon',
      bg: ['#FFE066', '#FFC93C'], accent: '#4A6FA5', secondary: '#C8553D', textColor: '#3D2C1D',
      borderStyle: 'swiss-cheese', pattern: 'cheese-holes', motif: 'slapstick-burst',
      font: 'Fredoka', headerText: 'SAY CHEESE!', footerText: 'CLASSIC CHASE', emoji: '🧀'
    },
    {
      id: 'chemical-sugar-trio', name: 'Sugar Spice Trio', inspired: 'Powerpuff Girls Vibe', category: 'cartoon',
      tags: 'powerpuff girls pink blue green hearts pastel',
      bg: ['#FFD9EC', '#D6F0FF'], accent: '#FF4F9A', secondary: '#6BCB77', textColor: '#3C1E4E',
      borderStyle: 'trio-stripes', pattern: 'hearts-burst', motif: 'power-hearts',
      font: 'Fredoka', headerText: 'SAVING THE DAY!', footerText: 'SUGAR & SPICE', emoji: '💖'
    },
    {
      id: 'muddy-puddle-pastel', name: 'Sunny Puddle Pastel', inspired: 'Peppa Pig Vibe', category: 'cartoon',
      tags: 'peppa pig pink sunny cute puddles playful',
      bg: ['#FFD1E3', '#BCE7FF'], accent: '#FF6B9D', secondary: '#FFD15C', textColor: '#5C2340',
      borderStyle: 'bouncy-dots', pattern: 'raindrops', motif: 'sunny-hill',
      font: 'Fredoka', headerText: 'JUMP IN PUDDLES', footerText: 'SUNNY DAY', emoji: '🐷'
    },

    // ==================== C. ANIME STYLE (13) ====================
    {
      id: 'hidden-leaf-scroll', name: 'Shinobi Village Scroll', inspired: 'Naruto Vibe', category: 'anime',
      tags: 'naruto anime ninja orange scroll leaf',
      bg: ['#FF8C24', '#FF6314'], accent: '#1F2430', secondary: '#FFD166', textColor: '#FFFFFF',
      borderStyle: 'ninja-scroll', pattern: 'ninja-swirls', motif: 'scroll-seal',
      font: 'Fredoka', headerText: 'SHINOBI WAY!', footerText: 'HIDDEN VILLAGE', emoji: '🍥', trending: true
    },
    {
      id: 'grand-line-pirate', name: 'Grand Line Voyage', inspired: 'One Piece Vibe', category: 'anime',
      tags: 'one piece pirate map compass anime ocean',
      bg: ['#F4E1B6', '#E5C687'], accent: '#C1121F', secondary: '#1D3557', textColor: '#3A2312',
      borderStyle: 'rope-map', pattern: 'map-lines', motif: 'compass-rose',
      font: 'Playfair Display', headerText: 'GRAND LINE LOG', footerText: 'SET SAIL!', emoji: '🏴‍☠️'
    },
    {
      id: 'checkered-haori-blade', name: 'Checkered Haori Blade', inspired: 'Demon Slayer Vibe', category: 'anime',
      tags: 'demon slayer anime checkered green black wisteria',
      bg: ['#182924', '#2C8C68'], accent: '#A882DD', secondary: '#FFFFFF', textColor: '#F4FFF9',
      borderStyle: 'ichimatsu-checker', pattern: 'wisteria', motif: 'katana-blossom',
      font: 'Playfair Display', headerText: 'WATER & BLOOM', footerText: 'SLAYER CORPS', emoji: '⚔️', trending: true
    },
    {
      id: 'cursed-neon-domain', name: 'Cursed Neon Domain', inspired: 'Jujutsu Kaisen Vibe', category: 'anime',
      tags: 'jujutsu kaisen anime dark purple neon domain',
      bg: ['#0E0B1A', '#241447'], accent: '#9D4EDD', secondary: '#00F5D4', textColor: '#F3E8FF',
      borderStyle: 'neon-double', pattern: 'ink-splatter', motif: 'domain-rings',
      font: 'Space Mono', headerText: 'DOMAIN EXPANSION', footerText: 'CURSED STUDIO', emoji: '🤞', isNew: true
    },
    {
      id: 'secret-agent-rose', name: 'Secret Agent Family', inspired: 'Spy x Family Vibe', category: 'anime',
      tags: 'spy x family emerald gold art deco anime rose',
      bg: ['#164A41', '#2B6E61'], accent: '#F1B24A', secondary: '#FFB3C6', textColor: '#FFF8E7',
      borderStyle: 'art-deco-gold', pattern: 'diamond-grid', motif: 'spy-star',
      font: 'Playfair Display', headerText: 'OPERATION: SMILE', footerText: 'STELLA STAR', emoji: '🕵️'
    },
    {
      id: 'super-aura-ki', name: 'Super Aura Ki', inspired: 'Dragon Ball Vibe', category: 'anime',
      tags: 'dragon ball anime orange blue golden aura stars',
      bg: ['#FF6D00', '#1E3A8A'], accent: '#FFD60A', secondary: '#FFFFFF', textColor: '#FFFFFF',
      borderStyle: 'energy-frame', pattern: 'speed-lines', motif: 'star-orb',
      font: 'Fredoka', headerText: 'POWER LEVEL 9000+', footerText: 'SUPER AURA', emoji: '🐉'
    },
    {
      id: 'cosmic-crescent-guardian', name: 'Cosmic Crescent Moon', inspired: 'Sailor Moon Vibe', category: 'anime',
      tags: 'sailor moon magical girl crescent moon pink stars',
      bg: ['#FF99C8', '#7B61FF'], accent: '#FFE66D', secondary: '#FFFFFF', textColor: '#FFFFFF',
      borderStyle: 'celestial-gold', pattern: 'starfield', motif: 'crescent-wand',
      font: 'Playfair Display', headerText: 'MOON PRISM SNAP', footerText: 'STAR GUARDIAN', emoji: '🌙', trending: true
    },
    {
      id: 'forest-spirit-meadow', name: 'Forest Spirit Meadow', inspired: 'Studio Ghibli Vibe', category: 'anime',
      tags: 'studio ghibli totoro aesthetic nature forest sage watercolor',
      bg: ['#CDE3C1', '#95C49F'], accent: '#4A6B4E', secondary: '#FFF8E7', textColor: '#233D29',
      borderStyle: 'botanical-thin', pattern: 'clover', motif: 'soot-leaves',
      font: 'Caveat', headerText: 'Whispers of the Forest', footerText: 'MEADOW SPIRIT', emoji: '🌿', isNew: true
    },
    {
      id: 'chibi-sparkle-manga', name: 'Cute Chibi Manga', inspired: 'Cute Chibi Anime', category: 'anime',
      tags: 'cute chibi anime pastel screentone sparkles manga',
      bg: ['#FFE0F0', '#E8E0FF'], accent: '#FF6BA8', secondary: '#6CC4FF', textColor: '#4A2B5E',
      borderStyle: 'manga-panel', pattern: 'halftone-pastel', motif: 'chibi-sparkles',
      font: 'Fredoka', headerText: 'KAWAII DESU! ✨', footerText: 'CHIBI STUDIO', emoji: '🍡'
    },
    {
      id: 'shoujo-blossom-couple', name: 'Shoujo Blossom Couple', inspired: 'Anime Couple', category: 'anime',
      tags: 'anime couple romance shoujo rose petals sakura',
      bg: ['#FFD2E2', '#FFC4D6'], accent: '#E63973', secondary: '#FFFDF9', textColor: '#691837',
      borderStyle: 'double-hairline', pattern: 'sakura-petals', motif: 'manga-sparkles',
      font: 'Playfair Display', headerText: 'DESTINY MOMENT', footerText: 'SHOUJO ROMANCE', emoji: '💞'
    },
    {
      id: 'sakura-academy-notebook', name: 'Sakura High Notebook', inspired: 'Anime School', category: 'anime',
      tags: 'anime school notebook sakura memories student',
      bg: ['#FFFDF5', '#F7F3E3'], accent: '#FF7597', secondary: '#3D5A80', textColor: '#293241',
      borderStyle: 'notebook-ruled', pattern: 'sakura-petals', motif: 'school-stamp',
      font: 'Caveat', headerText: 'After School Club ♡', footerText: 'CLASS MEMORIES', emoji: '🏫'
    },
    {
      id: 'manga-besties-panel', name: 'Manga Besties Panel', inspired: 'Anime Best Friends', category: 'anime',
      tags: 'anime best friends manga panel halftone bff',
      bg: ['#FFFFFF', '#F2F4F8'], accent: '#111827', secondary: '#FF4D8D', textColor: '#111827',
      borderStyle: 'manga-ink-heavy', pattern: 'speed-lines', motif: 'manga-sfx',
      font: 'Fredoka', headerText: 'BESTIES!! ★', footerText: 'VOL. 01 CHAPTER 1', emoji: '💬'
    },
    {
      id: 'neon-cyber-tokyo', name: 'Neon Cyber Tokyo', inspired: 'Cyberpunk Anime', category: 'anime',
      tags: 'anime neon cyber tokyo magenta cyan futuristic',
      bg: ['#120D26', '#211342'], accent: '#FF2A85', secondary: '#05D9E8', textColor: '#FFFFFF',
      borderStyle: 'cyber-brackets', pattern: 'grid-cyber', motif: 'cyber-hud',
      font: 'Space Mono', headerText: 'NEO TOKYO // 2099', footerText: 'CYBER SNAP', emoji: '🌆'
    },

    // ==================== D. AESTHETIC & INSTAGRAM (18) ====================
    {
      id: 'pink-coquette-ribbon', name: 'Pink Coquette Ribbon', inspired: 'Coquette Aesthetic', category: 'aesthetic',
      tags: 'pink coquette ribbon bow pearls ballet aesthetic',
      bg: ['#FFE5F0', '#FFF6FA'], accent: '#F472B6', secondary: '#FFFFFF', textColor: '#831843',
      borderStyle: 'pearl-lace', pattern: 'tiny-bows', motif: 'coquette-bows',
      font: 'Playfair Display', headerText: 'sweetest moment', footerText: 'coquette club ♡', emoji: '🎀', trending: true
    },
    {
      id: 'korean-photobooth-classic', name: 'Korean Studio Classic', inspired: 'Korean Photobooth', category: 'aesthetic',
      tags: 'korean photobooth life4cut minimal studio white',
      bg: ['#FFFFFF', '#F7F7F7'], accent: '#18181B', secondary: '#A1A1AA', textColor: '#18181B',
      borderStyle: 'korean-clean', pattern: 'none', motif: 'korean-stamp',
      font: 'Space Mono', headerText: 'LIFE FOUR CUT', footerText: 'SEOUL STUDIO • 04', emoji: '📷', trending: true
    },
    {
      id: 'korean-pastel-mint', name: 'Korean Mint Studio', inspired: 'Korean Photobooth Pastel', category: 'aesthetic',
      tags: 'korean photobooth pastel mint studio minimal cute',
      bg: ['#D8F8EE', '#ECFDF7'], accent: '#1F6E5C', secondary: '#FF7EB6', textColor: '#154D40',
      borderStyle: 'korean-clean', pattern: 'none', motif: 'korean-barcode',
      font: 'Space Mono', headerText: 'MINT STUDIO', footerText: 'PURE MOMENT ♡', emoji: '🫧', isNew: true
    },
    {
      id: 'vintage-35mm-film', name: 'Vintage 35mm Film', inspired: 'Vintage Film', category: 'aesthetic',
      tags: 'vintage film analog kodak 35mm retro sprocket',
      bg: ['#1A1918', '#262321'], accent: '#F59E0B', secondary: '#D6D3D1', textColor: '#FDE68A',
      borderStyle: 'film-sprockets', pattern: 'film-grain', motif: 'film-numbers',
      font: 'Space Mono', headerText: 'KODAK PORTRA 400', footerText: '35MM ANALOG', emoji: '🎞️', trending: true
    },
    {
      id: 'retro-90s-memphis', name: 'Retro 90s VHS', inspired: 'Retro 90s', category: 'aesthetic',
      tags: 'retro 90s memphis vhs teal purple yellow',
      bg: ['#3B1D6E', '#1F9E9C'], accent: '#FFE66D', secondary: '#FF6B9D', textColor: '#FFFFFF',
      borderStyle: 'memphis-border', pattern: 'memphis-shapes', motif: 'vhs-rec',
      font: 'Space Mono', headerText: 'PLAY ▶ 1998', footerText: '90s REWIND', emoji: '📼'
    },
    {
      id: 'y2k-chrome-butterfly', name: 'Y2K Chrome Heart', inspired: 'Y2K Aesthetic', category: 'aesthetic',
      tags: 'y2k chrome silver holographic butterfly stars 2000s',
      bg: ['#E0E7FF', '#F3D9FA'], accent: '#4F46E5', secondary: '#EC4899', textColor: '#1E1B4B',
      borderStyle: 'chrome-bevel', pattern: 'y2k-stars', motif: 'y2k-chrome',
      font: 'Fredoka', headerText: '★ Y2K ANGEL ★', footerText: 'CYBER 2000', emoji: '💿', trending: true
    },
    {
      id: 'soft-pastel-gradient', name: 'Soft Pastel Aura', inspired: 'Soft Pastel', category: 'aesthetic',
      tags: 'soft pastel gradient dreamy peach lavender sky',
      bg: ['#FFDCEB', '#DCEBFF'], accent: '#9B72FF', secondary: '#FF85B3', textColor: '#432D6B',
      borderStyle: 'soft-glow', pattern: 'tiny-sparkles', motif: 'pastel-stars',
      font: 'Playfair Display', headerText: 'dreamy glow', footerText: 'PASTEL DIARY', emoji: '🧁'
    },
    {
      id: 'classic-polaroid-print', name: 'Classic Polaroid', inspired: 'Polaroid', category: 'aesthetic',
      tags: 'polaroid instant white frame minimal handwritten',
      bg: ['#FAFAFA', '#F2F0EC'], accent: '#2E2E2E', secondary: '#FF6BA8', textColor: '#2B2B2B',
      borderStyle: 'polaroid-thick', pattern: 'none', motif: 'polaroid-doodle',
      font: 'Caveat', headerText: '', footerText: 'captured forever ♡', emoji: '🖼️'
    },
    {
      id: 'minimalist-white-gallery', name: 'Minimalist White', inspired: 'Minimalist White', category: 'aesthetic',
      tags: 'minimalist white clean modern gallery aesthetic',
      bg: ['#FFFFFF', '#FFFFFF'], accent: '#111111', secondary: '#D4AF37', textColor: '#111111',
      borderStyle: 'gallery-hairline', pattern: 'none', motif: 'minimal-corners',
      font: 'Playfair Display', headerText: 'ATELIER', footerText: 'COLLECTION NO. 1', emoji: '🤍'
    },
    {
      id: 'romantic-rose-couple', name: 'Romantic Rose Couple', inspired: 'Romantic Couple', category: 'aesthetic',
      tags: 'romantic couple roses love burgundy blush',
      bg: ['#FCE8ED', '#F8D4DF'], accent: '#9D174D', secondary: '#D97706', textColor: '#6B1237',
      borderStyle: 'double-hairline', pattern: 'rose-petals', motif: 'wax-seal',
      font: 'Playfair Display', headerText: 'always & forever', footerText: 'OUR LOVE STORY', emoji: '🌹'
    },
    {
      id: 'dark-academia-parchment', name: 'Dark Academia', inspired: 'Dark Academia', category: 'aesthetic',
      tags: 'dark academia vintage library parchment brown gold',
      bg: ['#2C2119', '#3E2F23'], accent: '#D4A373', secondary: '#FEFAE0', textColor: '#F5EBDD',
      borderStyle: 'art-deco-gold', pattern: 'parchment-grain', motif: 'botanical-gold',
      font: 'Playfair Display', headerText: 'CARPE DIEM', footerText: 'EX LIBRIS', emoji: '📜'
    },
    {
      id: 'blue-sky-daydream', name: 'Blue Sky Daydream', inspired: 'Blue Sky', category: 'aesthetic',
      tags: 'blue sky clouds daydream aesthetic bright',
      bg: ['#74C0FC', '#B5E2FF'], accent: '#FFFFFF', secondary: '#FFD43B', textColor: '#104473',
      borderStyle: 'cloud-puff', pattern: 'clouds', motif: 'paper-plane',
      font: 'Fredoka', headerText: 'BLUE SKY MOOD', footerText: 'HEAD IN CLOUDS', emoji: '🌤️'
    },
    {
      id: 'purple-dream-aura', name: 'Purple Dream Aura', inspired: 'Purple Dream', category: 'aesthetic',
      tags: 'purple dream lavender violet moon sparkles',
      bg: ['#DFC5FF', '#A78BFA'], accent: '#FFFFFF', secondary: '#FDE047', textColor: '#3B1E6D',
      borderStyle: 'celestial-gold', pattern: 'starfield', motif: 'crescent-wand',
      font: 'Playfair Display', headerText: 'lavender haze', footerText: 'PURPLE DREAM', emoji: '🔮'
    },
    {
      id: 'botanical-flower-garden', name: 'Flower Garden', inspired: 'Flower Garden', category: 'aesthetic',
      tags: 'flower garden floral daisy botanical spring',
      bg: ['#FFF9F0', '#E8F7E5'], accent: '#E86A92', secondary: '#52B788', textColor: '#2D4A36',
      borderStyle: 'botanical-thin', pattern: 'wildflowers', motif: 'flower-wreath',
      font: 'Caveat', headerText: 'Bloom & Smile', footerText: 'SECRET GARDEN', emoji: '🌼'
    },
    {
      id: 'iridescent-butterfly', name: 'Iridescent Butterfly', inspired: 'Butterfly Aesthetic', category: 'aesthetic',
      tags: 'butterfly pastel fairy lavender wings sparkles',
      bg: ['#EDE4FF', '#FFE6F7'], accent: '#9333EA', secondary: '#EC4899', textColor: '#4C1D95',
      borderStyle: 'soft-glow', pattern: 'tiny-sparkles', motif: 'butterflies',
      font: 'Playfair Display', headerText: 'flutter by ✨', footerText: 'BUTTERFLY KISS', emoji: '🦋', isNew: true
    },
    {
      id: 'cherry-blossom-breeze', name: 'Cherry Blossom Breeze', inspired: 'Cherry Blossom', category: 'aesthetic',
      tags: 'cherry blossom sakura pink spring petals japan',
      bg: ['#FFE6EF', '#FFD1E1'], accent: '#E75480', secondary: '#FFFFFF', textColor: '#7A2044',
      borderStyle: 'double-hairline', pattern: 'sakura-petals', motif: 'sakura-branch',
      font: 'Playfair Display', headerText: 'SAKURA SEASON', footerText: 'SPRING PETALS', emoji: '🌸', trending: true
    },
    {
      id: 'golden-hour-sunset', name: 'Golden Hour Sunset', inspired: 'Sunset Aesthetic', category: 'aesthetic',
      tags: 'sunset golden hour orange pink peach warm sky',
      bg: ['#FF9E7D', '#FF758F'], accent: '#FFF3B0', secondary: '#7209B7', textColor: '#FFFFFF',
      borderStyle: 'soft-glow', pattern: 'sunbeams', motif: 'sunset-sun',
      font: 'Playfair Display', headerText: 'GOLDEN HOUR', footerText: 'CHASING SUNSETS', emoji: '🌅'
    },
    {
      id: 'soft-cloudy-day', name: 'Cozy Cloudy Day', inspired: 'Cloudy Day', category: 'aesthetic',
      tags: 'cloudy day cozy periwinkle pastel rain clouds',
      bg: ['#D8E2F3', '#ECEFF7'], accent: '#5C7AEA', secondary: '#FFFFFF', textColor: '#2F3E66',
      borderStyle: 'cloud-puff', pattern: 'raindrops', motif: 'cozy-clouds',
      font: 'Caveat', headerText: 'Cozy Cloudy Vibes', footerText: 'SLOW DAYS', emoji: '🌧️'
    },
    {
      id: 'mon-sketch-studio', name: 'Mono Sketch Booth', inspired: 'Mon Booth Sketch Vibe', category: 'aesthetic',
      tags: 'monbooth sketch pencil ink monochrome korean aesthetic',
      bg: ['#FAF9F5', '#F1EFE7'], accent: '#1A1A1A', secondary: '#737373', textColor: '#1A1A1A',
      borderStyle: 'sketch-hand', pattern: 'doodle-stars', motif: 'sketch-pencil',
      font: 'Caveat', headerText: 'SKETCH BOOTH // 01', footerText: 'DRAWN WITH LOVE', emoji: '✏️', trending: true, isNew: true
    },
    {
      id: 'thermal-receipt-cut', name: 'Thermal Receipt Cut', inspired: 'Mon Booth Receipt Style', category: 'aesthetic',
      tags: 'monbooth thermal receipt struk hitam putih viral',
      bg: ['#FFFFFF', '#F3F4F6'], accent: '#111111', secondary: '#4B5563', textColor: '#111111',
      borderStyle: 'receipt-zigzag', pattern: 'none', motif: 'receipt-barcode',
      font: 'Space Mono', headerText: 'RECEIPT #0428 • STUDIO', footerText: 'TOTAL: 100% PRICELESS', emoji: '🧾', trending: true, isNew: true
    },
    {
      id: 'paper-doodle-strip', name: 'Paper Doodle Tape', inspired: 'Scrapbook Sketch Vibe', category: 'aesthetic',
      tags: 'monbooth doodle tape scrapbook cream cute sketch',
      bg: ['#FFFDF7', '#F7F1E1'], accent: '#FF6BA8', secondary: '#58A6FF', textColor: '#2D243B',
      borderStyle: 'paper-tape', pattern: 'tiny-sparkles', motif: 'washi-tape',
      font: 'Caveat', headerText: 'Little Scrapbook ♡', footerText: 'TAPED MEMORIES', emoji: '🩹', isNew: true
    },
    {
      id: 'retro-newspaper-print', name: 'Daily Smile Newsprint', inspired: 'Editorial Newspaper Vibe', category: 'aesthetic',
      tags: 'newspaper koran editorial vintage monbooth aesthetic',
      bg: ['#EFECE6', '#E3DFD7'], accent: '#18181B', secondary: '#52525B', textColor: '#18181B',
      borderStyle: 'newspaper-cols', pattern: 'film-grain', motif: 'newspaper-head',
      font: 'Playfair Display', headerText: 'THE DAILY SMILE', footerText: 'VOL. 2026 • SPECIAL EDITION', emoji: '📰', isNew: true
    },

    // ==================== E. FUN & FRIENDSHIP (14) ====================
    {
      id: 'best-friends-forever', name: 'Best Friends Squad', inspired: 'Best Friends', category: 'friendship',
      tags: 'best friends bff squad confetti pastel party',
      bg: ['#FFE3F1', '#E2F2FF'], accent: '#FF5CA8', secondary: '#58A6FF', textColor: '#362154',
      borderStyle: 'confetti-frame', pattern: 'confetti', motif: 'bff-badges',
      font: 'Fredoka', headerText: 'BEST FRIENDS! 💕', footerText: 'TOGETHER ALWAYS', emoji: '👯'
    },
    {
      id: 'couple-goals-polaroid', name: 'Couple Goals', inspired: 'Couple Goals', category: 'friendship',
      tags: 'couple goals love hearts romantic date',
      bg: ['#FFF0F3', '#FFE0E9'], accent: '#E11D48', secondary: '#FB7185', textColor: '#6E142C',
      borderStyle: 'scallop-lace', pattern: 'polka-hearts', motif: 'couple-hearts',
      font: 'Caveat', headerText: 'You + Me = ♡', footerText: 'COUPLE GOALS', emoji: '💑'
    },
    {
      id: 'birthday-party-confetti', name: 'Birthday Party Bash', inspired: 'Birthday Party', category: 'friendship',
      tags: 'birthday party cake balloons confetti happy birthday',
      bg: ['#FFF3C4', '#FFD9EC'], accent: '#FF4D8D', secondary: '#38BDF8', textColor: '#4C1D95',
      borderStyle: 'confetti-frame', pattern: 'confetti', motif: 'birthday-party',
      font: 'Fredoka', headerText: 'HAPPY BIRTHDAY! 🎂', footerText: 'MAKE A WISH', emoji: '🎂', trending: true
    },
    {
      id: 'graduation-cap-gold', name: 'Graduation Class Gold', inspired: 'Graduation', category: 'friendship',
      tags: 'graduation diploma gold navy class of 2026',
      bg: ['#1E2952', '#2B3B73'], accent: '#FBBF24', secondary: '#FFFFFF', textColor: '#FFFBEB',
      borderStyle: 'art-deco-gold', pattern: 'tiny-sparkles', motif: 'grad-cap',
      font: 'Playfair Display', headerText: 'WE DID IT! 🎓', footerText: 'CLASS OF 2026', emoji: '🎓', isNew: true
    },
    {
      id: 'school-memories-locker', name: 'School Memories', inspired: 'School Memories', category: 'friendship',
      tags: 'school memories notebook campus friends locker',
      bg: ['#FFFDF2', '#FEF3C7'], accent: '#2563EB', secondary: '#EF4444', textColor: '#1E293B',
      borderStyle: 'notebook-ruled', pattern: 'doodle-stars', motif: 'school-stamp',
      font: 'Caveat', headerText: 'School Days Forever', footerText: 'YEARBOOK SNAP', emoji: '🎒'
    },
    {
      id: 'family-moments-warmth', name: 'Family Moments', inspired: 'Family Moments', category: 'friendship',
      tags: 'family moments warm cozy home memories',
      bg: ['#FFF6ED', '#FDE8D7'], accent: '#D97706', secondary: '#059669', textColor: '#451A03',
      borderStyle: 'botanical-thin', pattern: 'tiny-sparkles', motif: 'flower-wreath',
      font: 'Playfair Display', headerText: 'FAMILY FIRST', footerText: 'PRECIOUS MOMENTS', emoji: '🏡'
    },
    {
      id: 'bestie-forever-pop', name: 'Bestie Forever Pop', inspired: 'Bestie Forever', category: 'friendship',
      tags: 'bestie forever pop checker pink lime smiley',
      bg: ['#FF99C8', '#D8FF99'], accent: '#7209B7', secondary: '#FFFFFF', textColor: '#2B0945',
      borderStyle: 'checkered-pop', pattern: 'smiley-dots', motif: 'bff-badges',
      font: 'Fredoka', headerText: 'BESTIE 4EVER ★', footerText: 'NO BAD VIBES', emoji: '🫶'
    },
    {
      id: 'funny-faces-comic', name: 'Funny Faces Comic', inspired: 'Funny Faces', category: 'friendship',
      tags: 'funny faces silly comic starburst expressions',
      bg: ['#FFE066', '#70D6FF'], accent: '#FF4D6D', secondary: '#1D1D1F', textColor: '#1D1D1F',
      borderStyle: 'comic-ink', pattern: 'comic-dots', motif: 'slapstick-burst',
      font: 'Fredoka', headerText: 'SILLY MODE!! 🤪', footerText: 'FUNNY FACES', emoji: '🤪'
    },
    {
      id: 'crazy-expressions-glitch', name: 'Crazy Expressions Pop', inspired: 'Crazy Expressions', category: 'friendship',
      tags: 'crazy expressions neon glitch wild party',
      bg: ['#18122B', '#393053'], accent: '#00F5D4', secondary: '#FF2A85', textColor: '#FFFFFF',
      borderStyle: 'neon-double', pattern: 'lightning-bolts', motif: 'cyber-hud',
      font: 'Space Mono', headerText: 'WILD & CRAZY!!', footerText: 'MEME MATERIAL', emoji: '😜'
    },
    {
      id: 'four-seasons-quartet', name: 'Four Seasons Quartet', inspired: 'Four Seasons', category: 'friendship',
      tags: 'four seasons spring summer autumn winter nature',
      bg: ['#FFF7EC', '#EBF7FF'], accent: '#EC4899', secondary: '#F59E0B', textColor: '#1E293B',
      borderStyle: 'seasons-quad', pattern: 'tiny-sparkles', motif: 'seasons-icons',
      font: 'Playfair Display', headerText: 'ALL FOUR SEASONS', footerText: 'YEAR ROUND JOY', emoji: '🍂'
    },
    {
      id: 'merry-christmas-cozy', name: 'Cozy Christmas', inspired: 'Christmas', category: 'friendship',
      tags: 'christmas xmas holiday santa snow candy cane',
      bg: ['#B91C1C', '#166534'], accent: '#FDE047', secondary: '#FFFFFF', textColor: '#FFFFFF',
      borderStyle: 'candy-cane', pattern: 'snowflakes', motif: 'holly-lights',
      font: 'Playfair Display', headerText: 'MERRY CHRISTMAS', footerText: 'HOLIDAY MAGIC', emoji: '🎄'
    },
    {
      id: 'spooky-cute-halloween', name: 'Spooky Cute Halloween', inspired: 'Halloween', category: 'friendship',
      tags: 'halloween spooky cute ghost pumpkin purple orange',
      bg: ['#2E1065', '#4C1D95'], accent: '#FB923C', secondary: '#A3E635', textColor: '#FFF7ED',
      borderStyle: 'goth-lace', pattern: 'spooky-bats', motif: 'pumpkin-ghost',
      font: 'Fredoka', headerText: 'BOO! CUTIE 👻', footerText: 'SPOOKY NIGHT', emoji: '🎃'
    },
    {
      id: 'valentines-sweetheart', name: 'Valentine Sweetheart', inspired: "Valentine's Day", category: 'friendship',
      tags: 'valentine love hearts pink red romance',
      bg: ['#FFE4EC', '#FFB3C6'], accent: '#E11D48', secondary: '#FFFFFF', textColor: '#881337',
      borderStyle: 'scallop-lace', pattern: 'polka-hearts', motif: 'couple-hearts',
      font: 'Playfair Display', headerText: 'BE MY VALENTINE', footerText: 'WITH LOVE ♡', emoji: '💘'
    },
    {
      id: 'midnight-new-year', name: 'Midnight New Year', inspired: 'New Year', category: 'friendship',
      tags: 'new year fireworks gold champagne party',
      bg: ['#0F172A', '#1E293B'], accent: '#FACC15', secondary: '#E2E8F0', textColor: '#FEF9C3',
      borderStyle: 'art-deco-gold', pattern: 'fireworks', motif: 'champagne-stars',
      font: 'Playfair Display', headerText: 'HAPPY NEW YEAR!', footerText: 'CHEERS TO 2026', emoji: '🎆'
    },

    // ==================== F. GAMING & POP CULTURE (10) ====================
    {
      id: 'blocky-pixel-world', name: 'Blocky Pixel World', inspired: 'Minecraft Vibe', category: 'gaming',
      tags: 'minecraft pixel blocky grass diamond heart game',
      bg: ['#6AB04C', '#795548'], accent: '#38BDF8', secondary: '#EF4444', textColor: '#FFFFFF',
      borderStyle: 'pixel-grass', pattern: 'pixel-grid', motif: 'pixel-hearts',
      font: 'Space Mono', headerText: 'CRAFT & SNAP!', footerText: 'PIXEL BIOME', emoji: '⛏️', trending: true
    },
    {
      id: 'blox-obby-studio', name: 'Blox Obby Studio', inspired: 'Roblox Vibe', category: 'gaming',
      tags: 'roblox blox obby toy bricks playful gaming',
      bg: ['#3B82F6', '#EF4444'], accent: '#FACC15', secondary: '#FFFFFF', textColor: '#FFFFFF',
      borderStyle: 'stud-bricks', pattern: 'lego-studs', motif: 'obby-trophy',
      font: 'Fredoka', headerText: 'OBBY CHAMPION!', footerText: 'BLOX PARTY', emoji: '🧱', isNew: true
    },
    {
      id: 'comic-superhero-pow', name: 'Superhero Comic Pow!', inspired: 'Superhero', category: 'gaming',
      tags: 'superhero comic pow hero action halftone',
      bg: ['#2563EB', '#DC2626'], accent: '#FACC15', secondary: '#FFFFFF', textColor: '#FFFFFF',
      borderStyle: 'comic-ink', pattern: 'comic-dots', motif: 'hero-emblem',
      font: 'Fredoka', headerText: 'POW! BAM! ZAP!', footerText: 'HERO ISSUE #1', emoji: '💥'
    },
    {
      id: 'deep-space-adventure', name: 'Deep Space Adventure', inspired: 'Space Adventure', category: 'gaming',
      tags: 'space adventure galaxy astronaut planets stars',
      bg: ['#0B1026', '#2B1B54'], accent: '#38BDF8', secondary: '#F472B6', textColor: '#F8FAFC',
      borderStyle: 'mecha-bevel', pattern: 'starfield', motif: 'planets-rocket',
      font: 'Space Mono', headerText: 'GALAXY MISSION', footerText: 'STAR VOYAGER', emoji: '🪐'
    },
    {
      id: 'grand-prix-checkered', name: 'Grand Prix Checkered', inspired: 'Racing Cars', category: 'gaming',
      tags: 'racing cars grand prix checkered speed',
      bg: ['#18181B', '#3F3F46'], accent: '#EF4444', secondary: '#FFFFFF', textColor: '#FFFFFF',
      borderStyle: 'racing-curb', pattern: 'checkered-subtle', motif: 'checkered-flags',
      font: 'Space Mono', headerText: 'GRAND PRIX', footerText: 'POLE POSITION', emoji: '🏁'
    },
    {
      id: 'enchanted-castle-crest', name: 'Fantasy Kingdom Crest', inspired: 'Fantasy Kingdom', category: 'gaming',
      tags: 'fantasy kingdom castle magic crown royal',
      bg: ['#4C1D95', '#7E22CE'], accent: '#FDE047', secondary: '#93C5FD', textColor: '#FEF9C3',
      borderStyle: 'art-deco-gold', pattern: 'starfield', motif: 'storybook-crest',
      font: 'Playfair Display', headerText: 'ROYAL KINGDOM', footerText: 'MAGIC REALM', emoji: '👑'
    },
    {
      id: 'jurassic-dino-roar', name: 'Jurassic Dino World', inspired: 'Dinosaur World', category: 'gaming',
      tags: 'dinosaur world jurassic dino jungle footprints',
      bg: ['#365314', '#4D7C0F'], accent: '#F59E0B', secondary: '#FDE68A', textColor: '#FEF9C3',
      borderStyle: 'wood-sign', pattern: 'tropical-leaves', motif: 'dino-tracks',
      font: 'Fredoka', headerText: 'DINO ROAR! 🦖', footerText: 'JURASSIC PARKA', emoji: '🦖'
    },
    {
      id: 'friendly-bot-factory', name: 'Friendly Bot Factory', inspired: 'Robot World', category: 'gaming',
      tags: 'robot world steel gears bolts sci-fi',
      bg: ['#334155', '#64748B'], accent: '#38BDF8', secondary: '#FACC15', textColor: '#F8FAFC',
      borderStyle: 'rivet-metal', pattern: 'circuit', motif: 'gears',
      font: 'Space Mono', headerText: 'BEEP BOOP :)', footerText: 'BOT FACTORY', emoji: '🤖'
    },
    {
      id: 'arcade-retro-cabinet', name: '8-Bit Arcade Cabinet', inspired: 'Arcade Retro', category: 'gaming',
      tags: 'arcade retro 8-bit neon pixel game over',
      bg: ['#120826', '#240B4C'], accent: '#00F5D4', secondary: '#FF2A85', textColor: '#FFFFFF',
      borderStyle: 'neon-double', pattern: 'pixel-grid', motif: 'arcade-hud',
      font: 'Space Mono', headerText: 'INSERT COIN ★', footerText: 'HIGH SCORE 9999', emoji: '🕹️', trending: true
    },
    {
      id: 'cozy-pastel-handheld', name: 'Pastel Handheld Console', inspired: 'Retro Handheld', category: 'gaming',
      tags: 'retro handheld pastel gameboy gaming cute',
      bg: ['#D8B4FE', '#FBCFE8'], accent: '#6D28D9', secondary: '#EC4899', textColor: '#3B0764',
      borderStyle: 'handheld-bezel', pattern: 'pixel-grid', motif: 'console-buttons',
      font: 'Space Mono', headerText: 'POCKET PLAY ●', footerText: 'A • B • START', emoji: '🎮', isNew: true
    }
  ];

  FF.framesData = {
    CATEGORIES,
    FRAMES,
    getById(id) {
      return FRAMES.find((f) => f.id === id) || FRAMES[0];
    },
    getByCategory(catId) {
      if (!catId || catId === 'all') return FRAMES;
      return FRAMES.filter((f) => f.category === catId);
    }
  };
})(window);
