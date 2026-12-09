/* ============================================================
   CONTENT: trade landing pages and blog posts.
   Each trade gets its own URL (/plumbers, /barbers ...) so it can
   rank on Google and be sent as a follow-up link after a cold call.
   ============================================================ */

export const TRADE_PAGES = [
  {
    slug: "plumbers", name: "Plumbers", single: "plumber", demoKind: "trades", photo: "/scenario-plumber.jpg",
    photoAlt: "A plumber working under a kitchen sink",
    headline: "The AI receptionist for plumbers.",
    sub: "You're under a sink with both hands full. CalmCall answers in your voice, spots the burst pipe, books it in and texts the customer, so the job doesn't go to whoever picks up first.",
    pains: [
      ["Emergencies go first", "A burst pipe at 7am gets flagged red and sent to the top. A tap quote waits until you're free."],
      ["No more callback tennis", "The job, the address and the problem land in your diary with a full transcript."],
      ["Customers stop ringing to ask", "They get a text with a tracking link and watch you arrive, like a takeaway order."],
    ],
    call: ["Hi, it's Dave's Plumbing. Dave's on a job, I'm his assistant. What can I help with?", "Boiler's packed in. No heating and two kids at home.", "Sorry to hear that. I've got Dave free at 14:30 today. Shall I book you in and text you the details?"],
  },
  {
    slug: "electricians", name: "Electricians", single: "electrician", demoKind: "trades", photo: null,
    headline: "The AI receptionist for electricians.",
    sub: "Up a ladder or with the power off, you can't take every call. CalmCall answers, works out what's urgent, books the call-out and texts the customer back.",
    pains: [
      ["Call-outs captured", "No power, tripping fuse box, burning smell: urgent calls are flagged red the moment they land."],
      ["Quotes kept warm", "Rewires, EV chargers and consumer units go into the diary as quote visits, not forgotten voicemails."],
      ["One app for the lot", "Calls, diary, customer texts and what it all earned you, on your phone."],
    ],
    call: ["Hi, you're through to Spark Electrical. The team's on a job, I'm the assistant. How can I help?", "Half the house has lost power and the fuse box keeps tripping.", "That sounds urgent, so I've flagged it for the team now. Can I take your address and the best number to reach you?"],
  },
  {
    slug: "mechanics", name: "Mechanics", single: "mechanic", demoKind: "trades", photo: "/garage-mechanic.jpg",
    photoAlt: "A mechanic working under a car on a lift",
    headline: "The AI receptionist for garages and mechanics.",
    sub: "You're under a car, exhaust halfway off. CalmCall picks up, takes the reg and the problem, books it onto the ramp and texts the customer, while you keep working.",
    pains: [
      ["Bookings straight onto the ramp", "MOTs, services and brake jobs land in the diary with the car and the fault noted."],
      ["Know who to ring first", "A car that won't start goes red. A price check on tyres waits until lunch."],
      ["Fewer 'is it ready?' calls", "Customers get a text when the car's booked in and when it's done."],
    ],
    call: ["Hi, it's Mill Lane Garage. The lads are all on the ramps, I'm the assistant. What can I do for you?", "My brakes are grinding on my BMW 1 Series. Can someone look at it this week?", "Of course. I've got Thursday at 9am free. Shall I book that in and text you a confirmation?"],
  },
  {
    slug: "locksmiths", name: "Locksmiths", single: "locksmith", demoKind: "trades", photo: null,
    headline: "The AI receptionist for locksmiths.",
    sub: "Someone locked out won't wait for a callback. They ring the next locksmith within a minute. CalmCall answers every time, takes the address and tells them you're on the way.",
    pains: [
      ["Lockouts never hit voicemail", "Every call is answered while you're mid-job, day or night."],
      ["Address and access captured", "You get the postcode, the lock and the situation before you've even rung back."],
      ["Track you to the door", "The customer gets a live link, so they stop calling to ask where you are."],
    ],
    call: ["Hi, you're through to Key Locksmiths. I'm the assistant. What's happened?", "I'm locked out of my flat and my keys are inside.", "Don't worry, I've flagged that as urgent. What's the address? I'll text you as soon as someone's on the way."],
  },
  {
    slug: "roofers", name: "Roofers", single: "roofer", demoKind: "enquiries", photo: null,
    headline: "The AI receptionist for roofers.",
    sub: "Storm damage enquiries go to whoever answers first, not whoever does the best work. CalmCall makes sure that's you, even when you're on a roof.",
    pains: [
      ["Leaks flagged red", "Water coming through the ceiling jumps the queue. Gutter cleans don't."],
      ["Survey visits booked in", "Enquiries become site visits in your diary, with photos texted before you go."],
      ["Quotes that chase themselves", "Follow-ups go out on time, so good jobs don't go cold."],
    ],
    call: ["Hi, it's Coastline Roofing. The team's up on a roof, I'm the assistant. How can I help?", "We've got water coming through the bedroom ceiling after last night's storm.", "That needs looking at quickly. I've flagged it as urgent. Could you text a photo to this number while I take your address?"],
  },
  {
    slug: "builders", name: "Builders", single: "builder", demoKind: "enquiries", photo: null,
    headline: "The AI receptionist for builders.",
    sub: "Every extension or loft enquiry starts with a phone call you're too busy to take. CalmCall takes the brief, books the site visit and keeps the quote moving.",
    pains: [
      ["Proper briefs, not voicemails", "Size, budget, timing and address, all written up with a full transcript."],
      ["Site visits in the diary", "Measure-ups book themselves into the gaps you've got free."],
      ["A pipeline you can see", "Every enquiry from first call to won job, so nothing slips."],
    ],
    call: ["Hi, it's Harbour Builders. The team's on site, I'm the assistant. What are you looking to have done?", "We're after a quote for a single-storey rear extension, about four by five metres.", "Lovely. I can book a site visit for Tuesday at 10am. Does that work for you?"],
  },
  {
    slug: "barbers", name: "Barbers", single: "barber", demoKind: "appointments", photo: null,
    headline: "The AI receptionist for barbers.",
    sub: "Mid-fade, you can't answer the phone. CalmCall books the slot with the right barber, sends the reminder and cuts no-shows, while you finish the cut.",
    pains: [
      ["Every chair stays full", "Booking calls go straight into each barber's diary."],
      ["Fewer no-shows", "Reminder texts go out automatically before every appointment."],
      ["A loyalty card that works", "A digital stamp card replaces the paper one that ends up in the wash."],
    ],
    call: ["Hiya, you're through to Fade Room. The lads are all mid-cut, I'm the assistant. What can I book you in for?", "Skin fade and beard trim, any time after five today?", "Marco's free at 17:15. Shall I pop you in and text you a reminder?"],
  },
  {
    slug: "hair-salons", name: "Hair Salons", single: "salon", demoKind: "appointments", photo: null,
    headline: "The AI receptionist for hair salons.",
    sub: "Your team's hands are full of foils and colour. CalmCall answers, finds the right stylist and slot, and books it in, so the phone stops interrupting appointments.",
    pains: [
      ["Bookings with the right stylist", "Clients ask for Leah, they get Leah, in Leah's diary."],
      ["Patch tests and reminders", "Reminders and patch-test bookings go out without anyone lifting a phone."],
      ["Late-runner calls handled", "Running late? CalmCall takes the message and flags it to the team."],
    ],
    call: ["Hi, you're through to the salon. Everyone's with a client, I'm the assistant. How can I help?", "Can I get a cut and blow dry Saturday morning? Preferably with Leah.", "Leah's free at 10:30 on Saturday. Shall I book that and send you a reminder?"],
  },
  {
    slug: "beauticians", name: "Beauticians", single: "beautician", demoKind: "appointments", photo: null,
    headline: "The AI receptionist for beauticians and nail techs.",
    sub: "You can't answer mid-treatment. CalmCall books lashes, nails and facials into your diary, answers price questions and sends reminders that cut no-shows.",
    pains: [
      ["Treatments booked, not missed", "Booking calls go straight into your diary at the right length."],
      ["Price questions answered", "The usual 'how much is a lash lift?' calls are handled without you."],
      ["Regulars rewarded", "A digital loyalty card and thank-you rewards keep clients coming back."],
    ],
    call: ["Hi, you're through to the studio. I'm the assistant while everyone's with clients. How can I help?", "Do you do lash lifts, and how much are they?", "We do. I can book you a patch test this week and the lift after. Would Tuesday at 9:30 suit?"],
  },
  {
    slug: "tattoo-studios", name: "Tattoo Studios", single: "tattoo studio", demoKind: "appointments", photo: null,
    headline: "The AI receptionist for tattoo studios.",
    sub: "Nobody's putting the machine down to answer the phone. CalmCall books consultations, takes the idea and placement, and keeps your diary full.",
    pains: [
      ["Consultations booked", "New clients get a consult in the diary with the idea, size and placement noted."],
      ["Reference photos before the visit", "Clients text their ideas in, so you're ready before they walk in."],
      ["Fewer no-shows", "Reminder texts go out before every session."],
    ],
    call: ["Hi, you're through to the studio. Everyone's mid-session, I'm the assistant. What are you after?", "I'm thinking about a half sleeve. Can I come in for a consultation?", "Definitely. There's a consultation slot on Wednesday at 11. Shall I book it and text you so you can send reference pics?"],
  },
];

export const BLOG_POSTS = [
  {
    slug: "why-voicemail-is-costing-you-customers",
    title: "Why voicemail is costing you customers",
    excerpt: "Most callers who hit voicemail don't leave a message. They ring the next business on Google. Here's why, and what to do instead.",
    date: "9 Dec 2026", tag: "Insights", read: "4 min read",
    body: [
      ["p", "Think about the last time you rang a business and got voicemail. Did you leave a message? Most people don't. They hang up, go back to Google and ring the next number down the list."],
      ["p", "For a tradesperson, a barber or a salon owner, that's the problem in one sentence. You weren't ignoring the call. You were under a car, halfway through a fade or up a ladder. But the customer doesn't know that, and they don't wait to find out."],
      ["h", "Why people won't leave a message"],
      ["p", "A voicemail asks the caller to do the work: explain the problem to a machine, then wait and hope you ring back. When there are five other businesses a tap away, that's a bad deal for them. The urgent calls, the burst pipe, the lockout or the car that won't start, are exactly the ones least likely to wait."],
      ["p", "Even when they do leave a message, you're playing catch-up. You ring back an hour later, they've already booked someone, and you've lost the job and ten minutes of your day."],
      ["h", "What a missed call really costs"],
      ["p", "Work it out for your own business: how many calls a day you get, roughly how many you miss, how many of those would have turned into work, and what an average job is worth. For most busy trades, a handful of missed calls a week adds up to hundreds or thousands of pounds a month. Our calculator on the homepage does the sums for you."],
      ["h", "What to do instead"],
      ["p", "You've got three real options. Answer every call yourself, which isn't possible when you're working. Pay for a call-answering service, which usually charges by the minute and only takes a message. Or have something answer for you that can actually do the job: take the details, work out what's urgent, book it into your diary and text the customer back."],
      ["p", "That last one is what CalmCall does. It answers in your own voice, books the work in and tells you exactly what came in, so the customer gets an answer straight away and you can stay on the job."],
      ["p", "Want to hear it? Ring our AI receptionist on 0114 697 4507 and try to book yourself in."],
    ],
  },
  {
    slug: "speed-to-callback",
    title: "Speed to callback: why the first five minutes matter most",
    excerpt: "The business that responds first usually wins the job. Here's how to get back to every enquiry fast, even when you're flat out.",
    date: "2 Dec 2026", tag: "Sales", read: "4 min read",
    body: [
      ["p", "There's a simple rule in sales that applies just as much to plumbers and barbers as it does to big companies: whoever gets back to the customer first usually wins. Research on lead response has backed this up for years. The chance of reaching and converting someone drops off sharply after the first few minutes."],
      ["p", "That makes sense when you think about how customers behave. When someone needs a job doing, they're ready to book now. An hour later they've either booked someone else or stopped thinking about it."],
      ["h", "Why fast callbacks are so hard for small businesses"],
      ["p", "If you're a one-person business, you can't drop a job to ring someone back. If you've got a small team, the calls go to whoever's phone rings, and nobody knows who's already dealt with what. Either way, callbacks happen when there's a gap, not when the customer needs them."],
      ["h", "How to get faster without working harder"],
      ["p", "Answer first, call back second. If something answers instantly, the customer feels looked after straight away, and the urgency is gone. You can ring back properly when you're free."],
      ["p", "Sort by urgency. Not every call needs a callback in five minutes. An emergency does; a question about Saturday opening hours doesn't. A simple red, amber and green system means you always ring the right person first."],
      ["p", "Get the details before you ring. Calling back blind means another five minutes asking questions. A transcript and a summary mean you can ring back with an answer, or a time slot, straight away."],
      ["p", "Text as well as call. A quick confirmation text tells the customer they're sorted, which stops them ringing round."],
      ["p", "CalmCall does all four in one app: it answers instantly, triages every call, gives you the summary and texts the customer. Book a 15-minute demo and we'll show you how it would work for your business."],
    ],
  },
  {
    slug: "multi-van-call-visibility",
    title: "Running a multi-van team? Here's what you're losing without call visibility",
    excerpt: "When calls are spread across five phones, missed jobs are invisible. Here's how owners and directors get the full picture back.",
    date: "25 Nov 2026", tag: "Business", read: "3 min read",
    body: [
      ["p", "When it's just you, you know when you've missed a call. Once you've got three, five or ten people out on the road, you don't. Calls go to personal mobiles, some get returned, some don't, and the jobs you lose never show up anywhere."],
      ["h", "The three blind spots"],
      ["p", "Missed calls you never hear about. If an engineer misses a call and doesn't ring back, that customer is gone and nobody in the office knows it happened."],
      ["p", "Callbacks that fall through the cracks. Two people think the other one rang back. Nobody did."],
      ["p", "Where everyone actually is. When an urgent job comes in, you need to know who's nearest and who's free, without ringing round the whole team."],
      ["h", "What good looks like"],
      ["p", "Every call answered, whoever it was meant for. Every callback tracked to a named person until it's done. A live map of every van and every job. And a simple view, for the owner or director, of how many calls came in, how many turned into work and what it was worth."],
      ["p", "That's what CalmCall Business is built for: the app on every team member's phone, a director's dashboard and a live team map, all in one place. Talk to us about setting it up for your team."],
    ],
  },
];
