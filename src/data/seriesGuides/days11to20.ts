import type { GuideMap } from './types'

export const days11to20: GuideMap = {
  11: [
    {
      title: 'Choose your language pair and content type',
      body: 'Pick the two languages you know best and one or two kinds of content to start with: websites, restaurant menus, product listings, social media posts or school documents. Specialising makes you faster and helps clients trust you.',
      example: 'English ↔ Urdu for local businesses, or English ↔ Arabic for shops and cafés in the Gulf.',
    },
    {
      title: 'Translate a sample and keep notes on AI mistakes',
      body: 'Take a real-looking text, translate it with an AI tool first, then fix it. Keep a short list of what you corrected — wrong tone, words translated too literally, cultural mistakes. Showing this to clients proves why they need a human, not just a machine.',
      prompt: 'Translate this text from [language] to [language] for [audience]. Keep the tone [formal / friendly]. After the translation, list any phrases that don’t translate directly and explain the choice you made.\n[paste text]',
    },
    {
      title: 'List the service and contact businesses directly',
      body: 'Create a freelancer profile with your language pair in the title. At the same time, contact local exporters, schools, restaurants and shops that have content in only one language — they’re missing customers who speak the other one.',
    },
    {
      title: 'Price per word or per page, with a rush option',
      body: 'Choose a clear price per word or per page and add a higher price for urgent delivery. Always do a final read in the target language before sending, as if you were a native customer reading it for the first time.',
      avoid: 'Taking legal, medical or official documents unless you’re qualified. Mistakes there can seriously harm people.',
    },
  ],

  12: [
    {
      title: 'Pick one business type and build a great demo site',
      body: 'Specialise in one type of business first — salons, clinics, cafés or gyms. Build one excellent demo website for an imaginary business of that type, with real-looking sections: services, prices, opening hours, location map, photos and a WhatsApp button.',
      avoid: 'A demo with “Lorem ipsum” placeholder text. It makes the demo look unfinished.',
    },
    {
      title: 'Use AI for the copy and when you get stuck on code',
      body: 'Ask AI to write the website text in the tone of the business, then edit it so it sounds natural. If you build with code, use AI to explain errors and suggest fixes, but understand what each change does so you can maintain the site later.',
      prompt: 'Write website copy for a [business type] called [name] in [city]. Sections: a short headline and subheading, an about section (80 words), 6 services with one-line descriptions, a “why choose us” section with 3 points, and a call to action to book on WhatsApp. Tone: [warm / premium / modern].',
    },
    {
      title: 'Show the demo to 10 businesses',
      body: 'Find businesses of that type with no website or an outdated one. Send them a link to your demo with a short message, or show it on your phone in person. Explain the benefit for them: customers can find them on Google, see prices and book without calling.',
    },
    {
      title: 'Charge a build fee plus a yearly fee',
      body: 'Charge once for building the site, and a smaller yearly fee for hosting, the domain and small updates. Make every client’s site feel like theirs — their colours, photos and personality — not the same template with a new logo.',
    },
  ],

  13: [
    {
      title: 'Choose a topic narrow enough to own',
      body: 'A newsletter about “AI” competes with thousands. A newsletter about “AI tools for teachers” or “AI for small online shops” can become the one people in that group rely on. Choose a topic you enjoy reading about every week.',
    },
    {
      title: 'Write three issues before you announce it',
      body: 'Set up a free newsletter and write your first three issues before telling anyone. This proves you can keep going, and new subscribers will see a real archive instead of an empty page.',
      example: 'A simple format: one useful tool, one tip, one thing worth reading, and your opinion in two lines each.',
    },
    {
      title: 'Use AI for summaries — add your own opinion',
      body: 'Use AI to summarise articles and research, then add the part only you can give: whether you’d actually use it, who it’s for and what to watch out for. Your opinion is the reason people subscribe instead of reading the news themselves.',
      prompt: 'Summarise this article in 4 bullet points for [audience]. Then list 2 questions a sceptical reader would ask about it.\n[paste article]',
      avoid: 'Sending pasted AI summaries with no opinion. Readers unsubscribe when they can’t hear a real person.',
    },
    {
      title: 'Share each issue and invite forwards',
      body: 'After each issue, post the most useful part on social media with a link to subscribe. End every issue by asking readers to forward it to one friend who would find it useful — word of mouth is how most newsletters grow.',
    },
  ],

  14: [
    {
      title: 'Study 50 thumbnails from big channels',
      body: 'Pick one niche and screenshot 50 thumbnails from its biggest channels. Notice the patterns: how much text, which colours, close-up faces or objects, arrows and contrast. These patterns exist because they get clicks.',
    },
    {
      title: 'Redesign 5 thumbnails for your portfolio',
      body: 'Find 5 small channels with weak thumbnails and redesign them, keeping the same video topic. Show the before and after side by side. This becomes your portfolio, and you can send it directly to those creators as a pitch.',
      avoid: 'Using another creator’s face or brand in your public portfolio without permission. Use the redesign privately in your pitch to them.',
    },
    {
      title: 'Offer monthly packages',
      body: 'Most creators upload weekly, so offer 4 or 8 thumbnails per month. A monthly package means stable income for you and less hassle for them.',
    },
    {
      title: 'Deliver two options per video',
      body: 'Give the creator two different versions — for example one with text and one without, or two different colours. They can test which one gets more clicks, and you learn what works for their audience.',
      prompt: 'Give me 5 thumbnail text ideas (maximum 4 words each) for a YouTube video titled “[title]”. They must make people curious without promising something the video doesn’t deliver.',
    },
  ],

  15: [
    {
      title: 'Automate three things in your own life first',
      body: 'Learn one automation tool by building three automations for yourself: for example, save email attachments to Google Drive, add form answers to a spreadsheet, and send yourself a daily reminder. You’ll learn how triggers and actions work.',
    },
    {
      title: 'Ask businesses which boring task they repeat',
      body: 'Ask small business owners: “What do you copy and paste every day?” Common answers: entering orders into a sheet, sending the same confirmation email, sharing new leads with the team. Each of these can usually be automated.',
    },
    {
      title: 'Build it, test it and record a short video',
      body: 'Build the automation and test it with real examples, including unusual ones — an empty field, a wrong format. Then record a 2-minute screen video explaining what it does and how to switch it off. Clients love seeing it work.',
      prompt: 'I want to automate this task for a small business: [describe task]. Explain step by step how to build it in [Zapier / Make]: the trigger, each action, and what could go wrong with real data.',
      avoid: 'Building something only you understand. If you’re unavailable and it breaks, the client is stuck.',
    },
    {
      title: 'Charge per automation plus maintenance',
      body: 'Charge once for each automation and offer a small monthly fee to monitor and fix it when apps change. Write a one-page document for every automation: what it does, which accounts it uses and how to turn it off.',
    },
  ],

  16: [
    {
      title: 'Build a template you genuinely use',
      body: 'The best Notion templates come from real use. Build one for something you already manage — studies, content planning, budget, client work — and use it for a couple of weeks. Then clean it up so other people can use it too.',
    },
    {
      title: 'Add a how-to page or short video',
      body: 'Add a “Start here” page inside the template explaining how to use it in three steps, with a short screen recording if you can. Buyers who understand a template quickly leave better reviews.',
      prompt: 'I’m building a Notion template for [use]. Suggest the databases I need, the properties for each, 3 useful views, and one formula that would save the user time.',
    },
    {
      title: 'List it with screenshots full of example data',
      body: 'An empty template looks boring. Fill it with realistic example data before taking screenshots, so buyers can picture themselves using it. Show the main dashboard first, then two close-ups.',
    },
    {
      title: 'Offer a free mini version',
      body: 'Give away a smaller version for free that links to the full one. It builds your email list and lets people try your style before paying.',
      avoid: 'A vague niche. “Planner for nursing students” sells better than “all-in-one life planner.”',
    },
  ],

  17: [
    {
      title: 'Pick one subject and level you know well',
      body: 'Choose a subject you’re genuinely strong in and a specific level: O-Level Chemistry, first-year Calculus, IELTS Writing. Students and parents look for someone who knows their exact syllabus.',
    },
    {
      title: 'Make a free sample pack',
      body: 'Create one chapter summary and 20 practice questions with answers. Use AI to draft them quickly, then check every question and answer yourself — one wrong answer can destroy a student’s trust.',
      prompt: 'Create 20 practice questions on [topic] for [level]. Mix: 8 easy, 8 medium, 4 hard. Include the full worked answer for each, and mark which concept each question tests.',
      avoid: 'Sharing AI-generated answers without checking them. AI sometimes makes calculation and fact errors.',
    },
    {
      title: 'Share it in student groups',
      body: 'Share the free pack in Facebook groups, WhatsApp groups and student communities for that subject. At the end of the pack, mention your paid packs or one-to-one sessions.',
    },
    {
      title: 'Teach to help students learn, not cheat',
      body: 'In sessions, use AI to generate practice and explanations — not to do homework for students. Parents and schools will recommend a tutor who builds real understanding.',
    },
  ],

  18: [
    {
      title: 'Read the stock site’s AI rules first',
      body: 'Stock sites have different rules about AI-generated images, and some don’t accept them at all. Before creating anything, read the contributor guidelines of the site you choose: what’s allowed, how to label it and which content is forbidden.',
      avoid: 'Uploading anything with real people’s faces, logos, brands or famous characters. It will be rejected and can get your account closed.',
    },
    {
      title: 'Research what designers search for',
      body: 'Stock images sell when designers need them for real projects. Think about seasonal themes, business concepts, backgrounds, textures and everyday scenes — not just beautiful art. Look at what already sells and find themes with few good images.',
      prompt: 'I make stock images. Give me 30 specific image ideas that designers would search for in [month/season], focused on business, education and lifestyle. For each: the search term a designer would type and a short description of the image.',
    },
    {
      title: 'Create consistent sets of 10–20 images',
      body: 'Make images in sets around one theme, with the same style and colours. Upscale each image to a high resolution and zoom in to check for mistakes — strange hands, warped text, blurry details.',
    },
    {
      title: 'Write accurate titles and keywords',
      body: 'Write a clear, descriptive title and relevant keywords for every image, the way a buyer would search. Label AI-generated content exactly as the site asks.',
      avoid: 'Expecting quick money. Earnings per image are small; this works only with volume and patience.',
    },
  ],

  19: [
    {
      title: 'Offer three clear deliverables',
      body: 'Offer a full transcript, a one-page summary and a list of action items with names and deadlines. Clients usually care most about the summary and action items — they don’t want to read an hour-long transcript.',
    },
    {
      title: 'Practise on public podcast episodes',
      body: 'Choose a few public podcast episodes or recorded talks and create all three deliverables for each. Use these as your samples so you don’t need to share any real client’s private recordings.',
      prompt: 'Here is a meeting transcript. Write: 1) a summary in 5 bullet points, 2) decisions made, 3) action items in a table with owner and deadline, 4) open questions. Use only what is in the transcript; write [unclear] if something isn’t stated.\n[paste transcript]',
    },
    {
      title: 'Reach out to coaches, researchers and agencies',
      body: 'These people record many calls and interviews and rarely have time to write notes. Send them a sample summary and offer a monthly package.',
    },
    {
      title: 'Agree how recordings are stored and deleted',
      body: 'Recordings can be private. Tell clients where files are stored, who can see them and when you delete them — then do exactly that.',
      avoid: 'Pasting sensitive client recordings into tools that may store or train on them. Check each tool’s privacy settings first.',
    },
  ],

  20: [
    {
      title: 'Choose a niche with products people buy',
      body: 'Pick a topic you could write 50 articles about, where readers buy things: tools, gadgets, software, courses or equipment. Check that the products have affiliate programs.',
    },
    {
      title: 'Write helpful “best” and “how to” articles',
      body: 'Write the articles people search before buying: “best [product] for [person]”, “[product] vs [product]”, “how to choose a [product]”. Use the products yourself when you can, and add real photos and honest pros and cons.',
      prompt: 'Create an outline for an honest buying guide: “Best [product] for [type of person]”. Include: who it’s for, what to look for (5 criteria), how to compare options, common mistakes buyers make, and a section for my personal experience.',
      avoid: 'Mass-produced AI articles. They rarely rank today — real experience is your advantage.',
    },
    {
      title: 'Join affiliate programs for what you recommend',
      body: 'Sign up for the affiliate programs of the products you actually recommend. Add a clear disclosure on each article that you may earn a commission.',
    },
    {
      title: 'Publish consistently for six months',
      body: 'Blogs grow slowly. Publish regularly, connect articles to each other with links, and track which articles start getting traffic in Google Search Console. Update and improve those first.',
    },
  ],
}
