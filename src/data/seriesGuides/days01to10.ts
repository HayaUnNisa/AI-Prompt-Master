import type { GuideMap } from './types'

export const days01to10: GuideMap = {
  1: [
    {
      title: 'Pick one profession and one weekly task',
      body: 'Don’t sell prompts “for everyone.” Choose a group of people you understand — through your job, your family or your studies — and one task they repeat every single week. The narrower it is, the easier it is to sell, because the buyer instantly sees it was made for them.',
      example: 'Not “marketing prompts” but “prompts for real estate agents writing property listings and follow-up messages.”',
      avoid: 'Picking a niche only because it sounds profitable. If you don’t understand the work, you can’t test whether the prompts are any good.',
    },
    {
      title: 'Write 15–25 prompts and test every one',
      body: 'Write each prompt with a clear role, the task, the details the user must fill in (in [brackets]), and the format of the answer. Then run every prompt at least twice in ChatGPT or Claude. Rewrite any prompt that gives a vague or generic answer. Keep screenshots of the best outputs — you’ll use them in your listing.',
      prompt: 'You are an experienced [profession]. I am building a pack of AI prompts for [profession] who need help with [weekly task]. List the 20 most common situations they face with this task, from most to least frequent, with one sentence on what a great result looks like for each.',
      avoid: 'Copying prompts from free lists online. Buyers have seen them, and you’re selling the testing, not the text.',
    },
    {
      title: 'Package it as a clean PDF or Notion page',
      body: 'Start with a one-page “How to use this pack”: which AI tool to use, how to fill in the brackets, and one fully worked example. Then group the prompts by situation, one prompt per box, with space to copy easily. Canva or Google Docs is enough — clean beats fancy.',
      example: 'Sections like “New listing”, “Price drop”, “Open house invite”, “Follow-up after viewing”.',
    },
    {
      title: 'List it on Gumroad or Payhip with a before/after',
      body: 'Create the product, upload the file, and write a short description: who it’s for, what’s inside, and how many prompts. The most important part is one before/after: a normal message vs. the result from your prompt. Start with a low price; you can raise it once you have reviews.',
      avoid: 'A description that only lists features. Show the result someone gets.',
    },
    {
      title: 'Post the before/after every few days',
      body: 'Take one prompt from the pack and turn it into a post or Reel: the problem, the prompt result, and “the full pack is on my Gumroad.” Different prompt each time. Post where your chosen profession actually spends time — LinkedIn for agents and businesses, Instagram or Facebook groups for small shops.',
    },
  ],

  2: [
    {
      title: 'Choose two niches you can write about',
      body: 'Clients pay more for writers who understand their industry. Pick two areas where you already know the basics — for example tech, education, food, travel, personal finance or health and fitness (general wellness, not medical advice). Two niches give you variety without spreading too thin.',
      avoid: 'Saying you write “about anything.” It sounds like you’re not an expert in anything.',
    },
    {
      title: 'Write three sample posts and publish them',
      body: 'Clients want to see your writing before they pay. Write three posts of 800–1,200 words in your niches and publish them on Medium, LinkedIn articles or a free blog. Use AI to help with outlines and research questions, but write and edit them yourself so they sound like you.',
      prompt: 'Give me 10 blog post ideas about [niche] that a small business would actually want on its website. For each: a title, who it’s for, and the question it answers.',
    },
    {
      title: 'Set up a Fiverr or Upwork profile with one clear offer',
      body: 'Make one simple, fixed-price gig: for example “1,000-word SEO blog post about [niche], delivered in 3 days.” Use a clean profile photo or logo, a clear title, and link your three samples. Add two or three add-ons, like extra words or faster delivery.',
      avoid: 'Ten different gigs on day one. Start with one and make it excellent.',
    },
    {
      title: 'Use AI for the outline — write the final yourself',
      body: 'For each order: ask AI for an outline and a list of questions the reader will have. Then write the post in your own words, add real examples, and check every fact against a trustworthy source. Finish with a grammar check and read it out loud once.',
      prompt: 'Create an outline for a 1,000-word blog post titled “[title]” for [audience]. Include an intro hook, 4–5 sections with subheadings, the key point of each section, and 3 questions readers will likely have. Mark anything that needs a fact or statistic with [CHECK].',
      avoid: 'Delivering AI text you haven’t edited. Clients notice, and one bad review hurts a new profile badly.',
    },
    {
      title: 'Ask every happy client for a review and a repeat order',
      body: 'When you deliver, include a short note: what you wrote, any facts they should double-check about their business, and an offer for the next post. When they’re happy, politely ask for a review. Reviews are what make new clients trust you on these platforms.',
    },
  ],

  3: [
    {
      title: 'Pick a topic you could make 100 videos about',
      body: 'Faceless channels grow when viewers know exactly what they’ll get. Choose a narrow, repeatable topic: study tips, money basics, tech how-tos, history facts, productivity. Test it by writing down 30 video ideas in 20 minutes. If you can’t, the topic is too narrow or not interesting enough to you.',
      prompt: 'I’m starting a faceless short-video account about [topic] for [audience]. Give me 30 video ideas, each as a one-line hook that makes someone stop scrolling. Mix formats: myths, mistakes, quick how-tos, and surprising facts.',
    },
    {
      title: 'Write 10 scripts of 30–45 seconds',
      body: 'Each script = one idea. The first line is the hook (say the most interesting part first), then 3–4 short sentences that deliver, then a simple ending like “follow for part 2.” About 80–110 words is 30–45 seconds when spoken. Write them in a batch so you build a habit.',
      example: 'Hook: “Your phone has a study feature you’ve never used.” Then explain it in three steps.',
      avoid: 'A slow introduction like “Hi guys, today we’re going to talk about…” People scroll away in the first two seconds.',
    },
    {
      title: 'Add the AI voice, stock clips and big captions',
      body: 'Generate the voiceover and keep the same voice for every video so people recognise you. In CapCut, add stock clips that match each sentence, then add large, high-contrast captions — many people watch on mute. Keep cuts every 2–3 seconds so the video feels alive.',
      avoid: 'Using a voice tool whose plan doesn’t allow commercial use. Check the licence before you earn from it.',
    },
    {
      title: 'Post daily for 30 days, then double down',
      body: 'Post the same video to Reels, Shorts and TikTok. After 30 days, look at which 3 videos had the most watch time and shares — not just views — and make more videos like them. This is how you find what your audience actually wants.',
    },
    {
      title: 'Add one way to earn',
      body: 'Views alone pay very little at the start. Add one income source: an affiliate link to a tool you mention, a free PDF that leads to a paid one, or a link to your own product. Once you have a steady audience, brands in your topic may also pay for mentions.',
      avoid: 'Adding five links at once. One clear next step converts better.',
    },
  ],

  4: [
    {
      title: 'Read the 1–3 star reviews of a best seller',
      body: 'Search Etsy for one printable type (budget planner, meal planner, kids’ worksheet). Open a few best sellers and read only their 1–3 star reviews. Write down every complaint: too much ink, boxes too small, confusing layout, wrong size. That list is your product brief — you’re going to fix it.',
      example: '“The writing spaces are tiny.” “Uses way too much printer ink.” “Doesn’t fit US Letter paper.”',
    },
    {
      title: 'Use AI to plan a better version',
      body: 'Give AI the real complaints and ask it to design a version that fixes each one. Ask for the title, the sections in order and the exact labels. You’ll still design it yourself, but this gives you a clear, tested plan.',
      prompt: 'I’m making a printable [type of planner] to sell on Etsy. Here are real complaints from 1–3 star reviews of a best-selling one:\n1. [complaint]\n2. [complaint]\n3. [complaint]\nDesign a better one-page version that fixes these complaints. Give me: a title, the sections in order, the exact labels for each section, and 2 short tips to print at the bottom. Keep it simple and low-ink.',
    },
    {
      title: 'Design it in Canva in A4 and US Letter',
      body: 'Use plenty of white space, thin lines and one accent colour so it prints well on any printer. Make two files: A4 (used in most of the world) and US Letter (used in the US and Canada). Export as high-quality PDF and print one copy yourself to check that everything fits.',
      avoid: 'Dark backgrounds and big blocks of colour. They eat ink and are a common reason for bad reviews.',
    },
    {
      title: 'Make clear listing photos',
      body: 'You need at least three images: a mockup of the printed page (on a desk or clipboard), a close-up of one section, and a “what you get” image listing the files and sizes. Write a description that names the problems it solves — the same complaints you found in step 1.',
    },
    {
      title: 'Release a small matching set',
      body: 'Launch 3–5 printables in the same style: for example a monthly budget, a savings tracker, a bill tracker and a debt payoff sheet. Matching products sell each other, and you can later bundle them at a higher price.',
      avoid: 'Ignoring the marketplace’s rules about AI-made content. Read them and disclose where Etsy asks you to.',
    },
  ],

  5: [
    {
      title: 'Pick a specific audience and theme',
      body: 'Choose who the book is for and one clear theme. “Coloring book” is too broad; “ocean animals coloring book for ages 4–8” is a book a parent can picture buying. Check Amazon to see that people buy books like it, but look for a gap — a style or age group the current books don’t serve well.',
    },
    {
      title: 'Create 25–40 clean, consistent pages',
      body: 'For kids’ coloring books: thick, closed outlines, simple shapes and plenty of space to colour. Keep the same style on every page. If you use an AI image tool, clean every image: remove stray lines, fix extra fingers or strange shapes, and make sure lines are pure black on white. Check each page at print size.',
      prompt: 'Simple black and white coloring page for kids aged 4–8: a [animal] [doing something], thick clean outlines, no shading, no grey, large open areas to color, white background, no text.',
      avoid: 'Uploading AI images without checking them. Messy lines and odd details are the top complaint in reviews.',
    },
    {
      title: 'Design a cover that reads as a thumbnail',
      body: 'Most buyers see your cover at a tiny size. Use one big, colourful illustration, a large title and the age range. Zoom out until the cover is the size of a stamp — if you can still read the title and understand the book, it works.',
    },
    {
      title: 'Publish on KDP and order a proof copy',
      body: 'Create a paperback on Amazon KDP, upload the interior PDF and the cover, and answer the question about AI-generated content honestly. Before you announce it, order one printed proof copy and check the margins, line thickness and cover colours in real life.',
      avoid: 'Skipping the proof. What looks fine on screen can print too light or get cut off at the edges.',
    },
    {
      title: 'Build a series in the same style',
      body: 'Readers who like one book look for the next. Keep the same cover layout, style and author name, and change only the theme: Ocean Friends, Farm Friends, Jungle Friends. A series also makes your Amazon author page look established.',
    },
  ],

  6: [
    {
      title: 'List 20 local businesses with weak accounts',
      body: 'Look on Instagram, Facebook and Google Maps for cafés, salons, clinics, shops and gyms near you. Make a simple list with their name, account link and the main problem: no posts for months, blurry photos, no prices, no captions. These are businesses that clearly need help.',
    },
    {
      title: 'Make a free sample for one of them',
      body: 'Pick the business you like most and create 3 post designs with captions, using their real products and colours. This takes an hour and shows them exactly what they’d get — far more convincing than “I do social media.”',
      prompt: 'Write 3 Instagram captions for [business type] called [name] in [city]. Their best products are [list]. Tone: [friendly / premium / fun]. Each caption: a short hook, 2–3 lines, a clear call to action (visit, order, book), and 5 relevant hashtags.',
    },
    {
      title: 'Send it with one simple monthly offer',
      body: 'Message them on WhatsApp or Instagram, or visit in person — in-person works surprisingly well for local shops. Keep it short: what you noticed, the sample you made, and one clear offer like “12 posts a month, designed and written for you.”',
      avoid: 'A long message about yourself. Lead with their business and the sample.',
    },
    {
      title: 'Plan a month of content in one sitting',
      body: 'Once a client says yes, ask for photos and their key information. Then use AI to plan the month: product posts, behind-the-scenes, offers, tips and customer questions. Design everything in Canva in one session and schedule it with Meta Business Suite, so you’re not working on it every day.',
      prompt: 'Create a 12-post Instagram plan for [business] for [month]. Mix: 4 product posts, 3 behind-the-scenes, 2 tips for customers, 2 offers, 1 question to boost comments. For each post: the idea, the photo needed, and a short caption.',
    },
    {
      title: 'Send a short monthly report',
      body: 'At the end of the month, send one page: what you posted, the top 3 posts, and what you’ll do next month. Clients who can see results keep paying, and happy clients are your best way to get referrals to other shop owners.',
    },
  ],

  7: [
    {
      title: 'Learn one chatbot builder with a practice bot',
      body: 'Choose one no-code chatbot tool and build a bot for an imaginary business first — for example a bakery. Add its hours, prices, location and FAQs. This lets you learn the tool and make mistakes before a real client is watching.',
    },
    {
      title: 'Collect a real business’s 20 most common questions',
      body: 'Ask the owner or staff which questions they answer every day, and the exact answers they give. Also ask what the bot should never answer — like medical, legal or pricing exceptions — and who customers should contact instead.',
      prompt: 'I’m setting up a customer chatbot for a [business type]. List the 25 questions customers most often ask a business like this, grouped by topic (hours, prices, booking, location, policies). I’ll fill in the real answers with the owner.',
    },
    {
      title: 'Build, test with tricky questions, add a human option',
      body: 'Add the answers and test the bot with confusing, rude and off-topic questions. Make sure it always offers a way to reach a real person — a phone number, WhatsApp or a booking link — whenever it isn’t sure.',
      avoid: 'A bot that traps customers in a loop. It makes the business look bad and the client will cancel.',
    },
    {
      title: 'Charge a setup fee plus a small monthly fee',
      body: 'The setup fee pays for building it. The monthly fee covers updates when prices, hours or offers change. Send the client a short monthly note with the most common questions the bot received — it shows the value and gives them useful information about their customers.',
    },
  ],

  8: [
    {
      title: 'Find sellers with weak product photos',
      body: 'Browse Instagram shops, Facebook Marketplace, Daraz or Etsy for small sellers whose products look good but whose photos don’t: messy backgrounds, bad lighting, products photographed on beds or floors. Save 10–20 of them.',
    },
    {
      title: 'Redo 2–3 photos as a free sample',
      body: 'Take a few of their photos, remove the background and place the product on a clean, realistic scene that fits the brand — a marble table for jewellery, a kitchen counter for food, a soft studio background for clothing. Put the before and after side by side.',
      avoid: 'Changing the product itself — colour, size or details. The product must look exactly as it does in real life.',
    },
    {
      title: 'Offer a simple package',
      body: 'Send them the before/after with an offer like “10 edited photos for one product” or “a full set for your new collection.” Most sellers understand immediately — the result speaks for itself.',
    },
    {
      title: 'Deliver consistent, accurate photos',
      body: 'Use the same background style and lighting for all photos in one set so their shop looks professional. Deliver square and vertical versions for Instagram and marketplaces. Always compare your final image with the original to make sure the product hasn’t changed.',
    },
  ],

  9: [
    {
      title: 'Make a short intake form',
      body: 'Create a Google Form asking for: past jobs and dates, what they achieved in each role (numbers if possible), skills, education, and 2–3 job ads they’re applying to. Good answers here are what make the résumé strong.',
    },
    {
      title: 'Draft bullet points with AI, then add real numbers',
      body: 'Use AI to turn their answers into strong bullet points that start with an action verb and show a result. Then go back to the client and ask for the real numbers: how many customers, what percentage, how much time saved.',
      prompt: 'Rewrite these job duties as 4 strong résumé bullet points. Start each with an action verb, show the result, and leave [X] where a number should go so I can ask the client for the real figure:\n[paste duties]',
      avoid: 'Making up achievements or numbers. Your job is clarity, not fiction.',
    },
    {
      title: 'Match keywords to the job ads',
      body: 'Many companies filter résumés by keywords. Compare the résumé with the 2–3 job ads and make sure the important skills and job titles appear naturally. Use a clean, simple layout without tables or graphics that applicant systems can’t read.',
    },
    {
      title: 'Deliver a complete package',
      body: 'Send the résumé (PDF and editable), a LinkedIn headline and a LinkedIn “About” section. Offer a cover letter as an add-on. Ask happy clients to recommend you to friends — job seekers usually know other job seekers.',
    },
  ],

  10: [
    {
      title: 'Find creators with long videos but few shorts',
      body: 'Look for podcasters, coaches and YouTubers who post long videos regularly but rarely post short clips. They already have hours of content that could reach new people — they just don’t have time to cut it.',
    },
    {
      title: 'Cut 3 sample clips from one episode',
      body: 'Watch one of their episodes and pick three moments that make sense on their own: a strong opinion, a surprising story or a useful tip. Cut each to 30–60 seconds, add captions and a hook on screen, and send them over for free.',
      avoid: 'Clips that start mid-thought. Each clip needs a clear beginning and a satisfying end.',
    },
    {
      title: 'Offer a monthly package',
      body: 'Offer a set number of clips per month (for example 15), delivered with captions and a suggested title or caption for each. Monthly work is more stable for you and easier for them than paying per clip.',
    },
    {
      title: 'Let AI suggest moments — you choose the best',
      body: 'Automatic clipping tools can find possible highlights quickly, but they also pick many weak moments. Use them to save time, then choose the strongest clips yourself, fix the start and end, and check the captions for mistakes.',
      prompt: 'Here is a transcript of a podcast episode. Find the 8 best moments for 30–60 second social clips. For each: the start and end quote, why it works on its own, and a short on-screen hook.\n[paste transcript]',
    },
  ],
}
