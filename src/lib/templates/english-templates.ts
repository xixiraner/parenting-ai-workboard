import type { EnglishWord, EnglishLesson } from '@/types'

// 育儿相关英语单词（零基础友好）
export const mockEnglishWords: EnglishWord[] = [
  {
    id: 'ew1', word: 'baby', phonetic: '/ˈbeɪbi/', meaning: '婴儿；宝贝',
    example: 'The baby is sleeping.', exampleTranslation: '宝宝在睡觉。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew2', word: 'feed', phonetic: '/fiːd/', meaning: '喂食；喂养',
    example: 'I feed the baby every three hours.', exampleTranslation: '我每三小时喂一次宝宝。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew3', word: 'sleep', phonetic: '/sliːp/', meaning: '睡觉',
    example: 'It\'s time to sleep, sweetie.', exampleTranslation: '该睡觉了，宝贝。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew4', word: 'diaper', phonetic: '/ˈdaɪəpər/', meaning: '尿布',
    example: 'We need to change the diaper.', exampleTranslation: '我们需要换尿布。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew5', word: 'cry', phonetic: '/kraɪ/', meaning: '哭泣',
    example: 'Why is the baby crying?', exampleTranslation: '宝宝为什么在哭？',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew6', word: 'bath', phonetic: '/bæθ/', meaning: '洗澡',
    example: 'Let\'s take a bath before bedtime.', exampleTranslation: '睡前洗个澡吧。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew7', word: 'milk', phonetic: '/mɪlk/', meaning: '牛奶；奶',
    example: 'The baby drinks milk.', exampleTranslation: '宝宝喝奶。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew8', word: 'hug', phonetic: '/hʌɡ/', meaning: '拥抱',
    example: 'Give mommy a hug!', exampleTranslation: '给妈妈一个拥抱！',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew9', word: 'kiss', phonetic: '/kɪs/', meaning: '亲吻',
    example: 'A kiss before going to bed.', exampleTranslation: '睡前一个吻。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew10', word: 'play', phonetic: '/pleɪ/', meaning: '玩耍',
    example: 'Let\'s play together!', exampleTranslation: '我们一起玩吧！',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew11', word: 'happy', phonetic: '/ˈhæpi/', meaning: '开心的；快乐的',
    example: 'The baby looks so happy!', exampleTranslation: '宝宝看起来很开心！',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew12', word: 'hungry', phonetic: '/ˈhʌŋɡri/', meaning: '饿的',
    example: 'Is the baby hungry?', exampleTranslation: '宝宝饿了吗？',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew13', word: 'smile', phonetic: '/smʌɪl/', meaning: '微笑',
    example: 'The baby smiled at me.', exampleTranslation: '宝宝对我笑了。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew14', word: 'walk', phonetic: '/wɔːk/', meaning: '走路；散步',
    example: 'The baby is learning to walk.', exampleTranslation: '宝宝正在学走路。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew15', word: 'toy', phonetic: '/tɔɪ/', meaning: '玩具',
    example: 'This is the baby\'s favorite toy.', exampleTranslation: '这是宝宝最喜欢的玩具。',
    category: '育儿基础', difficulty: 'beginner',
  },
  {
    id: 'ew16', word: 'lullaby', phonetic: '/ˈlʌləbaɪ/', meaning: '摇篮曲',
    example: 'Sing a lullaby to the baby.', exampleTranslation: '给宝宝唱首摇篮曲。',
    category: '育儿进阶', difficulty: 'elementary',
  },
  {
    id: 'ew17', word: 'nap', phonetic: '/næp/', meaning: '小睡；午觉',
    example: 'The baby takes a nap after lunch.', exampleTranslation: '宝宝午饭后小睡。',
    category: '育儿进阶', difficulty: 'elementary',
  },
  {
    id: 'ew18', word: 'pediatrician', phonetic: '/ˌpiːdiːˈtrɪʃən/', meaning: '儿科医生',
    example: 'We should visit the pediatrician.', exampleTranslation: '我们应该去看儿科医生。',
    category: '育儿进阶', difficulty: 'elementary',
  },
  {
    id: 'ew19', word: 'wean', phonetic: '/wiːn/', meaning: '断奶',
    example: 'It\'s time to wean the baby off milk.', exampleTranslation: '该给宝宝断奶了。',
    category: '育儿进阶', difficulty: 'elementary',
  },
  {
    id: 'ew20', word: 'growth', phonetic: '/ɡroʊθ/', meaning: '成长；发育',
    example: 'The baby\'s growth is on track.', exampleTranslation: '宝宝的发育正常。',
    category: '育儿进阶', difficulty: 'elementary',
  },
]

// 英语课程模板
export const mockEnglishLessons: EnglishLesson[] = [
  {
    id: 'el1', title: '哄睡场景英语', type: 'dialogue',
    content: '🇺🇸 "Time for bed, sweetie. Let\'s read a story together."\n🇺🇸 "Close your eyes. Mommy is right here."\n🇺🇸 "Good night, my little angel. Sleep tight."',
    translation: '🇨🇳 "该睡觉了宝贝，我们一起读个故事吧。"\n🇨🇳 "闭上眼睛，妈妈就在这里。"\n🇨🇳 "晚安，我的小天使。睡个好觉。"',
    difficulty: 'beginner', completed: false,
  },
  {
    id: 'el2', title: '喂食场景英语', type: 'dialogue',
    content: '🇺🇸 "Are you hungry? Let\'s eat some yummy food."\n🇺🇸 "Open your mouth. Mmm, so good!"\n🇺🇸 "No more? Okay, you can stop now."',
    translation: '🇨🇳 "你饿了吗？我们吃点好吃的吧。"\n🇨🇳 "张开嘴巴。嗯，太好吃了！"\n🇨🇳 "不想吃了？好的，可以停了。"',
    difficulty: 'beginner', completed: false,
  },
  {
    id: 'el3', title: '换尿布场景英语', type: 'dialogue',
    content: '🇺🇸 "Let me check your diaper. Oh, we need to change it."\n🇺🇸 "Almost done! Just a little more."\n🇺🇸 "All clean! You feel better now, right?"',
    translation: '🇨🇳 "让我检查一下尿布。哦，需要换了。"\n🇨🇳 "快好了！就一点点了。"\n🇨🇳 "干净了！现在舒服了吧？"',
    difficulty: 'beginner', completed: false,
  },
  {
    id: 'el4', title: '洗澡场景英语', type: 'dialogue',
    content: '🇺🇸 "Bath time! The water is nice and warm."\n🇺🇸 "Let\'s wash your hair. Don\'t worry, I\'ll be gentle."\n🇺🇸 "All done! You are so clean and fresh!"',
    translation: '🇨🇳 "洗澡时间！水温很舒服。"\n🇨🇳 "洗洗头发。别担心，我会很温柔的。"\n🇨🇳 "洗完了！你又干净又香！"',
    difficulty: 'beginner', completed: false,
  },
  {
    id: 'el5', title: '户外玩耍英语', type: 'dialogue',
    content: '🇺🇸 "Let\'s go outside and play! The sun is shining."\n🇺🇸 "Watch out! Be careful running."\n🇺🇸 "Time to go home. Did you have fun?"',
    translation: '🇨🇳 "我们去外面玩吧！太阳很好。"\n🇨🇳 "小心！跑步的时候注意安全。"\n🇨🇳 "该回家了。你玩得开心吗？"',
    difficulty: 'beginner', completed: false,
  },
  {
    id: 'el6', title: '基础语法：This is...', type: 'grammar',
    content: '🇺🇸 "This is my baby."\n🇺🇸 "This is a toy."\n🇺🇸 "This is your room."\n\n结构：This is + 名词\n用法：介绍或指认眼前的事物',
    translation: '🇨🇳 "这是我的宝宝。"\n🇨🇳 "这是一个玩具。"\n🇨🇳 "这是你的房间。"',
    difficulty: 'beginner', completed: false,
  },
  {
    id: 'el7', title: '育儿文章阅读：Sleep Training', type: 'reading',
    content: 'Sleep training helps babies learn to fall asleep on their own. It usually starts around 4-6 months. There are different methods, but the goal is the same: helping your baby develop good sleep habits. Remember, every baby is different. Be patient and consistent.',
    translation: '睡眠训练帮助宝宝学会自主入睡。通常在4-6个月开始。有不同的方法，但目标相同：帮助宝宝养成好的睡眠习惯。记住，每个宝宝都不一样。要有耐心，保持一致性。',
    difficulty: 'elementary', completed: false,
  },
]
