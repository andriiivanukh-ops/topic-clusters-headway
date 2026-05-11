import React, { useState, useMemo } from "react";

const PALETTE = {
  books:    { bg:"#FDF0E8", border:"#E8C4A0", text:"#7A3B10", dot:"#C4621A", light:"#FEF8F3" },
  fiction:  { bg:"#F0EBF8", border:"#C9B8E8", text:"#4A2880", dot:"#7B52C0", light:"#F8F5FD" },
  wellness: { bg:"#E8F4EE", border:"#A8D4B8", text:"#1A5C38", dot:"#2E8A55", light:"#F2FAF5" },
  career:   { bg:"#E6EEF8", border:"#A8C4E4", text:"#153A72", dot:"#2056A8", light:"#F1F6FC" },
  social:   { bg:"#F8E8F0", border:"#E4A8C4", text:"#72154A", dot:"#B02870", light:"#FDF3F8" },
  tech:     { bg:"#ECEEF0", border:"#B8C0C8", text:"#2C3840", dot:"#4E6070", light:"#F5F6F7" },
  product:  { bg:"#E8F0EC", border:"#A0C4B0", text:"#0E3A22", dot:"#1A6640", light:"#F2F8F5" },
  quotes:   { bg:"#F8F0E8", border:"#D4C0A0", text:"#5A3C18", dot:"#987040", light:"#FDF8F2" },
  audio:    { bg:"#EEF0F8", border:"#B0B8E4", text:"#1E2870", dot:"#3444B8", light:"#F4F5FC" },
};

const clusters = [
  { id:1, emoji:"📖", pal:"books", name:"Reading Skills & Habits", pillar:"How to Read More / Faster", count:26, priority:"high", seoNote:"Evergreen кластер з прямим зв'язком до Headway value prop. Статті типу 'how long to read X pages' — transactional intent, хороша конверсія.", intent:"Informational", gap:"Немає pillar page що об'єднує кластер", articles:["how-to-read-faster","how-to-speed-read","how-to-read-more-books","how-to-read-50-books-a-year","how-many-books-to-read-a-year","how-to-retain-what-you-read","how-to-improve-reading-comprehension","how-to-read-book","audiobooks-vs-reading","fiction-vs-nonfiction","how-long-does-it-take-to-read-100-pages","how-long-does-it-take-to-read-200-pages","how-long-does-it-take-to-read-a-400-page-book","how-long-does-it-take-to-read-500-pages","how-to-start-a-reading-habit","read-every-day","morning-reading","immersive-reading","short-books-to-read","quick-reads-for-adults","short-books-to-crush-your-reading-challenge-this-year","best-short-classic-books-to-finish-this-weekend","Life-changing-short-nonfiction-books","listen-to-20-books-in-20-days","reading-and-success-survey","2026-reading-challenge"] },
  { id:2, emoji:"🧙", pal:"fiction", name:"«Books Like X» — Художня проза", pillar:"Fantasy / YA / Romance / Thriller", count:35, priority:"medium", seoNote:"Великий programmatic кластер. Прив'язується до популярних тайтлів — Harry Potter, Dune, Fourth Wing. Масштабується легко.", intent:"Navigational / Informational", gap:"Канібалізація між схожими тайтлами одного жанру", articles:["books-like-harry-potter","books-like-dune","books-like-fourth-wing","books-like-throne-of-glass","books-like-bridgerton","books-like-divergent","books-like-twilight","books-like-percy-jackson","books-like-the-hunger-games","books-like-game-of-thrones","books-like-red-rising","books-like-a-court-of-thorns-and-roses","books-like-shatter-me","books-like-the-secret-history","books-like-the-inheritance-games","books-like-verity","books-like-normal-people","books-like-the-silent-patient","books-like-the-selection","books-like-it-ends-with-us","books-like-the-summer-i-turned-pretty","books-like-powerless","books-like-50-shades-of-grey","books-like-better-than-the-movies","books-like-where-the-crawdads-sing","books-like-the-outsiders","books-like-the-giver","books-like-a-little-life","books-like-bad-blood","books-like-crying-in-hmart","books-like-maid","books-like-born-a-crime","books-like-all-about-love","books-like-braiding-sweetgrass","books-like-call-of-the-wild"] },
  { id:3, emoji:"💡", pal:"books", name:"«Books Like X» — Нонфікшн", pillar:"Self-Help & Business Nonfiction", count:14, priority:"high", seoNote:"Менший, але найрелевантніший для аудиторії Headway. Прямий зв'язок з core продуктом — читачі шукають 'ще таких книг'.", intent:"Informational", gap:"Мало статей порівняно з художньою прозою", articles:["books-like-body-keeps-the-score","books-like-the-power-of-now","books-like-the-four-agreements","books-like-freakonomics","books-like-meditations","books-like-outliers","books-like-think-and-grow-rich","books-like-the-subtle-art-of-not-giving-a-f-ck","books-like-thinking-fast-and-slow","books-like-the-psychology-of-money","books-like-the-richest-man-in-babylon","books-like-hooked","books-like-walden","books-on-how-to-read-people"] },
  { id:4, emoji:"📚", pal:"books", name:"Добірки книжок & Рекомендації", pillar:"Curated Book Lists by Topic / Audience", count:38, priority:"medium", seoNote:"Різноманітна аудиторія. 'Best books for men/women', 'books in your 20s/30s' — стабільний трафік і хороший branded intent.", intent:"Informational", gap:"Відсутній чіткий internal linking між списками", articles:["best-books-for-men","books-for-women-in-their-30s","nonfiction-books-for-your-20s","books-to-read-in-30s","books-to-read-in-40s","books-to-make-you-smarter","30-books-to-read-before-you-turn-30","self-help-books-for-men","17-best-books-for-self-improvement","best-books-for-college-students","psychology-books-for-beginners","personal-finance-books","motivational-books-for-men","best-leadership-books","30-best-self-help-books-for-women","80-good-books-to-read-for-women","best-books-by-black-authors","25-best-books-for-entrepreneurs","books-about-friendship","10-best-books-on-how-to-control-your-emotions","easy-books-to-become-a-happier-person","the-must-read-career-books","microlearning-books","10-aristotle-books","fun-books-to-read","top-10-books-to-learn-english","books-to-beat-burnout","best-books-to-start-the-year-strong","25-best-parenting-books","good-books-to-read-for-adults","booktok-books","book-habit-glue-to-beat-the-odds","the-rory-gilmore-reading-challenge"] },
  { id:5, emoji:"🌟", pal:"quotes", name:"Списки читання знаменитостей", pillar:"Celebrity & Thought Leader Reading Lists", count:16, priority:"medium", seoNote:"Branded search + high CTR. 'Elon Musk favorite books' — стабільний місячний об'єм. Відмінний linkbait і джерело беклінків.", intent:"Informational / Navigational", gap:"Можна додати Bezos, Naval, Tim Ferriss", articles:["bill-gates-favorite-books","bill-gates-5-books","elon-musk-favorite-books","obama-favorite-books-list","oprah-favorite-books","oprah-winfrey-books","joe-rogan-favorite-books","warren-buffett-books","stephen-king-favorite-books","ryan-holiday-reading-list","jordan-peterson-reading-list","lex-fridman-reading-list","rory-gilmore-reading-list","michelle-obama-turns-62","12-best-presidential-biographies","steve-jobs-books"] },
  { id:6, emoji:"🔍", pal:"books", name:"Рецензії та саммері книг", pillar:"Book Reviews & Plot Summaries", count:28, priority:"low", seoNote:"Мікс evergreen рецензій (Atomic Habits, Rich Dad) і plot summaries нових книг. Ризик: summaries застарівають зі зміною трендів.", intent:"Informational", gap:"Plot summaries художніх книг — не core для Headway", articles:["atomic-habits-by-james-clear-review","rich-dad-poor-dad-by-robert-kiyosaki-review","think-and-grow-rich-by-napoleon-hill-review","eat-that-frog-by-brian-tracy-review","the-7-habits-of-highly-effective-people","the-power-of-habit","the-5-am-club-own-your-morning","the-monk-who-sold-his-ferrari","the-miracle-morning","to-kill-a-mockingbird-by-harper-lee-review","demon-copperhead-book-review","the-great-alone-book-review","dotcom-secrets-book-review","men-are-from-mars-women-are-from-venus","what-are-the-48-laws-of-power","then-she-was-gone-book-summary","heart-bones-summary","first-lie-wins-summary","all-the-ugly-and-wonderful-things-summary","the-life-we-bury-summary","the-way-i-used-to-be-summary","small-things-like-these-summary","local-woman-missing","if-only-i-had-told-her-summary","if-he-had-been-with-me-summary","heir-of-fire-summary","better-than-the-movies-summary","girl-in-pieces-summary"] },
  { id:7, emoji:"🎧", pal:"audio", name:"Аудіокниги", pillar:"Audiobooks & Listening", count:18, priority:"medium", seoNote:"Зростаючий сегмент. Добре перелінковується з Book Summary Apps. 'Best audiobooks for road trips' — seasonal spike влітку.", intent:"Informational / Commercial", gap:"Слабкий зв'язок між audiobook і Headway CTA", articles:["audiobooks-vs-reading","do-audiobooks-count-as-reading","best-audiobooks","best-audiobooks-app","best-audio-book-apps","best-audiobooks-for-road-trips","best-nonfiction-audiobooks","best-fantasy-audiobooks","best-history-audiobooks","16-best-sci-fi-audiobooks","best-thriller-audiobooks","classic-audiobooks","the-15-best-audiobooks-of-all-time","best-ways-to-listen-to-audiobooks","best-free-apps-that-read-books","celebrating-jack-londons-birthday","celebrating-haruki-murakamis-birthday","storytel-audiobooks"] },
  { id:8, emoji:"⚖️", pal:"product", name:"App порівняння (Book Summary)", pillar:"Book Summary App Comparisons & Reviews", count:42, priority:"critical", seoNote:"Найвищий комерційний intent у всьому блозі. 'Headway vs Blinkist', 'Is Blinkist worth it' — прямі конверсійні сторінки. Потребує постійного оновлення цін/фічей.", intent:"Commercial Investigation", gap:"Деякі ціни застаріли — критично для Commercial intent", articles:["headway-vs-blinklist","headway-vs-audible","headway-vs-ai","blinkist-review","is-blinkist-worth-it","blinkist-cost","shortform-review","shortform-vs-blinkist","getabstract-vs-blinkist","imprint-vs-blinkist","blinkist-vs-instaread","sumizeit-vs-blinkist","storyshots-vs-blinkist","audible-review","wiser-app-review","is-wiser-app-worth-it","imprint-app-review","instaread-learning-platform-reviews","storyshots-review","sumizeit-review","sumizeit-pricing","global-pricing-for-book-summary-apps","cost-comparison-of-book-summary-apps","short-form-summary-apps-comparison","best-book-summary-app","best-free-audiobook-summary-apps","what-is-a-book-summary","compare-summary-length","how-does-audible-work","how-much-is-audible","how-to-cancel-audible-membership","is-audible-worth-it","chirp-audiobooks-review","snipd-pricing-features","goodreads-alternatives","storygraph-vs-goodreads","best-book-catalog-app","best-book-tracking-app","reading-tracker-vs-summary-app","deepstash-review","is-deepstash-free","bookey-app-review"] },
  { id:9, emoji:"🎓", pal:"career", name:"Мікронавчання & EdTech платформи", pillar:"Microlearning, Online Learning & Platforms", count:38, priority:"high", seoNote:"Стратегічно важливий для B2B та B2C. 'Coursera vs Udemy', 'what is microlearning' — конкурентні запити з хорошим трафіком.", intent:"Informational / Commercial", gap:"B2B-кут (L&D, корпоративне навчання) недопрацьований", articles:["what-is-microlearning","microlearning-vs-traditional-learning","benefits-of-microlearning","free-microlearning-apps","best-platforms-for-microlearning","best-microlearning-examples","soft-skills-microlearning","microlearning-for-employees","bite-sized-learning","mobile-learning","mobile-microlearning","self-directed-learning","cooperative-learning","latent-learning","daily-learning-habit-apps","learning-streak-apps-ranked","replace-doom-scrolling-with-a-microlearning-app","best-microlearning-apps","microlessons-for-self-growth","masterclass-review","masterclass-alternatives","masterclass-vs-coursera","masterclass-vs-skillshare","is-masterclass-worth-it","skillshare-review","skillshare-cost","udemy-review","coursera-vs-udemy","mindvalley-review","study-com-review","is-course-hero-free","befreed-app-review","four-minute-books","cliffsnotes-explained","sparknotes-subjects-explained","uptime-app-review","12min-app-honest-review","best-nonfiction-learning-apps"] },
  { id:10, emoji:"⚡", pal:"career", name:"Продуктивність & Фокус", pillar:"Productivity, Focus & Procrastination", count:22, priority:"medium", seoNote:"Висока конкуренція з великими медіа (Asana, Monday). Книжковий кут — основний диференціатор. Добре конвертується на Headway.", intent:"Informational", gap:"Відсутні статті про time-blocking і deep work", articles:["how-to-be-more-efficient","how-to-focus","how-to-focus-on-school-work","how-to-focus-on-yourself","how-to-increase-focus-at-work","how-to-train-your-brain-to-focus","how-to-improve-focus-and-memory","how-to-overcome-procrastination","a-step-by-step-guide-to-increase-your-productivity","best-productivity-apps-to-stay-focused","productivity-apps","how-to-work-from-home","cal-newport","cal-newport-time-blocking","slow-productivity","monk-mode-achieve-your-goals-through-deep-focus","attention-span-meaning","tips-to-increase-your-focus-and-retention","over-60-of-people-want-to-be-more-productive","the-productivity-cycle","benefits-of-delegation","delegation-of-authority-matrix"] },
  { id:11, emoji:"🔄", pal:"wellness", name:"Звички & Виклики", pillar:"Habit Formation & 30-Day Challenges", count:24, priority:"medium", seoNote:"Seasonal spikes (New Year, вересень). '75 Hard', '28-day challenge' — viral-prone контент. Є канібалізація між схожими challenge статтями.", intent:"Informational", gap:"Статті про виклики не пов'язані між собою", articles:["how-long-does-it-take-to-build-a-habit","small-habits","microhabits","bad-habits-examples","daily-habits-to-track","productive-hobbies-to-pick-up","30-day-challenge-ideas","best-self-care-challenges","best-self-growth-challenges","best-self-love-challenges","the-21-day-wellness-challenge","complete-guide-75-hard-challenge","75-soft-challenge","28-day-walking-challenge","saving-challenges-to-try","100-envelope-challenge","new-things-to-try","disappear-for-6-months-rules","disappear-for-3-months","it-s-time-to-disappear-for-90-days","the-winter-arc","how-to-change-your-life-in-30-days","systematic-self-improvement-technique","how-to-develop-discipline"] },
  { id:12, emoji:"🔥", pal:"wellness", name:"Психічне здоров'я & Вигорання", pillar:"Mental Health, Burnout & Anxiety", count:28, priority:"high", seoNote:"Постійно зростаючий тренд. 'Signs of burnout', 'burnout recovery stages' — багатосторінкова стратегія. Потребує E-E-A-T (medical accuracy).", intent:"Informational", gap:"Потрібні author credentials / медична перевірка для E-E-A-T", articles:["symptoms-of-burnout","signs-of-burnout-at-work","12-stages-of-burnout","burnout-recovery-stages","how-to-recover-from-burnout","how-to-recover-from-burnout-while-still-working","how-to-prevent-burnout","compassion-fatigue-vs-burnout","caregiver-burnout","startup-burnout","summer-slowdown-study","mental-exhaustion","how-to-reduce-stress-and-anxiety","how-to-reduce-stress","how-to-manage-stress","how-to-sleep-better","how-to-sleep-better-at-night-naturally","how-to-sleep-better-with-anxiety","how-to-meditate","how-to-meditate-in-bed","how-to-practice-mindfulness","how-to-practice-mindfulness-for-anxiety","how-to-practice-mindfulness-meditation","rewire-your-anxious-brain","why-do-i-cry-so-easily","no-motivation-to-do-anything","how-to-improve-mental-health-in-workplace","remote-working-research"] },
  { id:13, emoji:"🧠", pal:"career", name:"Мозок, Пам'ять & Когніція", pillar:"Brain Health, Memory & Cognitive Skills", count:18, priority:"high", seoNote:"Унікальний кластер для Headway — прямий зв'язок з app value prop. 'Brain rot', 'dopamine reset' — trending topics 2024–2025.", intent:"Informational", gap:"Trending тема — потрібно нарощувати швидко", articles:["what-is-brain-rot","how-to-get-rid-of-brain-rot","brain-rot-quiz","brain-detox","dopamine-menu","dopamine-reset","dopamine-detox-app","how-to-stop-dopamine-addiction","hyperfixation","how-to-improve-memory","how-to-improve-my-short-term-memory","how-to-improve-working-memory","9-types-of-intelligence","is-emotional-intelligence-important","intelligence-study","how-to-be-objective","the-pathway-to-effective-thinking","how-to-learn-quickly"] },
  { id:14, emoji:"💪", pal:"wellness", name:"Самооцінка, Впевненість & Ідентичність", pillar:"Self-Esteem, Confidence & Identity", count:20, priority:"medium", seoNote:"Запити з книжковим кутом мають нижчу конкуренцію. 'How to build confidence' — великий об'єм, але конкурентний.", intent:"Informational", gap:"Відсутній зв'язок з конкретними книгами Headway", articles:["how-to-build-confidence","how-to-build-self-confidence","how-to-improve-self-esteem","how-to-stop-being-insecure","how-to-love-yourself","how-to-focus-on-yourself","silencing-the-inner-critic","how-to-be-more-assertive","how-to-be-charming","how-to-be-charismatic","bubbly-personality","type-a-vs-type-b","comparing-yourself-to-others","i-m-37-and-i-ve-never-felt-that-sharp-and-confident","confidence-quotes","self-worth-quotes","self-love-quotes","how-to-find-yourself","how-to-find-your-passion","what-should-i-do-with-my-life"] },
  { id:15, emoji:"❤️", pal:"social", name:"Стосунки, Любов & Романтика", pillar:"Relationships, Love & Communication", count:35, priority:"medium", seoNote:"'Love bombing', 'situationship meaning', 'breakup season' — viral/trending. Один з найбільших кластерів. Потребує підкластерів.", intent:"Informational", gap:"Кластер занадто широкий — варто розбити на підтеми", articles:["7-red-flags-in-relationships","7-red-flags-in-friendships","what-is-breadcrumbing","love-bombing-cycle","love-bombing-examples","love-bombing-vs-genuine-interest","situationship-meaning","golden-retriever-boyfriend-meaning","soft-launch","march-theory","breakup-season","how-to-rebuild-trust-in-a-relationship","how-to-communicate-effectively-in-a-relationship","how-to-stop-overthinking-in-relationship","how-to-stop-overthinking-after-being-cheated-on","how-to-control-your-emotions-in-a-relationship","how-to-set-boundaries-in-relationship","how-to-set-boundaries-with-friends","how-to-set-boundaries-with-family","how-to-set-boundaries-at-work","how-to-set-boundaries-with-parents","how-to-be-a-better-girlfriend","how-to-set-relationship-goals","couple-goal","apps-for-couples","how-to-deal-with-toxic-people","letting-go-of-toxic-people","betrayal-meaning-in-relationship","broken-trust-quotes","what-is-a-trauma-bond","how-to-fix-anxious-attachment-style","soulmate-quotes","very-short-love-quotes-for-him","deep-love-quotes-for-him","short-heart-touching-deep-love-quotes-for-him"] },
  { id:16, emoji:"👨‍👩‍👧", pal:"social", name:"Батьківство & Сім'я", pillar:"Parenting, Family & Childhood Trauma", count:16, priority:"low", seoNote:"Нішевий, але лояльний сегмент. 'Conscious parenting', 'no-yelling challenge' — сильні статті. Слабкий зв'язок з Headway продуктом.", intent:"Informational", gap:"Не очевидний зв'язок з Headway books", articles:["how-to-raise-an-emotionally-intelligent-child","fix-toxic-parenting","i-dont-want-to-be-the-mom-i-feared","learning-to-be-the-mom-i-needed","how-to-be-a-calm-mother","how-to-discipline-a-child-without-yelling-or-hitting","try-the-28-day-no-yelling-challenge","parents-who-struggle-to-control-their-anger","yelling-dads-raise-insecure-children","full-time-father","coparenting-with-a-narcissist","best-co-parenting-app","switch-from-gentle-parenting-to-fafo-parenting","how-to-help-kids-focus","childhood-trauma-in-adults","what-is-childhood-trauma"] },
  { id:17, emoji:"💼", pal:"career", name:"Кар'єра & Лідерство", pillar:"Career Growth, Leadership & Management", count:32, priority:"high", seoNote:"Цінний кластер для B2B (L&D). Salary negotiation статті — high commercial intent. Сильний linkbait для LinkedIn аудиторії.", intent:"Informational", gap:"Відсутні статті про remote leadership та AI in careers", articles:["how-to-create-a-career-plan","how-to-choose-a-career","how-to-get-promoted","signs-of-a-high-performer","what-is-a-high-performer","how-to-become-top-performer-at-work","how-to-become-a-manager","how-to-be-a-good-manager","how-to-be-a-good-leader","how-to-be-a-good-leader-at-work","top-5-habits-to-become-a-better-manager","female-leadership-qualities","personal-leadership-development-plan","what-is-personal-leadership","charismatic-vs-autocratic-leadership","how-to-become-a-ceo","how-to-become-a-copywriter","how-to-become-a-software-engineer","how-to-become-a-project-manager","how-to-negotiate-salary","how-to-negotiate-salary-offer-via-email","how-to-negotiate-salary-after-job-offer","how-to-negotiate-salary-in-interview","how-to-negotiate-salary-for-promotion","how-to-motivate-employees","how-to-motivate-employees-without-money","how-to-prevent-employees-from-burning-out","how-to-give-constructive-feedback","how-to-empower-your-team","how-to-improve-mental-health-in-workplace","is-micromanaging-bullying","how-to-deal-with-a-micromanaging-boss"] },
  { id:18, emoji:"💰", pal:"quotes", name:"Підприємництво & Фінанси", pillar:"Entrepreneurship, Finance & Money", count:18, priority:"medium", seoNote:"'How to save money', 'how to budget' — великий об'єм. Прив'язаний до фінансових книг (Rich Dad, Psychology of Money).", intent:"Informational", gap:"Можна підсилити зв'язком з фінансовими книгами Headway", articles:["how-to-start-a-business","how-to-start-a-small-business","how-to-start-small-business-online","how-to-start-small-business-at-home","how-to-grow-your-business","how-to-write-business-plan","how-to-become-an-entrepreneur","how-to-become-a-billionaire","learn-business-basics","how-to-take-control-of-your-money","how-to-save-money","how-to-save-money-fast","how-to-save-money-for-a-house","how-to-save-money-fast-on-low-income","how-to-budget-and-save-money","best-budgeting-apps","best-investment-apps","no-spend-january"] },
  { id:19, emoji:"🗣️", pal:"career", name:"Соціальні навички & Комунікація", pillar:"Social Skills, Communication & Networking", count:20, priority:"high", seoNote:"'Public speaking fear' — великий об'єм. Прямий зв'язок з Skillsta (soft skills product). Стратегічний cross-product кластер.", intent:"Informational", gap:"Слабкий cross-link між цим кластером і Skillsta", articles:["how-to-communicate-effectively","how-to-improve-communication-skills","how-to-improve-communication-skills-at-work","how-to-speak-like-a-ceo","how-to-speak-like-a-girlboss","how-to-speak-in-public-confidently","how-to-overcome-fear-of-public-speaking","how-to-network","how-to-talk-to-anyone","how-to-read-people","how-to-read-body-language","how-to-be-a-better-listener","how-to-start-a-conversation","how-to-become-a-well-spoken-person","how-to-become-an-interesting-person","how-to-become-the-most-interesting-person-in-the-room","how-to-be-less-socially-awkward","social-intelligence-skills","communication-styles-quiz","i-dont-date-i-attract"] },
  { id:20, emoji:"🌅", pal:"wellness", name:"Ранкові ритуали & Lifestyle", pillar:"Morning Routines & Daily Lifestyle Design", count:22, priority:"medium", seoNote:"Viral-prone кластер (Ashton Hall, Mark Wahlberg routines). Seasonal пік на початку року. Відмінна точка входу для Headway App.", intent:"Informational", gap:"Celebrities routines застарівають — потрібно оновлювати", articles:["morning-routine-ideas","morning-routine-list","morning-routine-for-peak-productivity","creating-a-morning-routine-for-success","how-to-build-a-morning-routine","6-miracle-morning-routine-steps","the-5-am-club-waking-early","slow-morning-meaning","stop-wasting-your-evenings","daily-routine-of-a-successful-woman","ashton-hall-morning-routine","mark-wahlberg-daily-routine","david-goggins-daily-routine","elon-musk-daily-routine","bill-gates-daily-routine-habits","sunday-reset-routine","new-year-resolution","new-years-resolutions-survey","new-year-resolutions-study","reflection-questions","goal-ideas","what-are-the-most-likely-consequences-of-setting-unrealistic-goals"] },
  { id:21, emoji:"📱", pal:"tech", name:"Мобільні додатки & Tech", pillar:"Best Apps by Category & Platform", count:38, priority:"low", seoNote:"Великий кластер але швидко застаріває. iPhone 11/12/13 статті вже мертві. Фокус потрібен на evergreen app-category запитах.", intent:"Informational / Navigational", gap:"Device-specific статті (iPhone 11, 12) — мертвий трафік", articles:["20-best-apps-for-android","essential-apps","essential-phone-apps","apps-iphone-11-and-pro","apps-iphone14-and-pro","best-iphone-13-apps","iphone-12-apps","best-productivity-apps-to-stay-focused","best-apps-for-self-improvement","best-apps-for-motivation","best-apps-for-productivity","best-learning-apps","best-apps-for-entrepreneurs","best-business-apps","best-to-do-list-apps","best-workout-apps","best-meditation-apps","best-parenting-apps","best-language-learning-apps","educational-apps","reading-apps-for-kids","apps-like-tiktok","apps-like-pinterest","apps-like-discord","apps-like-snapchat","apps-to-make-friends","apps-for-couples","best-apple-watch-apps","best-ipad-apps","travel-apps","best-game-apps","top-fun-apps","10-apps-that-make-you-smarter","best-ai-apps-for-iphone","productive-apps-instead-of-social-media","personal-growth-tools","personal-development-tools","best-brain-training-apps"] },
  { id:22, emoji:"🎙️", pal:"audio", name:"Подкасти", pillar:"Best Podcasts by Topic", count:32, priority:"low", seoNote:"Великий і стабільний кластер. 'Best podcasts about X' — постійний трафік. Легко cross-link з книжковими кластерами.", intent:"Informational", gap:"Подкасти слабко пов'язані з Headway core product", articles:["best-podcast-apps","best-podcasts-about-books","best-podcasts-about-life","best-podcasts-about-money","best-podcasts-about-leadership","best-podcasts-for-anxiety","best-podcasts-for-entrepreneurs","best-mental-health-podcasts","best-psychology-podcasts","best-relationship-podcasts","best-self-love-podcast","podcasts-about-love","best-podcasts-for-women","best-podcasts-for-men","self-help-podcasts","best-history-podcasts","best-podcasts-about-space","best-outdoor-podcasts","best-running-podcast","best-investing-podcasts","best-podcasts-about-stocks","best-podcasts-about-religion","best-podcasts-about-cults","best-political-podcasts","best-movie-podcasts","best-music-podcasts","best-tech-podcasts","best-philosophy-podcasts","best-ai-podcasts","best-educational-podcasts","best-road-trip-podcasts","best-comedy-podcasts"] },
  { id:23, emoji:"✨", pal:"quotes", name:"Цитати & Натхнення", pillar:"Quotes Collections & Inspirational Content", count:30, priority:"low", seoNote:"High volume для окремих запитів ('soulmate quotes'). Добре конвертується на email. Ризик: shallow content знижує E-E-A-T всього блогу.", intent:"Informational", gap:"Shallow content — ризик для загального авторитету домену", articles:["self-worth-quotes","self-love-quotes","confidence-quotes","soulmate-quotes","toxic-people-quotes","broken-trust-quotes","very-short-love-quotes-for-him","deep-love-quotes-for-him","short-heart-touching-deep-love-quotes-for-him","one-day-at-a-time-quotes","wellness-wednesday-quotes","morning-motivational-quotes-for-work","friday-inspirational-quotes-for-work","short-inspirational-work-quotes","funny-inspirational-quotes-for-work","funny-inspirational-quotes","funny-short-quotes","achievement-quotes","trust-the-process-quotes","uplifting-comfort-grief-quotes","short-inspirational-quotes-after-losing-a-loved-one","you-are-enough-quotes","proud-of-you-quotes","positive-thoughts-good-morning-quotes","inspirational-quotes-for-women","unique-deep-self-quotes","parenting-quotes","48-laws-of-power-quotes","the-alchemist-quotes","the-four-agreements-quotes"] },
  { id:24, emoji:"📵", pal:"tech", name:"Цифрова гігієна & Screen Time", pillar:"Doomscrolling, Social Media & Digital Wellness", count:14, priority:"high", seoNote:"'What is doomscrolling', 'brain rot' — viral запити Z-покоління. Сильне CTA до Headway як альтернативи TikTok. Зростаючий тренд.", intent:"Informational", gap:"Малий кластер — є куди рости (digital detox, screen-free week)", articles:["what-is-doomscrolling","10-reasons-why-screen-time-is-bad","what-are-digital-habits","how-to-stop-scrolling-addiction","replace-doom-scrolling-with-a-microlearning-app","apps-to-stop-doomscrolling","things-to-do-instead-of-doomscrolling","what-to-replace-social-media-with","how-to-stop-watching-youtube","rawdogging-boredom","what-is-rage-bait","i-reclaimed-my-time-with-a-15-minute-daily-habit","how-i-replaced-scrolling-with-daily-learning","educational-scrolling-app"] },
  { id:25, emoji:"🚀", pal:"product", name:"Headway Brand & Product", pillar:"App, Company News & Product Content", count:22, priority:"critical", seoNote:"Branded + BOFU контент. Прямий вплив на конверсію. Включає news, app descriptions, social proof і user stories.", intent:"Navigational / Transactional", gap:"User stories і case studies — потрібно більше для BOFU", articles:["what-is-the-headway-app-and-how-does-it-work","how-much-does-the-headway-app-cost","discover-the-headway-app","headway-the-app-to-kickstart-your-self-development-journey","headway-vs-blinklist","headway-vs-audible","headway-vs-ai","headway-growth-plans","grow-smarter-not-harder-with-headway-app","headway-became-the-app-of-the-day-in-the-usa","headway-received-an-editors-choice-badge-from-apple","headway-made-the-list-of-the-top-50-startups-in-europe","headway-most-promising-edtech-startups","headway-recognized-among-gsv-edtech-150","founder-of-headway-named-european-tech-entrepreneur","novum-design-award","essence-of-ukraine-headway","headway-scholarship-winner","headway-work-life-balance","i-used-headway-for-2-months","how-i-use-headway-bite-sized-learning","listen-tab-in-the-headway-app"] },
];

const LEGEND = [
  { pal:"books",   label:"Книги & Читання" },
  { pal:"fiction", label:"Художня проза" },
  { pal:"wellness",label:"Здоров'я & Зростання" },
  { pal:"career",  label:"Кар'єра & Навчання" },
  { pal:"social",  label:"Стосунки & Сім'я" },
  { pal:"tech",    label:"Tech & Додатки" },
  { pal:"product", label:"Headway Product" },
  { pal:"quotes",  label:"Цитати & Фінанси" },
  { pal:"audio",   label:"Аудіо & Подкасти" },
];

const PRIORITY = {
  critical: { label:"Critical", bg:"#FEE2E2", color:"#991B1B", ring:"#F87171" },
  high:     { label:"High",     bg:"#FEF3C7", color:"#92400E", ring:"#FCD34D" },
  medium:   { label:"Medium",   bg:"#E0F2FE", color:"#075985", ring:"#7DD3FC" },
  low:      { label:"Low",      bg:"#F1F5F9", color:"#475569", ring:"#CBD5E1" },
};

const INTENT_STYLE = {
  "Informational":                { bg:"#F0FDF4", color:"#166534" },
  "Commercial Investigation":     { bg:"#FFF7ED", color:"#9A3412" },
  "Informational / Commercial":   { bg:"#EFF6FF", color:"#1D4ED8" },
  "Informational / Navigational": { bg:"#F8FAFC", color:"#334155" },
  "Navigational / Informational": { bg:"#FAF5FF", color:"#6B21A8" },
  "Navigational / Transactional": { bg:"#F0FDF4", color:"#14532D" },
};

export default function App() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch]     = useState("");
  const [filterPal, setFilterPal]         = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [sortBy, setSortBy]     = useState("id");

  const total = clusters.reduce((s, c) => s + c.count, 0);
  const criticalCount = clusters.filter(c => c.priority === "critical").length;
  const highCount     = clusters.filter(c => c.priority === "high").length;

  const filtered = useMemo(() => {
    let list = clusters.filter(c => {
      const q = search.toLowerCase();
      return (
        (!q || c.name.toLowerCase().includes(q) || c.pillar.toLowerCase().includes(q) || c.articles.some(a => a.includes(q))) &&
        (filterPal === "all" || c.pal === filterPal) &&
        (filterPriority === "all" || c.priority === filterPriority)
      );
    });
    if (sortBy === "count")    list = [...list].sort((a,b) => b.count - a.count);
    if (sortBy === "priority") {
      const order = { critical:0, high:1, medium:2, low:3 };
      list = [...list].sort((a,b) => order[a.priority] - order[b.priority]);
    }
    return list;
  }, [search, filterPal, filterPriority, sortBy]);

  return (
    <div style={{ background:"#F6F3EE", minHeight:"100vh", fontFamily:"Georgia, serif" }}>

      {/* ─── HEADER ─── */}
      <div style={{ background:"#1A1814", borderBottom:"1px solid #2E2B25" }}>
        <div style={{ maxWidth:1400, margin:"0 auto", padding:"32px 40px 0" }}>

          {/* top row */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:20, paddingBottom:24 }}>
            <div>
              <div style={{ fontSize:11, letterSpacing:"0.22em", color:"#6B6350", textTransform:"uppercase", fontFamily:"monospace", marginBottom:8 }}>
                makeheadway.com / blog — seo topical analysis
              </div>
              <h1 style={{ margin:0, fontSize:30, fontWeight:700, color:"#F5F0E8", letterSpacing:"-0.02em", lineHeight:1 }}>
                Topical Cluster Map
              </h1>
              <p style={{ margin:"10px 0 0", fontSize:14, color:"#8A8070", fontFamily:"monospace" }}>
                {clusters.length} кластерів · {total} статей
              </p>
            </div>

            {/* stat pills */}
            <div style={{ display:"flex", gap:10, flexWrap:"wrap", alignItems:"center" }}>
              {[
                { label:"Critical", val:criticalCount, bg:"#7F1D1D", color:"#FCA5A5" },
                { label:"High priority", val:highCount, bg:"#78350F", color:"#FCD34D" },
                { label:"Всього статей", val:total, bg:"#1E3A5F", color:"#93C5FD" },
              ].map(s => (
                <div key={s.label} style={{ background:s.bg, borderRadius:8, padding:"8px 16px", display:"flex", flexDirection:"column", alignItems:"center", minWidth:80 }}>
                  <span style={{ fontSize:22, fontWeight:700, color:s.color, fontFamily:"monospace", lineHeight:1 }}>{s.val}</span>
                  <span style={{ fontSize:10, color:"#A09880", marginTop:3, fontFamily:"monospace", letterSpacing:"0.05em" }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* controls */}
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", paddingBottom:16, alignItems:"center" }}>
            <input placeholder="🔍  Пошук кластера або URL…" value={search} onChange={e => setSearch(e.target.value)}
              style={{ background:"#26231E", border:"1px solid #3A3628", borderRadius:8, color:"#D8D0C4", padding:"9px 16px", fontSize:14, width:240, fontFamily:"Georgia,serif", outline:"none" }}
            />
            <select value={filterPal} onChange={e => setFilterPal(e.target.value)}
              style={{ background:"#26231E", border:"1px solid #3A3628", borderRadius:8, color:"#D8D0C4", padding:"9px 14px", fontSize:13, fontFamily:"monospace", cursor:"pointer", outline:"none" }}
            >
              <option value="all">Всі категорії</option>
              {LEGEND.map(l => <option key={l.pal} value={l.pal}>{l.label}</option>)}
            </select>
            <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)}
              style={{ background:"#26231E", border:"1px solid #3A3628", borderRadius:8, color:"#D8D0C4", padding:"9px 14px", fontSize:13, fontFamily:"monospace", cursor:"pointer", outline:"none" }}
            >
              <option value="all">Всі пріоритети</option>
              {["critical","high","medium","low"].map(p => <option key={p} value={p}>{PRIORITY[p].label}</option>)}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{ background:"#26231E", border:"1px solid #3A3628", borderRadius:8, color:"#D8D0C4", padding:"9px 14px", fontSize:13, fontFamily:"monospace", cursor:"pointer", outline:"none" }}
            >
              <option value="id">За порядком</option>
              <option value="count">За кількістю статей</option>
              <option value="priority">За пріоритетом</option>
            </select>
          </div>

          {/* legend pills */}
          <div style={{ display:"flex", gap:6, paddingBottom:18, flexWrap:"wrap" }}>
            {LEGEND.map(l => {
              const p = PALETTE[l.pal];
              const active = filterPal === l.pal;
              return (
                <button key={l.pal} onClick={() => setFilterPal(active ? "all" : l.pal)}
                  style={{ display:"flex", alignItems:"center", gap:6, background: active ? p.bg : "transparent", border:`1px solid ${active ? p.border : "#3A3628"}`, borderRadius:20, padding:"4px 12px", cursor:"pointer", transition:"all 0.15s" }}
                >
                  <div style={{ width:7, height:7, borderRadius:"50%", background:p.dot }} />
                  <span style={{ fontSize:12, fontFamily:"monospace", color: active ? p.text : "#7A7058" }}>{l.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── GRID ─── */}
      <div style={{ maxWidth:1400, margin:"0 auto", padding:"28px 40px 100px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign:"center", color:"#A09880", padding:100, fontSize:18, fontFamily:"monospace" }}>Нічого не знайдено</div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(360px, 1fr))", gap:16 }}>
            {filtered.map(c => (
              <Card key={c.id} c={c} open={selected===c.id} onToggle={() => setSelected(selected===c.id ? null : c.id)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Card({ c, open, onToggle }) {
  const p  = PALETTE[c.pal];
  const pr = PRIORITY[c.priority];
  const is = INTENT_STYLE[c.intent] || { bg:"#F8FAFC", color:"#334155" };
  const pct = Math.min(100, (c.count / 42) * 100);

  return (
    <div onClick={onToggle} style={{
      background: open ? p.light : "#FFFFFF",
      border: `1.5px solid ${open ? p.border : "#E8E2D8"}`,
      borderRadius:14, padding:"22px 24px 18px",
      cursor:"pointer", transition:"all 0.18s",
      boxShadow: open ? `0 6px 24px ${p.dot}22` : "0 1px 4px #00000010",
      position:"relative",
    }}>
      {/* top accent */}
      <div style={{ position:"absolute", top:0, left:24, right:24, height:3, background:p.dot, borderRadius:"0 0 3px 3px", opacity: open ? 1 : 0.3 }} />

      {/* header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
        <div style={{ display:"flex", gap:12, alignItems:"flex-start", flex:1, minWidth:0 }}>
          <span style={{ fontSize:22, lineHeight:1, marginTop:2, flexShrink:0 }}>{c.emoji}</span>
          <div style={{ minWidth:0 }}>
            <div style={{ fontSize:16, fontWeight:700, color:"#1A1814", lineHeight:1.3, letterSpacing:"-0.01em" }}>
              {c.name}
            </div>
            <div style={{ fontSize:12, color:"#8A8070", marginTop:4, fontFamily:"monospace", letterSpacing:"0.01em" }}>
              {c.pillar}
            </div>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:6, flexShrink:0, marginLeft:12 }}>
          <div style={{ background:p.bg, border:`1px solid ${p.border}`, borderRadius:20, padding:"3px 12px", fontSize:15, color:p.text, fontFamily:"monospace", fontWeight:700 }}>
            {c.count}
          </div>
          <div style={{ background:pr.bg, borderRadius:6, padding:"2px 8px", fontSize:11, color:pr.color, fontFamily:"monospace", fontWeight:700, letterSpacing:"0.04em" }}>
            {pr.label}
          </div>
        </div>
      </div>

      {/* progress bar */}
      <div style={{ height:4, background:"#EDE9E0", borderRadius:2, margin:"0 0 14px" }}>
        <div style={{ height:"100%", width:`${pct}%`, background:p.dot, borderRadius:2, transition:"width 0.4s" }} />
      </div>

      {/* intent badge */}
      <span style={{ display:"inline-block", fontSize:11, padding:"3px 10px", borderRadius:5, background:is.bg, color:is.color, fontFamily:"monospace", letterSpacing:"0.02em", marginBottom:12 }}>
        {c.intent}
      </span>

      {/* seo note */}
      <div style={{ fontSize:13.5, color:"#5C5448", lineHeight:1.65, fontStyle:"italic" }}>
        {c.seoNote}
      </div>

      {/* gap / opportunity */}
      <div style={{ marginTop:12, padding:"10px 14px", background:`${p.dot}12`, borderLeft:`3px solid ${p.dot}`, borderRadius:"0 6px 6px 0" }}>
        <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:"0.1em", color:p.dot, fontFamily:"monospace", marginBottom:3 }}>Gap / Opportunity</div>
        <div style={{ fontSize:13, color:p.text, lineHeight:1.5 }}>{c.gap}</div>
      </div>

      {/* expanded articles */}
      {open && (
        <div style={{ borderTop:`1px solid ${p.border}`, marginTop:16, paddingTop:14 }}>
          <div style={{ fontSize:10, letterSpacing:"0.12em", textTransform:"uppercase", color:p.dot, fontFamily:"monospace", marginBottom:10 }}>
            URL в кластері ({c.articles.length} показано)
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
            {c.articles.map((a,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:8, padding:"5px 10px", background:"#FFFFFF", border:`1px solid ${p.border}`, borderRadius:6, fontFamily:"monospace", fontSize:12, color:"#5C5448", wordBreak:"break-all" }}>
                <div style={{ width:5, height:5, borderRadius:"50%", background:p.dot, flexShrink:0 }} />
                /blog/{a}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ position:"absolute", bottom:12, right:16, fontSize:10, color:"#C4BFB5", fontFamily:"monospace" }}>
        {open ? "▲ згорнути" : "▼ розгорнути"}
      </div>
    </div>
  );
}
