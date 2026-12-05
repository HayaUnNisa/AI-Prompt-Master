import type { GuideMap } from './types'

export const days21to30: GuideMap = {
  21: [
    {
      title: 'Choose a voice tool that allows commercial use',
      body: 'Not every AI voice plan lets you sell the audio. Before you take any client, check that your plan includes commercial rights, and save a screenshot of the terms in case you’re ever asked.',
      avoid: 'Cloning a real person’s voice without their written permission. It’s unethical and in many places illegal.',
    },
    {
      title: 'Make three demo reels',
      body: 'Create three short samples of 30–60 seconds each: an explainer, an advert and an audiobook-style reading. Use a different voice and style for each so clients hear your range.',
    },
    {
      title: 'Fix pacing and pronunciation by hand',
      body: 'This is the real skill. Listen to every line and fix it: add pauses, change emphasis, spell names the way they’re pronounced and remove anything that sounds robotic. Then clean the audio and keep the volume even.',
      example: 'Writing “Aicadmia” as “Ay-cad-mee-ah” in the script so the voice says it correctly.',
    },
    {
      title: 'Offer per-minute pricing',
      body: 'List the service on freelance platforms with a clear price per minute of finished audio, and offer revisions. Explainer videos, e-learning and small brands with ads are your best first clients.',
    },
  ],

  22: [
    {
      title: 'Build an assistant for yourself first',
      body: 'Create a custom assistant using your own notes — for example, a study helper or a content planner. Test it with hard questions to learn where it gives wrong answers and how instructions change its behaviour.',
    },
    {
      title: 'Find a coach or teacher with lots of material',
      body: 'Coaches, teachers and consultants often have PDFs, courses, videos and notes. Their clients ask the same questions repeatedly — an assistant trained on their material saves them hours each week.',
    },
    {
      title: 'Organise the material and write clear instructions',
      body: 'Clean and organise the documents, then write the assistant’s instructions: who it’s for, what it should help with, its tone and what it must not answer. Test it with difficult and off-topic questions.',
      prompt: 'Write system instructions for an AI assistant for [expert]’s clients. It helps with [topics] using only the uploaded materials. Tone: [tone]. If a question is outside the materials or needs personal advice, it should say so and suggest contacting [expert] directly.',
      avoid: 'Letting the assistant pretend to be the expert. Users must know it’s an assistant and when to contact the real person.',
    },
    {
      title: 'Charge a setup fee and offer updates',
      body: 'Charge for building and testing it, and offer a monthly fee to add new material and improve answers based on what clients actually ask.',
    },
  ],

  23: [
    {
      title: 'Learn the five basic e-commerce email flows',
      body: 'Almost every online store needs the same emails: welcome, abandoned cart, after purchase, win-back for old customers, and regular newsletters. Learn what each one does and when it’s sent.',
    },
    {
      title: 'Write a sample welcome sequence for a real store',
      body: 'Choose a store you like and write a 3-email welcome sequence for it: introduce the brand, show best sellers, and give a reason to make a first order. This becomes your sample.',
      prompt: 'Write a 3-email welcome sequence for [store], which sells [products] to [audience]. Email 1: the brand story and what makes it different. Email 2: 3 best sellers and why people love them. Email 3: a reason to order now. Include a subject line and preview text for each.',
      avoid: 'Fake urgency like “only 2 left” when it isn’t true. It works once and destroys trust.',
    },
    {
      title: 'Pitch stores that rarely send emails',
      body: 'Subscribe to the newsletters of small online stores. If you get no welcome email, or nothing for weeks, they need help. Send them your sample and offer to write their flows.',
    },
    {
      title: 'Charge per flow, then a monthly retainer',
      body: 'Charge for each flow you set up, then offer a monthly package for newsletters and campaigns. Check results after a month — open rates and sales from email — so you can show your value.',
    },
  ],

  24: [
    {
      title: 'Pick a community with a strong identity',
      body: 'Print-on-demand sells best to groups who are proud of what they do: nurses, teachers, gamers, runners, cat owners. They buy designs that feel like an inside joke only they understand.',
    },
    {
      title: 'Create 10 designs around phrases they use',
      body: 'Spend time in that community’s groups and comments and note the phrases and jokes they repeat. Turn them into simple designs — clear text and one strong graphic usually work best.',
      prompt: 'I’m designing t-shirts for [community]. List 20 short, funny or proud phrases this group uses or would relate to. Avoid brand names, trademarks and offensive humour.',
      avoid: 'Brand names, logos, sports teams or characters. Trademark complaints can close your store.',
    },
    {
      title: 'Upload and order a sample',
      body: 'Upload your designs to a print-on-demand platform and order one sample to check the print quality, colours and size. Use your own photos of the sample in your listings.',
    },
    {
      title: 'Promote inside that community',
      body: 'Share your designs where the community already gathers, and follow each group’s rules on promotion. One design that the community loves and shares is worth more than 100 random ones.',
    },
  ],

  25: [
    {
      title: 'Grow your own Pinterest account for a month',
      body: 'Create a business account, choose a topic and post a few pins every day for a month. You’ll learn which titles, images and keywords work — and you’ll have results to show clients.',
    },
    {
      title: 'Offer pins plus keyword research',
      body: 'Offer a monthly package: a set number of pins, keyword research and organised boards. Bloggers, online shops and creators with websites benefit most, because Pinterest sends people to their sites.',
    },
    {
      title: 'Write titles with AI, design in Canva',
      body: 'Use AI to write pin titles and descriptions full of the words people search, then design tall, clear pins in Canva with readable text. Make several pins for each link to test different designs.',
      prompt: 'Write 5 Pinterest pin titles and descriptions for this blog post: “[title]”. Use keywords people would search on Pinterest, keep titles under 100 characters, and end each description with a clear call to read more.',
    },
    {
      title: 'Send monthly traffic reports',
      body: 'Share a simple monthly report from Pinterest analytics: impressions, clicks to their website and the top pins. Remind clients that Pinterest is slow — results build over months, not days.',
    },
  ],

  26: [
    {
      title: 'Learn the core spreadsheet skills',
      body: 'Focus on the skills businesses need most: cleaning messy data, removing duplicates, pivot tables, charts and lookup formulas. These alone solve most small-business spreadsheet problems.',
    },
    {
      title: 'Build three sample dashboards from public data',
      body: 'Download free public datasets and build three dashboards: for example sales by month, top products and customer locations. These are your portfolio — you never need to share real client data.',
      prompt: 'I have a spreadsheet with these columns: [list columns]. Write the Google Sheets formula to [task], explain how it works in simple words, and tell me what could break it.',
    },
    {
      title: 'Offer fixed-price cleanups and monthly reports',
      body: 'Offer two simple services: a one-time cleanup of a messy sheet, and a monthly report showing the key numbers. Small businesses understand a fixed price much better than hourly rates.',
    },
    {
      title: 'Test formulas on a copy, keep data private',
      body: 'Always work on a copy of the client’s file and test AI-written formulas on a few rows before using them on everything.',
      avoid: 'Pasting customer names, phone numbers or financial data into AI tools. Remove or replace private information first.',
    },
  ],

  27: [
    {
      title: 'Interview the expert and record their knowledge',
      body: 'Ask the expert to explain their subject as if teaching a beginner, and record the conversation. Ask what students usually get wrong and what they wish they’d known earlier — those answers are gold for the course.',
    },
    {
      title: 'Draft an outline, then order it like a beginner',
      body: 'Use AI to turn the transcript into a course outline, then reorganise it in the order a beginner would actually learn: simple foundations first, small wins early, harder topics later.',
      prompt: 'Turn this interview transcript into an online course outline for complete beginners. Create 5–7 modules with 3–5 lessons each. Order them so each lesson builds on the previous one, and give each lesson a clear learning goal.\n[paste transcript]',
    },
    {
      title: 'Write scripts and worksheets',
      body: 'Write a short script for each lesson in the expert’s voice, plus a worksheet or exercise so students practise what they learned. Have the expert review everything — they’re responsible for the accuracy.',
    },
    {
      title: 'Charge with milestones and agree on ownership',
      body: 'Split payment into milestones: outline, scripts, materials. Agree in writing that the expert owns the finished course and the knowledge in it.',
    },
  ],

  28: [
    {
      title: 'Find a repeated task one audience complains about',
      body: 'Look for a small, repeated task: writing salon captions, making quizzes for teachers, writing product descriptions. Read forums and comments where that audience complains — their frustrations are your feature list.',
    },
    {
      title: 'Build the simplest version in a weekend',
      body: 'Build only the core feature with an AI coding assistant: one input, one useful output. Ignore logins, payments and design polish for now. The goal is to see if people actually use it.',
      prompt: 'I want to build a simple web app for [audience] that [does one task]. Suggest the simplest tech setup for a beginner, the main screen, and the exact steps to build a first working version this weekend.',
    },
    {
      title: 'Give it to 10 real users for free',
      body: 'Share it with 10 people from your audience and watch how they use it. Ask what confused them and what they wish it did. Fix the biggest problems first.',
    },
    {
      title: 'Add payments once people come back',
      body: 'When users return without you reminding them, the tool is solving a real problem. That’s the moment to add a small subscription or paid plan.',
      avoid: 'Ignoring AI API costs. Set spending limits, because a free tool that suddenly gets popular can cost you money.',
    },
  ],

  29: [
    {
      title: 'Learn hooks, offers, angles and A/B testing',
      body: 'Every ad has a hook (what stops the scroll), an offer (what you get) and an angle (why it matters to this person). A/B testing means running two versions to see which works better. Learn these four ideas before anything else.',
    },
    {
      title: 'Study the ad library for one niche',
      body: 'The Meta Ad Library shows ads that brands are currently running. Look at brands in one niche and notice the ads that have been running for a long time — brands usually keep ads running only when they’re working.',
    },
    {
      title: 'Make 10 ad variations as a free sample',
      body: 'Pick a small brand and create 10 different ad ideas: different hooks, angles and formats. Use AI to brainstorm, then edit and design the best ones yourself.',
      prompt: 'Write 10 Facebook/Instagram ad variations for [product], aimed at [audience]. Use 10 different angles (problem, result, comparison, social proof, curiosity, etc.). Each: a hook line, 2 lines of copy and a call to action. Don’t make claims I can’t prove.',
      avoid: 'Claims the product can’t back up. Ad platforms reject them and customers stop trusting the brand.',
    },
    {
      title: 'Offer monthly creative packs with results',
      body: 'Offer a monthly pack of new ad creatives. Ask the client to share which ones performed best, and use that to make next month’s ads better. Brands stay with you when the ads keep improving.',
    },
  ],

  30: [
    {
      title: 'Pick the method that worked best for you',
      body: 'Look back at the 30 days and the ones you marked “tried.” Choose the method that brought you the best result, even if it was small — your first client, first sale or first 100 followers.',
    },
    {
      title: 'Write down exactly what you did',
      body: 'Write the real story: what you did step by step, what failed, what surprised you and what you’d do differently. This honest record is what makes your teaching different from generic advice.',
      prompt: 'Help me turn my experience into a short guide. Here is what I did, what worked and what failed: [notes]. Organise it into: who this is for, the steps I followed, mistakes to avoid, and what I’d do differently. Keep my own words and examples.',
    },
    {
      title: 'Turn it into a guide, workshop or community',
      body: 'Choose the simplest format to start: a short PDF guide, a live online workshop or a small paid group. A workshop is great for a first attempt — it’s quick to prepare and you learn what people want to know.',
    },
    {
      title: 'Share real results, even small ones',
      body: 'Share honest numbers: your first sale, how long it took, what it cost. Small, real results build more trust than big, vague promises — and they’re the reason people will learn from you.',
      avoid: 'Teaching something you haven’t actually done. That’s the whole point of this series.',
    },
  ],
}
