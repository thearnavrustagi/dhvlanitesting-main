export interface Phoneme {
  character: string;
  romanized: string;
  description: string;
  category: string;
  tonguePosition: string;
  mechanism: string;
  commonMistakes: string[];
  practiceWords: string[];
  englishApproximation?: string;
  successCheck: string;
  image: string;
}

export const HINDI_PHONEMES: Phoneme[] = [
  // Retroflex Consonants
  {
    character: "ट",
    romanized: "ṭa",
    category: "Retroflex Consonants",
    description:
      'This is a unique Hindi sound that doesn\'t exist in English. Imagine rolling your tongue back like you\'re about to say "r", but then making a "t" sound from that position. It\'s called "retroflex" because your tongue bends backward. This sound is crisp and sharp, like a drum beat.',
    tonguePosition:
      "First, lift the tip of your tongue up toward the roof of your mouth, then curl it backward until it touches a point roughly where you'd feel a ridge (about half an inch behind where you'd place your tongue for an English \"t\"). The sides of your tongue should lightly touch your upper teeth.",
    mechanism:
      "Once your tongue is in position, build up a little pressure behind it, then release the sound quickly and sharply. Think of it like a tiny explosion of air. Don't use your voice - just let the air pop out.",
    commonMistakes: [
      'Making a regular English "t" sound by keeping your tongue too far forward',
      "Not curling your tongue back far enough, which makes it sound too soft",
      "Letting your tongue touch too far forward in your mouth, which gives you a dental sound instead of retroflex",
    ],
    practiceWords: ["टमाटर (tomato)", "टीका (vaccine)", "टाइम (time)"],
    englishApproximation:
      'While there\'s no exact equivalent in English, it\'s similar to trying to say "tree" while keeping your tongue curled backward. The "t" in "tree" is slightly retroflex naturally, so exaggerate that quality.',
    successCheck:
      "If you do it right, you should be able to feel a distinct pocket of space under your curled tongue. Try putting your finger under your chin - you should feel a slight hollow space form when your tongue curls back correctly.",
    image: "images/phonemes/Retroflex1.png",
  },
  {
    character: "ड",
    romanized: "ḍa",
    category: "Retroflex Consonants",
    description:
      'This is the voiced partner of ट, meaning it\'s the same tongue position but with your vocal cords vibrating. Imagine the difference between "t" and "d" in English, but with your tongue curled back. It\'s like the sound a heavy drop of water makes - deep and resonant.',
    tonguePosition:
      "Curl your tongue back just like you did for ट, touching the roof of your mouth behind the ridge. Keep the sides of your tongue touching your upper teeth lightly. Your tongue should feel muscular but relaxed - no straining!",
    mechanism:
      "While keeping your tongue curled back, make your throat vibrate (like you're humming), then release the sound. The key difference from ट is that your vocal cords should be buzzing the whole time. Place your hand on your throat - you should feel vibration.",
    commonMistakes: [
      'Letting your tongue uncurl when you add voice, which turns it into a regular "d"',
      "Starting the vibration too late or stopping it too early - your voice should be steady throughout",
      "Tensing your tongue too much, which makes the sound strained and unnatural",
    ],
    practiceWords: ["डाली (branch)", "डर (fear)", "डांस (dance)"],
    englishApproximation:
      'Try saying "drone" while keeping your tongue curled back. The "d" in English is already slightly retroflex at the start of words - just exaggerate that quality.',
    successCheck:
      "Touch your throat while making the sound - you should feel consistent vibration. Also, you should still feel that hollow space under your tongue, just like with ट.",
    image: "images/phonemes/Retroflex2.png",
  },
  {
    character: "ण",
    romanized: "ṇa",
    category: "Retroflex Consonants",
    description:
      'This is a retroflex "n" sound, combining the curled-back tongue position with nasal airflow. Imagine the "n" in "under" but with your tongue curled back. It\'s like humming while keeping your tongue in the ट position. This sound feels warm and resonant, like a gentle drone.',
    tonguePosition:
      "Start by curling your tongue back like for ट and ड, but with a softer touch - you're going to let air flow continuously through your nose. The sides of your tongue should still maintain light contact with your upper teeth.",
    mechanism:
      'While keeping your tongue curled back, direct the air through your nose instead of your mouth. Your vocal cords should vibrate (like they do for any "n" sound), but the air flows out your nose. It\'s like humming with your tongue curled back.',
    commonMistakes: [
      'Making a regular "n" sound by forgetting to curl your tongue back',
      "Blocking the nasal airflow by pressing your tongue too hard against the roof of your mouth",
      "Letting too much air escape through your mouth instead of your nose",
    ],
    practiceWords: ["गणेश (Ganesh)", "कारण (reason)", "प्राण (life force)"],
    englishApproximation:
      'Say the "n" in "under" or "hunter" very slowly and try to feel where your tongue is. Then curl it back slightly more. American English speakers often naturally retroflect this "n" slightly.',
    successCheck:
      "Hold a finger under your nose - you should feel warm air coming out while making the sound. Also check that your throat is vibrating and you can feel that familiar hollow space under your tongue.",
    image: "images/phonemes/Retroflex3.png",
  },

  // Dental Consonants
  {
    character: "थ",
    romanized: "tha",
    category: "Dental Consonants",
    description:
      'This is a dental version of "th" with strong breath. Unlike English "th" where your tongue goes between your teeth, here your tongue presses firmly behind your upper teeth. It\'s like the sound of air escaping from a bicycle tire, but shorter and sharper.',
    tonguePosition:
      "Press the tip of your tongue against the back of your upper teeth, making firm contact. Your tongue should be relatively flat, not curled. You should be able to feel the ridges of your teeth with your tongue.",
    mechanism:
      'Build up pressure behind your tongue, then release it with a strong puff of air. It\'s like saying "t" but with your tongue touching your teeth and adding extra breath afterward. The breath should feel forceful, like blowing out a candle.',
    commonMistakes: [
      'Putting your tongue between your teeth like English "th" instead of behind them',
      "Not adding enough breath after the release - the aspiration is important",
      "Placing your tongue too far back on the roof of your mouth instead of on your teeth",
    ],
    practiceWords: ["थाली (plate)", "थोड़ा (little)", "थैंक्स (thanks)"],
    englishApproximation:
      'Start by saying "top," but move your tongue forward until it touches your teeth, then add extra breath after the "t" sound.',
    successCheck:
      "Hold your hand in front of your mouth - you should feel a strong puff of warm air after the sound. Your tongue should also feel the texture of your teeth during the sound.",
    image: "images/phonemes/Dental1.png",
  },
  {
    character: "द",
    romanized: "da",
    category: "Dental Consonants",
    description:
      'This is a dental "d" sound where your tongue touches your upper teeth. Unlike English "d" which is made further back, this sound is crisper and more forward in your mouth. It\'s like the sound of a soft drum tap, but made with your tongue against your teeth.',
    tonguePosition:
      "Place your tongue tip directly against the back of your upper teeth. Not between them, but touching the back surface. Your tongue should be relaxed and flat, making broad contact with your teeth.",
    mechanism:
      "While keeping your tongue against your teeth, vibrate your vocal cords (like humming), then release the sound. The contact should be gentle but firm - don't press too hard. Think of it as a soft, controlled tap against your teeth.",
    commonMistakes: [
      'Making the sound too far back in your mouth like English "d"',
      "Pressing your tongue too hard against your teeth, which makes the sound stiff",
      'Not maintaining the voice throughout the sound, making it sound like "t"',
    ],
    practiceWords: ["दिल (heart)", "दरवाज़ा (door)", "दोस्त (friend)"],
    englishApproximation:
      'Say the word "day" very slowly, but move your tongue forward until it touches your teeth. The sound should feel more forward in your mouth than English "d".',
    successCheck:
      "Run your tongue along your teeth before and after making the sound - you should feel exactly where it touches. Also, touch your throat to ensure it's vibrating throughout.",
    image: "images/phonemes/Dental2.png",
  },

  // Palatal Consonants
  {
    character: "छ",
    romanized: "cha",
    category: "Palatal Consonants",
    description:
      'This is an aspirated version of "ch," meaning it\'s followed by a strong breath. Think of it as a combination of "ch" and "h" said together. It\'s like the sound of a steam engine releasing pressure - forceful and breathy.',
    tonguePosition:
      'Raise the front part of your tongue (not just the tip) toward the roof of your mouth, just behind where you\'d say "y" in "yes". Your tongue should make broad contact with the roof of your mouth.',
    mechanism:
      'Start like you\'re going to say "ch" as in "chess," but when you release the sound, add a strong puff of air immediately after. It should feel like you\'re pushing extra air out forcefully. The whole sound should be one smooth motion.',
    commonMistakes: [
      'Not adding enough breath after the "ch" sound - it should feel forceful',
      'Making two separate sounds ("ch" + "h") instead of one smooth sound',
      "Placing your tongue too far forward or back in your mouth",
    ],
    practiceWords: ["छत (roof)", "छोटा (small)", "छाता (umbrella)"],
    englishApproximation:
      'Say "chess" but add extra breath after the "ch" sound, as if you\'re trying to fog up a mirror.',
    successCheck:
      "Hold a piece of paper in front of your mouth - it should move noticeably from the burst of air. The sound should feel like one unit, not two separate sounds.",
    image: "images/phonemes/Palatal1.png",
  },
  {
    character: "ज",
    romanized: "ja",
    category: "Palatal Consonants",
    description:
      'This is similar to the "j" in "jump," but made slightly forward in your mouth. It\'s a clean, crisp sound with clear vocal cord vibration. Think of it as the sound a zipper makes, but shorter and more defined.',
    tonguePosition:
      'Raise the front part of your tongue toward the hard palate (the hard part of the roof of your mouth), slightly forward of where you\'d say English "j". Your tongue should be firm but not tense.',
    mechanism:
      "Start vibrating your vocal cords before you make the sound, then release it smoothly. The release should be clean and quick, like a single droplet falling. Keep your vocal cords vibrating throughout.",
    commonMistakes: [
      'Making the sound too "mushy" or unclear by not having firm enough tongue contact',
      "Placing your tongue too far back, which makes it sound too soft",
      "Not maintaining consistent vocal cord vibration throughout the sound",
    ],
    practiceWords: ["जल (water)", "जाना (to go)", "जल्दी (quickly)"],
    englishApproximation:
      'Start by saying "jump" and pay attention to where your tongue hits. Then try to make the contact point slightly more forward in your mouth.',
    successCheck:
      "Place your hand on your throat - you should feel clear vibration from start to finish. The sound should be crisp and clean, not fuzzy or drawn out.",
    image: "images/phonemes/Palatal2.png",
  },

  // Fricatives and Other Consonants
  {
    character: "श",
    romanized: "śa",
    category: "Fricatives",
    description:
      'This is similar to the "sh" in "ship," but slightly softer and made with more of your tongue involved. It\'s like the sound of gentle waves washing on a shore - smooth and continuous, not harsh or hissing.',
    tonguePosition:
      'Raise a wide area of your tongue toward the roof of your mouth, creating a broader channel than for English "sh". Your tongue should be domed, with the sides lightly touching your upper teeth.',
    mechanism:
      "Let air flow continuously through the narrow space between your tongue and the roof of your mouth. The airflow should be steady and smooth, not forceful. Think of it as creating a gentle, consistent rushing sound.",
    commonMistakes: [
      'Making the sound too sharp or hissy like English "sh"',
      "Using too small an area of the tongue, which makes the sound too focused",
      "Letting the airflow become uneven or choppy instead of smooth",
    ],
    practiceWords: ["शांति (peace)", "शाम (evening)", "शुक्रिया (thank you)"],
    englishApproximation:
      'Say "ship" but try to make the "sh" sound softer and more spread out, as if you\'re trying to make it quieter but still clear.',
    successCheck:
      "The sound should be smooth and consistent. Hold your hand in front of your mouth - you should feel a broad, gentle stream of cool air, not a focused stream.",
    image: "images/phonemes/Others1.png",
  },
  {
    character: "भ",
    romanized: "bha",
    category: "Aspirated Consonants",
    description:
      'This is a "b" sound followed immediately by strong breath. It\'s like the sound of a balloon deflating after being suddenly untied - a burst followed by forceful air. The "b" and "h" sounds should blend together smoothly.',
    tonguePosition:
      "Unlike many other sounds, this one is made primarily with your lips. Press them together firmly but not tensely. Your tongue should rest naturally in your mouth.",
    mechanism:
      'Start with your lips closed and your vocal cords vibrating (like "b"), then release with a strong puff of air. The transition from the "b" to the breath should be immediate. Imagine trying to blow out a candle right after saying "b".',
    commonMistakes: [
      'Not adding enough breath after the "b" - the aspiration should be clearly audible',
      'Making two distinct sounds ("b" + "h") instead of one smooth sound',
      'Losing the voice during the initial "b" part',
    ],
    practiceWords: ["भारत (India)", "भाषा (language)", "भाई (brother)"],
    englishApproximation:
      'Say the word "abhor" very quickly, focusing on blending the "b" and "h" sounds together. Then try to make it one smooth sound.',
    successCheck:
      'Hold your hand in front of your mouth - you should feel a strong puff of air after the initial "b". Your lips should feel the vibration during the "b" part.',
    image: "images/phonemes/Others2.png",
  },

  // Complex Vowels and Diphthongs
  {
    character: "ऋ",
    romanized: "ṛ",
    category: "Vowels",
    description:
      'This is a unique vowel that combines an "r" and "i" sound, but pronounced as one smooth sound. Imagine the "ri" in "ring", but with your tongue pulled back. It\'s like the purring sound a cat makes, but shorter and with a vowel quality.',
    tonguePosition:
      "Start with your tongue curled back like for retroflex sounds, but less tightly. The tip of your tongue should be raised toward the roof of your mouth, but not touching it. Think of your tongue as being curved like a gentle wave.",
    mechanism:
      'While keeping your tongue curled back, make a sound between "ri" and "ru". The sound should flow smoothly - it\'s not two separate sounds, but one fluid vowel. Your tongue should maintain its curved position throughout.',
    commonMistakes: [
      'Breaking it into two separate sounds ("r" + "i") instead of one smooth sound',
      'Not curling your tongue back enough, making it sound like regular "ri"',
      "Making the sound too long - it should be quick and precise",
    ],
    practiceWords: ["ऋषि (sage)", "ऋतु (season)", "ऋण (debt)"],
    englishApproximation:
      'Try saying "rig" while curling your tongue back. The closest English sound might be the "ri" in "ridge" said with a retroflexed tongue.',
    successCheck:
      "The sound should feel smooth and continuous. You should feel your tongue stay curved throughout the sound, without flapping or moving.",
    image: "images/phonemes/Diphthongs1.png",
  },
  {
    character: "औ",
    romanized: "au",
    category: "Vowels",
    description:
      'This is a long diphthong that combines "a" and "u", similar to the sound in "cow" but smoother and more sustained. It\'s like expressing surprise ("wow!") but more controlled and elegant. The length and smoothness of transition are crucial - it should feel like one fluid sound.',
    tonguePosition:
      "Start with your mouth open and the tongue low for 'a', then gradually raise the back of your tongue while rounding your lips. The movement should be smooth and continuous, like a graceful dance between two positions. Your jaw will naturally move slightly upward during the transition.",
    mechanism:
      "Begin with an open 'ah' position and glide smoothly into a rounded 'u' position. The transition should be gradual and even - imagine drawing a smooth curve with your voice. Both parts of the sound should get equal time and emphasis.",
    commonMistakes: [
      "Making two distinct sounds ('a' + 'u') instead of one smooth glide",
      "Not rounding the lips enough in the second part of the sound",
      "Rushing through the transition instead of making it smooth and sustained",
    ],
    practiceWords: ["औरत (woman)", "कौन (who)", "मौसम (weather)"],
    englishApproximation:
      'Say "cow" but make it longer and smoother, focusing on making the transition between the vowels as gradual as possible. Think of it as one elegant sound rather than two separate ones.',
    successCheck:
      "Watch your lips in a mirror - they should move from open to rounded in one fluid motion. Record yourself and check that there's no sudden jump or break in the sound. The entire movement should feel smooth and controlled.",
    image: "images/phonemes/Diphthongs2.png",
  },
  {
    character: "र",
    romanized: "ra",
    category: "Fricatives",
    description:
      'This is a tapped or flapped "r" sound, different from the English "r". It\'s like the quick "tt" sound in the American pronunciation of "butter", but voiced. Imagine a single gentle tap of your tongue against the roof of your mouth, like a drummer making a single quick tap on a drum.',
    tonguePosition:
      "Position your tongue tip near the front of your mouth's roof, just behind where you'd make an English \"d\". The sides of your tongue should be relaxed, not pressed against your teeth. Think of your tongue as being loose and ready to make a quick flicking motion.",
    mechanism:
      "Make a quick, single tap with your tongue against the roof of your mouth while vibrating your vocal cords. The movement should be light and springy, like a tiny trampoline bounce. Don't hold the contact - it should be instantaneous.",
    commonMistakes: [
      'Making it like an English "r" by curling the tongue back too much',
      "Holding the contact too long instead of making a quick tap",
      "Not vibrating the vocal cords throughout the sound",
      'Making multiple taps (like a Spanish rolled "r") instead of a single tap',
    ],
    practiceWords: ["राम (Ram)", "रोटी (bread)", "रात (night)"],
    englishApproximation:
      'Say the word "butter" in a quick American accent, focusing on that middle "tt" sound. Now make that sound while vibrating your vocal cords.',
    successCheck:
      "If done correctly, you should feel a single, quick contact of your tongue against the roof of your mouth. Place your hand on your throat - you should feel vibration throughout the sound.",
    image: "images/phonemes/Others3.png",
  },
  {
    character: "ई",
    romanized: "ī",
    category: "Vowels",
    description:
      'This is a long "ee" sound, like the "ee" in "see" but held longer. It\'s similar to the vowel sound you might make to express excitement ("eeee!"). The key is maintaining the pure vowel quality for a longer duration than you would in English.',
    tonguePosition:
      "Spread your lips in a wide smile and raise the middle of your tongue high in your mouth, almost touching the roof. Keep the sides of your tongue lightly touching your upper molars. Your jaw should be slightly closed but relaxed.",
    mechanism:
      "Start the sound by spreading your lips and lifting your tongue, then maintain this position while letting your voice flow steadily. The sound should be pure and unchanging from start to finish. Think of drawing a long, straight line with your voice.",
    commonMistakes: [
      'Making the sound too short - it needs to be noticeably longer than a short "i"',
      "Letting the sound quality drift or change during pronunciation",
      "Not spreading the lips enough, which dulls the sound",
      'Not raising the tongue high enough, making it sound more like "ih" than "ee"',
    ],
    practiceWords: ["ईद (Eid)", "ईमान (faith)", "ईख (sugarcane)"],
    englishApproximation:
      'Say the word "see" but hold the "ee" sound for twice as long as you normally would. The quality should stay pure and steady throughout.',
    successCheck:
      "Record yourself and check that the sound maintains the same quality throughout its duration. Your lips should remain spread in a slight smile, and you should feel your tongue raised high in your mouth.",
    image: "images/phonemes/Vowel2.png",
  },
];

export const PHONEME_CATEGORIES = [
  "Retroflex Consonants",
  "Dental Consonants",
  "Palatal Consonants",
  "Fricatives",
  "Aspirated Consonants",
  "Vowels",
];
