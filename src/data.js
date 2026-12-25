// Every project on the site lives in this file. Edit it to add or fill in a project.
//
// c        'web' | 'app' | 'journal' | 'system' are client work, 'own' is mine
// kind     for my own projects: 'webapp' | 'desktop' | 'game'
// who      the client's name (client work only)
// problem  what needed solving        built    what I made to solve it
// status   short badge, e.g. 'Live'   tech     a few stack words
// live     public site address        repo     source code address        play  Google Play address
// shots    [file in public/img/shots, caption]; thumb is the small card picture
// video    file in public/media, without .mp4; shown first on the project page
// features three short [title, text] points for "What it does"
// also     more client kinds it is listed under, e.g. ['system']
// win      a desktop program (changes the drawn icon)
// draft    true = details still missing. Drafts show on `npm run dev` only and are left out of the built site.

var gh = 'https://github.com/Muhit-1/';

export var CATS = {
  web: 'Websites', app: 'Apps', journal: 'Journal', system: 'Business software',
  webapp: 'Web apps', desktop: 'Desktop apps', game: 'Games'
};
// one of each, for a project's "Type"
export var KIND_NAMES = { web: 'Website', app: 'Mobile app', journal: 'Journal', system: 'Business software', webapp: 'Web app', desktop: 'Desktop app', game: 'Game' };
export var CLIENT_CATS = ['web', 'app', 'journal', 'system'];
export var OWN_CATS = ['webapp', 'desktop', 'game'];

var all = [
  // ---------- client work ----------
  {
    id: 'samtrek', c: 'web', name: 'SAMTrek website', who: 'SAMTrek',
    problem: 'An IT company in Germany needed a site that explains its services and prices clearly.',
    built: 'Their company website: every service on its own page, case studies and a pricing guide.',
    tech: ['WordPress', 'Elementor'], status: 'Live', live: 'https://www.sam-trek.com',
    thumb: 'samtrek-thumb',
    shots: [
      ['samtrek-home', 'Smart software, built for growth'],
      ['samtrek-home2', 'Four service areas at a glance'],
      ['samtrek-services', 'Every service, with what it covers'],
      ['samtrek-software', 'Each service has its own page'],
      ['samtrek-solutions', 'Case studies of real projects'],
      ['samtrek-pricing', 'A pricing guide and a quote request'],
      ['samtrek-phone', 'It works on a phone too']
    ],
    features: [
      ['Service pages', 'Each service explained, with what is included.'],
      ['Case studies', 'Real projects, from the problem to the result.'],
      ['Pricing guide', 'Ways to start, and a free quote request.']
    ]
  },
  {
    id: 'durvich', c: 'web', name: 'Dürvich & Co.', who: 'Dürvich & Co.',
    problem: 'A new leather goods brand in Bangladesh needed to sell online and earn trust from the first visit.',
    built: 'An online shop for their wallets and bags, with cash on delivery across the country.',
    tech: ['WordPress', 'WooCommerce', 'Elementor'], status: 'Live', live: 'https://www.durvich.com',
    thumb: 'durvich-thumb',
    shots: [
      ['durvich-home', 'Leather, made simple: the home page'],
      ['durvich-home2', 'Pick a wallet or a bag'],
      ['durvich-shop', 'The shop, with filters'],
      ['durvich-product', 'Each product with its price and details'],
      ['durvich-about', 'The brand story'],
      ['durvich-phone', 'It works on a phone too']
    ],
    features: [
      ['Wallets and bags', 'Shop by category, with filters.'],
      ['Cash on delivery', 'To all 64 districts, with order tracking.'],
      ['Clear policies', 'Shipping, exchange and refund pages buyers can trust.']
    ]
  },
  {
    id: 'shopnojhuri', c: 'web', name: 'ShopnoJhuri', who: 'ShopnoJhuri',
    problem: 'A shop in Dhaka needed to sell online, with products that come in several colours.',
    built: 'A shop for toys and bags, with clear categories and a colour picker on each product.',
    tech: ['WordPress', 'WooCommerce', 'Elementor'], status: 'Live', live: 'https://www.shopnojhuri.com',
    thumb: 'shopnojhuri-thumb',
    shots: [
      ['shopnojhuri-home', 'Your basket of dreams: the home page'],
      ['shopnojhuri-home2', 'Toys and bags, each with its categories'],
      ['shopnojhuri-shop', 'The whole shop, with filters'],
      ['shopnojhuri-category', 'One category, ready to sort'],
      ['shopnojhuri-product', 'Each product with photos and features'],
      ['shopnojhuri-phone', 'It works on a phone too']
    ],
    features: [
      ['Clear categories', 'Products sorted so buyers find them fast.'],
      ['Colour variants', 'Pick a colour and see that version.'],
      ['Order tracking', 'Cart, checkout and a page to track an order.']
    ]
  },
  {
    id: 'medilog24-site', c: 'web', name: 'MediLog24 website', who: 'SAMTrek',
    problem: 'A new medical records app needed a page that explains it in a minute, and earns trust with health data.',
    built: 'The app\'s website: how it works in four steps, where the files are kept, a FAQ and support.',
    tech: ['WordPress', 'Elementor'], status: 'Live', live: 'https://www.medilog24.com',
    thumb: 'medisite-thumb',
    shots: [
      ['medisite-home', 'Every medical document on one dated timeline'],
      ['medisite-how', 'How it works, in four steps'],
      ['medisite-drive', 'The files stay in your own Google Drive'],
      ['medisite-who', 'Who it is for'],
      ['medisite-faq', 'Answers to common questions'],
      ['medisite-support', 'A support page'],
      ['medisite-phone', 'It works on a phone too']
    ],
    features: [
      ['Four steps', 'Shows how the app works, one step at a time.'],
      ['Privacy, explained', 'Makes clear the files stay in your own Google Drive.'],
      ['Ready for the store', 'Privacy, terms and delete-account pages for Google Play.']
    ]
  },
  {
    id: 'vaaii-site', c: 'web', name: 'Vaaii website', who: 'Vaaii',
    problem: 'Sending a small parcel abroad by courier can cost more than what is inside it.',
    built: 'A website where senders find travellers who already have a trip booked and space in their bag.',
    tech: ['WordPress', 'Elementor'], status: 'Live', live: 'https://www.vaaii.com',
    thumb: 'vaaiisite-thumb',
    shots: [
      ['vaaiisite-home', 'Share love across any distance'],
      ['vaaiisite-how', 'How it works, for senders and for travellers'],
      ['vaaiisite-why', 'Why it works, and the safety notes'],
      ['vaaiisite-post', 'Post a trip or a parcel'],
      ['vaaiisite-faq', 'Answers before you sign up'],
      ['vaaiisite-phone', 'It works on a phone too']
    ],
    features: [
      ['Find a traveller', 'Browse trips by route and date.'],
      ['Post a listing', 'A trip or a parcel, in a few steps.'],
      ['Members only', 'Routes are shown to signed-in members, to keep people safe.']
    ]
  },
  {
    id: 'vaaii', c: 'app', name: 'Vaaii app', who: 'Vaaii',
    problem: 'Travellers and senders need to find each other on the go, not only at a computer.',
    built: 'The Vaaii app for Android: find a traveller or a sender, post a listing and manage it from your phone.',
    tech: ['PWA', 'Android'], status: 'On Google Play',
    play: 'https://play.google.com/store/apps/details?id=com.vaaii.app', live: 'https://www.vaaii.com',
    thumb: 'vaaii-thumb',
    shots: [
      ['vaaii-start', 'Find a traveller or a sender'],
      ['vaaii-post', 'Post a trip or a parcel, step by step'],
      ['vaaii-tablet', 'On a tablet too']
    ],
    features: [
      ['People on your route', 'Search travellers and senders by route.'],
      ['Post in three steps', 'A trip or a parcel, with dates and weight.'],
      ['Your listings', 'See what is active and what is archived.']
    ]
  },
  {
    id: 'medilog24', c: 'app', name: 'MediLog24', who: 'SAMTrek',
    problem: 'Family medical papers get lost in drawers, and are never there when the doctor asks.',
    built: 'An Android app and a web portal that keep each person\'s records on a dated timeline, saved in their own Google Drive.',
    tech: ['Android', 'Next.js', 'Google Drive'], status: 'On Google Play',
    play: 'https://play.google.com/store/apps/details?id=com.samtrek.medilog24', live: 'https://portal.medilog24.com',
    thumb: 'mediapp-thumb',
    shots: [
      ['mediapp-timeline', 'One home screen, quick sharing and visit logs'],
      ['mediapp-add', 'Sorted for you: snap a paper or upload a file'],
      ['mediapp-emergency', 'Emergency info, one tap away'],
      ['mediapp-tablet', 'On a tablet too'],
      ['mediapp-portal', 'The web portal: the same account on a big screen'],
      ['mediapp-portalphone', 'The portal on a phone']
    ],
    features: [
      ['A timeline per person', 'Yourself, a parent, a child: records never mix.'],
      ['Snap or upload', 'Photograph a paper or add a PDF; it is dated and typed.'],
      ['Share safely', 'A link for the doctor that ends on its own.']
    ]
  },
  {
    id: 'exin-finance', c: 'app', also: ['system'], name: 'Exin Finance', who: 'Exin Finance',
    problem: 'Small businesses keep their books in spreadsheets, where one wrong cell breaks the totals.',
    built: 'A bookkeeping app for Android and the web that feels like a sheet, but locks the balance and checks every amount.',
    tech: ['React', 'NestJS', 'Prisma', 'Android'], status: 'On Google Play',
    play: 'https://play.google.com/store/apps/details?id=com.samtrek.exinfinance', live: 'https://exin-finance.sam-trek.com',
    thumb: 'exin-thumb',
    shots: [
      ['exin-web', 'Books that feel like a sheet'],
      ['exin-app1', 'Your money at a glance, a cash book and invoices'],
      ['exin-app2', 'Your own tables, several businesses and reports'],
      ['exin-app3', 'See who still owes you, and add money fast'],
      ['exin-cash', 'One cash book per business, with the balance locked'],
      ['exin-tables', 'Formulas by column name'],
      ['exin-invoices', 'Draft it, send it, mark it paid'],
      ['exin-sharing', 'Access that ends on a date']
    ],
    features: [
      ['Works offline', 'Entries wait on the phone and are sent once you are back online.'],
      ['Bring your sheet', 'Paste from Excel; every row is checked, and one tap undoes it.'],
      ['Invoices and sharing', 'PDF invoices, and access for your accountant that ends on a date.']
    ]
  },
  {
    id: 'solar-cell-insights', c: 'journal', name: 'Solar Cell Insights', who: 'SAMTrek',
    problem: 'A new open-access journal needed one place where authors submit, reviewers review and readers find each paper.',
    built: 'The journal site on Open Journal Systems, with its own design, guides for authors and a live solar cell chart.',
    tech: ['OJS', 'PHP', 'CSS'], status: 'Live', live: 'https://solarcellinsights.com/',
    thumb: 'solar-thumb',
    shots: [
      ['solar-home', 'An open journal for solar cell research'],
      ['solar-home2', 'What the journal judges a paper on'],
      ['solar-aims', 'Aims and scope'],
      ['solar-board', 'The editorial board'],
      ['solar-guidelines', 'Guidelines for authors'],
      ['solar-phone', 'It works on a phone too']
    ],
    features: [
      ['Submission and review', 'Authors submit online; editors run the peer review.'],
      ['Guides for authors', 'Scope, article types, preparation and charges.'],
      ['Open access', 'Every article gets a DOI and a permanent record.']
    ]
  },

  // ---------- my projects ----------
  {
    id: 'crisis-compass', c: 'own', kind: 'webapp', name: 'Crisis Compass',
    problem: 'Weather and disaster alerts are scattered across many sites.',
    built: 'One live world map with both, and a timeline to move through.',
    tech: ['Svelte', 'MapLibre', 'TypeScript'], status: 'Live',
    live: 'https://muhit-1.github.io/Crisis-Compass/', repo: gh + 'Crisis-Compass',
    video: 'crisis-compass', thumb: 'crisis-thumb',
    shots: [
      ['crisis-temperature', 'Temperature: where it is hot and cold right now'],
      ['crisis-alerts', 'Official alerts and earthquakes on one map'],
      ['crisis-clouds', 'Cloud cover over South and East Asia'],
      ['crisis-forecast', 'Click anywhere for an hourly forecast'],
      ['crisis-storm', 'Move through the timeline and watch a storm build'],
      ['crisis-events', 'Floods, wildfires and volcanoes too']
    ],
    features: [
      ['Six weather layers', 'Wind, temperature, rain, clouds, gusts and storm energy.'],
      ['A timeline', 'From the past week through to the forecast.'],
      ['Live hazard feeds', 'Earthquakes, official alerts and natural events.']
    ]
  },
  {
    id: 'book-donate', c: 'own', kind: 'webapp', name: 'Book Donate',
    problem: 'Finished books sit on shelves while people nearby would love to read them.',
    built: 'A free book-sharing site: list a book, a neighbour asks, and you meet to hand it over.',
    tech: ['Next.js', 'NestJS', 'MySQL', 'Socket.io'], status: 'On GitHub', repo: gh + 'Book-donate',
    video: 'book-donate', thumb: 'book-thumb',
    shots: [
      ['book-home', 'The bookshelf: books people nearby are giving away'],
      ['book-search', 'Search by title or author, and see how far each book is'],
      ['book-map', 'Or look for books on a map'],
      ['book-book', 'Each book shows its condition and a rough pickup area'],
      ['book-donate', 'List a book with a photo, its condition and an area'],
      ['book-requests', 'Choose who gets the book'],
      ['book-chat', 'Agree a public meetup in the chat'],
      ['book-profile', 'Reviews and badges build trust'],
      ['book-admin', 'Moderators handle reports'],
      ['book-phone', 'It works on a phone too']
    ],
    features: [
      ['Books near you', 'Search by distance; addresses are never stored.'],
      ['Requests and chat', 'The donor picks one person and they agree a meetup.'],
      ['Kept safe', 'Reviews, reports and moderators with an audit log.']
    ]
  },
  {
    id: 'finance-books', c: 'own', kind: 'webapp', name: 'Finance Books',
    problem: 'Someone running several small businesses needs each set of books kept apart.',
    built: 'A web app and a phone app with a cash book, invoices and reports for every business, from one login.',
    tech: ['React', 'NestJS', 'Prisma', 'Expo'], status: 'On GitHub', repo: gh + 'finance-book-web',
    video: 'finance-books', thumb: 'finance-thumb',
    shots: [
      ['finance-overview', 'Your month at a glance: balance, income and cash flow'],
      ['finance-businesses', 'Every business in one place'],
      ['finance-cash', 'A cash book with live totals'],
      ['finance-tables', 'Tables link up, so numbers flow into the books'],
      ['finance-invoice', 'Build an invoice and see the preview'],
      ['finance-month', 'Each month on its own'],
      ['finance-report', 'Reports by category'],
      ['finance-sharing', 'Invite people with the right access']
    ],
    features: [
      ['A cash book that adds up', 'Every entry keeps a running balance.'],
      ['Invoices in minutes', 'Build one, preview it and track what is paid.'],
      ['Reports and sharing', 'Monthly views, reports and invited users.']
    ]
  },
  {
    id: 'krishihat', c: 'own', kind: 'webapp', name: 'KrishiHat',
    problem: 'Farmers sell through middlemen and rarely get a fair price.',
    built: 'A marketplace where farmers sell straight to buyers, at a fixed price or by auction.',
    tech: ['Next.js', 'Prisma', 'MySQL', 'Tailwind'], status: 'On GitHub', repo: gh + 'KrishiHat',
    video: 'krishihat', thumb: 'krishi-thumb',
    shots: [
      ['krishi-home', 'Fresh produce from verified farmers'],
      ['krishi-market', 'Browse by category, filter and search'],
      ['krishi-product', 'Each product shows the price per kg, stock and seller'],
      ['krishi-auction', 'Live auctions with a countdown and bid history'],
      ['krishi-prices', 'Today\'s market prices, every morning'],
      ['krishi-bangla', 'The whole site in Bangla, in one tap'],
      ['krishi-checkout', 'Pay by cash on delivery, bKash or Nagad'],
      ['krishi-seller', 'Every seller runs their own shop'],
      ['krishi-admin', 'Admins keep an eye on every order'],
      ['krishi-phone', 'Sized for the phones farmers already carry']
    ],
    features: [
      ['Fixed price and auctions', 'Sell produce outright, or auction used tools.'],
      ['Daily market prices', 'From markets in Dhaka and Chittagong.'],
      ['English and Bangla', 'One tap switches the whole site.']
    ]
  },
  {
    id: 'workstationx', c: 'own', kind: 'desktop', name: 'WorkStationX', win: true,
    problem: 'Starting work takes too long: editor, browser, docs and terminal, every time.',
    built: 'A Windows app where one switch opens a whole set of apps, with a task timer and screen tools.',
    tech: ['C#', 'WPF', 'SQLite'], status: 'Released', repo: gh + 'WorkStationX',
    video: 'workstationx', thumb: 'wsx-thumb',
    shots: [
      ['wsx-timer', 'Work on one task against your own estimate'],
      ['wsx-workspaces', 'Each card is a set of apps'],
      ['wsx-open', 'One switch opens the whole set'],
      ['wsx-tools', 'Screen tools, each with its own shortcut'],
      ['wsx-annotate', 'Capture part of the screen and mark it up'],
      ['wsx-colour', 'Pick any colour on screen'],
      ['wsx-history', 'A heatmap of your focus time'],
      ['wsx-themes', 'Eight themes to choose from']
    ],
    features: [
      ['Workspaces', 'One switch opens a set of apps, and closes them.'],
      ['Task timer', 'Track each task against your estimate, with reminders.'],
      ['Screen tools', 'Capture, mark up, pick colours and measure.']
    ]
  },
  {
    id: 'openplay', c: 'own', kind: 'webapp', name: 'OpenPlay',
    problem: 'A media file server is only folders and file names, so finding something to watch is slow.',
    built: 'A catalogue on top of it, with posters, ratings and filters. It hosts no media.',
    tech: ['React', 'Vite', 'Tailwind', 'TMDB'], status: 'Live',
    live: 'https://muhit-1.github.io/OpenPlay/', repo: gh + 'OpenPlay',
    video: 'openplay', thumb: 'openplay-thumb',
    shots: [
      ['openplay-home', 'Your server as a catalogue, with posters and ratings'],
      ['openplay-movies', 'Every library, with filters'],
      ['openplay-title', 'A page for each title'],
      ['openplay-panel', 'Details in a side panel'],
      ['openplay-genre', 'Filter by genre'],
      ['openplay-search', 'Search everything from the keyboard'],
      ['openplay-settings', 'Paste a server address and it finds every library'],
      ['openplay-phone', 'It works on a phone too']
    ],
    features: [
      ['Finds every library', 'From one server address.'],
      ['Filters', 'By library, genre, year or letter.'],
      ['Play in VLC', 'For files a browser cannot play.']
    ]
  },
  {
    id: 'dhaka-bus-navigator', c: 'own', kind: 'webapp', name: 'Dhaka Bus Navigator',
    problem: 'It is hard to know which bus goes where in Dhaka, and what it costs.',
    built: 'Pick two stops to see the buses, the time, the fare and the map.',
    tech: ['React', 'Leaflet', 'Express', 'MySQL'], status: 'In progress', repo: gh + 'dhaka-bus-navigator',
    video: 'dhaka-bus-navigator', thumb: 'bus-thumb',
    shots: [
      ['bus-home', 'Pick your stops, in English or Bangla'],
      ['bus-options', 'Compare the route options'],
      ['bus-results', 'Each route with time, transfers and fare'],
      ['bus-route', 'Every stop of a route on the map'],
      ['bus-stop', 'Which buses stop where'],
      ['bus-feedback', 'Riders can report route changes'],
      ['bus-light', 'A light theme too'],
      ['bus-phone', 'It works on a phone too']
    ],
    features: [
      ['Route planning', 'Direct and one-transfer routes.'],
      ['Fare estimates', 'Based on distance.'],
      ['English and Bangla', 'Stop names work in both.']
    ]
  },
  {
    id: 'qr-studio', c: 'own', kind: 'webapp', name: 'QR Studio',
    problem: 'Free QR code makers add watermarks, upload your data, or make codes that scan badly.',
    built: 'A QR code studio in the browser: style the code, check it will scan, then download it.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'], status: 'Live',
    live: 'https://muhit-1.github.io/qr_generator/', repo: gh + 'qr_generator',
    video: 'qr-studio', thumb: 'qr-thumb',
    shots: [
      ['qr-home', 'Pick a type and the code updates as you type'],
      ['qr-wifi', 'A Wi-Fi code: scan it to join'],
      ['qr-colours', 'Any colours you like'],
      ['qr-contrast', 'It warns you when a code will not scan well'],
      ['qr-dots', 'Six dot styles and corner shapes'],
      ['qr-logo', 'Your logo in the centre'],
      ['qr-frame', 'A frame with your own label'],
      ['qr-download', 'Download as PNG, SVG or JPG'],
      ['qr-phone', 'The whole studio fits on a phone']
    ],
    features: [
      ['15 kinds of code', 'Links, Wi-Fi, contacts, events, payments and more.'],
      ['Contrast check', 'Warns you before a code stops scanning.'],
      ['Logo, frame, download', 'Then save it as PNG, SVG or JPG.']
    ]
  },
  {
    id: 'keyquest', c: 'own', kind: 'game', name: 'KeyQuest',
    problem: 'Typing practice gets boring quickly.',
    built: 'A typing game where a riddle pops up every few words, for bonus points and time.',
    tech: ['React', 'Web Audio'], status: 'Live',
    live: 'https://muhit-1.github.io/keyquest/', repo: gh + 'keyquest',
    video: 'keyquest', thumb: 'keyquest-thumb',
    shots: [
      ['keyquest-menu', 'Pick a mode and how long a run lasts'],
      ['keyquest-typing', 'Type the passage; the next key lights up'],
      ['keyquest-riddle', 'Crack the riddle for points and time'],
      ['keyquest-done', 'Your run, scored'],
      ['keyquest-board', 'Save your best scores'],
      ['keyquest-flow', 'Flow mode ends with a report on your typing'],
      ['keyquest-light', 'A light theme too'],
      ['keyquest-phone', 'It plays on a phone too']
    ],
    features: [
      ['Riddles', 'Answer one for bonus points and extra time.'],
      ['Next-key hints', 'The key you need next lights up.'],
      ['Leaderboard', 'Your best scores stay on your device.']
    ]
  },
  {
    id: 'over-and-out', c: 'own', kind: 'webapp', name: 'Over & Out',
    problem: 'Talking to a small group usually means apps, accounts and phone numbers.',
    built: 'A walkie-talkie in the browser: pick a channel number, hold to talk, let go to listen.',
    tech: ['TypeScript', 'Node.js', 'WebSockets'], status: 'On GitHub', repo: gh + 'over-and-out',
    video: 'over-and-out', thumb: 'oao-thumb',
    shots: [
      ['oao-landing', 'Pick a channel and tune in'],
      ['oao-dial', 'Scroll, drag or swipe the digits'],
      ['oao-standby', 'See how many people are on the channel'],
      ['oao-talk', 'Hold the button to talk'],
      ['oao-busy', 'When someone talks, the BUSY lamp lights up'],
      ['oao-duplex', 'Duplex: everyone can talk at once'],
      ['oao-full', 'A full channel? Try another'],
      ['oao-phone', 'It fits in your pocket']
    ],
    features: [
      ['Channels by number', 'Share a 5-digit channel and others join.'],
      ['Push to talk', 'One voice at a time, with a BUSY lamp.'],
      ['Duplex mode', 'Switch it on and everyone can talk at once.']
    ]
  },
  {
    id: 'nonogram', c: 'own', kind: 'game', name: 'Nonogram', win: true,
    problem: 'Picture logic puzzles are fun, but there are only so many in a book.',
    built: 'A Java desktop game to play, auto-solve and create your own Nonogram puzzles.',
    tech: ['Java', 'Swing', 'Maven'], status: 'On GitHub', repo: gh + 'NonoGrams',
    video: 'nonogram', thumb: 'nono-thumb',
    shots: [
      ['nono-play', 'Use the number clues to fill the grid'],
      ['nono-check', 'It tells you when you are wrong, and when you are right'],
      ['nono-big', 'Bigger puzzles for a challenge'],
      ['nono-colour', 'Pick your own grid colour'],
      ['nono-solver', 'Enter the clues and the solver finds the picture'],
      ['nono-creator', 'Draw a puzzle and save it to share']
    ],
    features: [
      ['Any size', 'Generate puzzles as big as you like.'],
      ['Auto solver', 'Type in the clues and it finds the picture.'],
      ['Puzzle creator', 'Draw a picture, get the clues, share it.']
    ]
  }
];

// import.meta.env is missing when the build config reads this file (for the sitemap and project pages): drafts are left out there too
export var projects = all.filter(function (p) { return (import.meta.env && import.meta.env.DEV) || !p.draft; });
export var clientProjects = projects.filter(function (p) { return p.c !== 'own'; });
export var ownProjects = projects.filter(function (p) { return p.c === 'own'; });
// a client kind ('web', 'app'...) or one of my own kinds ('webapp', 'game'...)
export function ofCat(c) { return projects.filter(function (p) { return p.c === c || p.kind === c || (p.also || []).indexOf(c) > -1; }); }
export function isOwn(p) { return p.c === 'own'; }
