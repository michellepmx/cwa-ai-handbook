/* content.en.js — CWA AI Handbook, English edition (2026-09-24 version, for all G7-G12 students)
   Structure: Start / AI Basics / Working with AI (4D) / Rules & Responsibility / Review & Explore / About
   Each page: {id, group, label, en, title, lead, goal, body, quizzes, sources}
   Q(i) in body is replaced with question i. */
(function () {
  const Q = i => `<div class="qslot" data-i="${i}"></div>`;
  const S = (t, u) => [t, u];
  const q = (question, options, correct, explain) => ({ q: question, options, correct, explain });
  const FLUENCY = S('AI Fluency · original 4D framework (Dakan, Feller & Anthropic)', 'https://www-cdn.anthropic.com/b383cf6baddbfc72fdf8b0ed533a518e2872d531.pdf');
  const POLICY = 'School Policy';

  const QZ = {"fourd":[{"q":"You use AI to draft an introduction, and when checking it you notice it keeps making up data, so you decide to look up the data yourself and let AI only handle rewriting the wording. Which link between two Ds does this show?","options":["Making requirements more specific: Description influenced Discernment","Reassigning work after checking results: Discernment influenced Delegation","Thinking through who is responsible for the final result: Diligence influenced Description"],"correct":1,"explain":"Checking (Discernment) revealed a problem, which changed the division of work (Delegation). The four Ds can influence each other in any direction."},{"q":"\"Please only point out grammar mistakes and explain why, don't rewrite the whole paragraph, and don't change my argument.\" What is this sentence mainly doing?","options":["Discernment: checking the accuracy of the result AI hands back","Description: stating clearly what result and approach you want","Diligence: declaring that you used AI"],"correct":1,"explain":"It spells out what result is wanted and how AI should work, which is describing a requirement. It also protects the delegation decision that you write it yourself."}],"what":[{"q":"A chatbot's answer is hard to tell apart from something a person wrote. What does this actually show?","options":["Its knowledge and writing ability now exceed most ordinary people","It only performs like a person in this kind of exchange, which doesn't prove it is conscious","It already has understanding, thinking, judgment, and awareness just like a real person does"],"correct":1,"explain":"The Turing test only shows outward performance on a specific kind of task. Understanding AI starts with what it can actually do."},{"q":"\"Perception,\" \"Representation and Reasoning,\" \"Learning,\" \"Natural Interaction,\" and \"Societal Impact\" are AI4K12's five big ideas. A bird-ID app posts its identification results online, drawing a crowd to go see the birds. Which idea is this mainly about?","options":["Representation and Reasoning: how it judges based on the bird's features","Societal Impact: its output changed how people behaved","Natural Interaction: how it communicates with users"],"correct":1,"explain":"The output entered the real world and changed people's choices and behavior, which is societal impact. A system can involve several big ideas at once."},{"q":"The school's automatic door opens whenever it senses someone nearby. Which statement is most accurate?","options":["It is AI, because it senses its environment through a sensor and reacts automatically","Not necessarily AI — it may just be automation running on a fixed rule","It is not AI, because AI must be able to talk with people using language"],"correct":1,"explain":"Automation is not the same as AI; a typical trait of AI is using data or a model to judge differently depending on the situation. But AI is not limited to systems that can converse, either."},{"q":"An image-recognition app misidentifies a blurry photo. What is the most reasonable first step?","options":["Switch to a more famous app with a higher accuracy rate and try again","First check what might have gone wrong with the photo, the interface, and the model","Assume the model wasn't trained long enough and needs retraining on a much larger set of photos"],"correct":1,"explain":"A product is not the same as a model. Input quality, how the interface presents results, and the model itself could all be the cause — figure out where the problem lies first."}],"learn":[{"q":"A model gets 100% correct on the photos it was trained on. What does this show?","options":["It has learned well and can safely be used on new photos","Only that it does well on the training set — it still needs testing on new photos","The training data was too simple and repetitive, so the model actually learned nothing useful at all"],"correct":1,"explain":"Training performance is not the same as generalization ability — testing must use examples that weren't part of training. A perfect score by itself doesn't prove it 'learned nothing' either."},{"q":"Almost all the dogs in the training photos were on grass, and the model mistakes a cat on grass for a dog. What's the most reasonable next step?","options":["Conclude the model only looks at the background and switch to a different model right away","Test it with new examples like a cat on grass and a dog on a sofa","Train more rounds on the same batch of photos so it remembers the features better"],"correct":1,"explain":"This might be an unreliable cue the model has learned. One mistake alone can't confirm the internal mechanism; training more on the same data also can't fix a bias in the data itself."},{"q":"Ten thousand unlabeled audio clips are automatically sorted into 5 groups by similarity. What kind of learning is this?","options":["Supervised learning: the model already knows what each group is","Unsupervised learning: a person must judge what each group represents","Reinforcement learning: the model learns to group the clips through repeated trial and error"],"correct":1,"explain":"Unsupervised learning has no labels — it only finds similarity and structure, and a person must confirm what the grouping means. Reinforcement learning relies on rewards after actions, which isn't the case here."},{"q":"A classmate says, \"Hidden layers are the model's parameters, and training just keeps adding more hidden layers.\" What is inaccurate about this?","options":["A hidden layer is structure — training adjusts values like weights and biases","Hidden layers only exist in large chat models; ordinary models don't have them","Training doesn't add layers — it automatically removes extra hidden layers"],"correct":0,"explain":"A layer describes how the network is organized; the values training adjusts are parameters. Training usually doesn't change how many layers a network has."},{"q":"During training, the loss keeps dropping. What's the most accurate way to understand this?","options":["The model can already be used on any new data","It's getting more accurate on the training examples — still needs testing on new data","It shows the training data's labels must all have been carefully and correctly assigned"],"correct":1,"explain":"Loss only measures the gap on training examples. Generalization needs separate testing; even with wrong labels, loss can still go down."}],"gen":[{"q":"You add \"please use language a Grade 7 student can understand\" to the conversation, and the answer gets simpler. Why is this mainly?","options":["The model adjusted its parameters on the spot based on your request","The request entered this conversation's context — the parameters usually didn't change","The model permanently remembered your preference and now applies it to every single user's chats"],"correct":1,"explain":"Adding a request changes this conversation's context. Whether it's actually easier to understand still depends on the result."},{"q":"AI's answer includes a link to a well-known website, saying it \"proves\" a certain figure. What should you do?","options":["Since the link is from a well-known website, you can cite it directly","Open the original page and check whether it actually supports the claim","Ask the AI again and have it confirm whether its own citation is correct"],"correct":1,"explain":"Being connected to the internet or citing a link is no substitute for verification; having AI confirm itself isn't outside evidence either."},{"q":"An AI-generated landscape photo looks extremely realistic. Which statement is correct?","options":["It has rich detail and natural lighting, so it can be used as a real-photo reference","It doesn't record a real moment, so it should be labeled as AI-generated when used","As long as the image shows no obvious flaws, there's no need to disclose its source"],"correct":1,"explain":"A generated image is not an observational record. Treating it as a real photo would mislead others."}],"limits":[{"q":"Data shows students in an extracurricular reading group have higher average grades. Can you directly conclude that \"joining the reading group raised their grades\"?","options":["Yes — the data clearly shows the two always move together","No, not directly — it could also be that students with better grades are more willing to join","Yes, as long as the number of participants and the grade records collected is large enough overall"],"correct":1,"explain":"Correlation is not causation. A larger sample only makes the correlation more stable — it doesn't rule out other explanations."},{"q":"You use AI to turn a 10-minute observation into a very thorough-looking report. Which statement is correct?","options":["Since the report is thorough, the observation must have been sufficient","AI organized the record, but it didn't add any observation — the limits should be stated","Since AI cited several online sources in its answer, the conclusions now have more than enough support"],"correct":1,"explain":"Content generated by AI is not a new observation or piece of evidence — a conclusion's scope should match the actual evidence."}],"delegation":[{"q":"The point of the assignment is to practice building an argument in a persuasive essay. Which division of labor fits best?","options":["Have AI write a first draft, then revise and polish it yourself","Write it yourself, then — if the teacher allows — ask AI to point out grammar issues","Have AI list out the claims and supporting evidence, and you just connect them into a finished essay"],"correct":1,"explain":"Argumentation is the skill this assignment is meant to build, so it can't be handed off. Help like checking grammar can be used with the teacher's permission, and must be honestly declared."}],"description":[{"q":"Which piece of feedback would help AI revise the most?","options":["\"Please be more accurate, check everything, and don't make any mistakes.\"","\"Fix the date in paragraph 3 using Source 2, and delete the figure with no source.\"","\"You're a top expert in this field — please rewrite the whole thing carefully and thoroughly.\""],"correct":1,"explain":"Specific feedback states what to change, what to base it on, and what it should become. It should still be double-checked after revising."}],"discernment":[{"q":"Two AI systems from different companies both give the same year. What's the most accurate judgment?","options":["Two independent models agreeing counts as verification","They might be making the same mistake — check a reliable external source","Ask a third AI as well, and if all three happen to agree, it's confirmed"],"correct":1,"explain":"Having AI verify AI still isn't outside evidence — asking more AIs doesn't change that."},{"q":"AI says, \"I've corrected this using the latest sources,\" but no source is visible. What's the next step?","options":["It clearly said it corrected it, so it can be used as is","Check the revised content against reliable sources, item by item","Have it list the changes it made, and use it once the list looks complete and clear"],"correct":1,"explain":"AI's own description of its process still needs evidence. A list of changes is still just its own account."}],"diligence":[{"q":"AI helped you write a project introduction. What's the best thing to do before publishing it?","options":["If something's wrong, that's the AI provider's responsibility","Check the facts, privacy, and impact, and note that AI was involved","Since you already rewrote it yourself, there's no need to mention AI's involvement"],"correct":1,"explain":"Article 5 of the school policy: the user bears final responsibility for the truthfulness, accuracy, and values of AI-produced content. Even after rewriting it, you must still disclose it honestly."}],"study":[{"q":"You're learning a new math method and want AI's help. Which approach would help you actually learn it?","options":["Have AI write out the full solution and copy it down","Try it yourself first, ask for a hint if stuck, then have it give you new practice problems","Have AI compile the standard answers for this exact type of problem into a neat table to memorize"],"correct":1,"explain":"Learning takes your own thinking. Trying first, then asking for a hint, then testing yourself on new problems — this way AI helps you learn instead of doing it for you."},{"q": "You're writing a report for geography class on changes in your city's air quality. Which approach to sourcing data is most reliable?", "options": ["Use the air quality data, trends, and conclusions AI gives directly in its answer", "Rely on monitoring data released by the environmental agency; let AI only help find leads", "Use whichever chart is shared the most on social media and looks the most professionally made"], "correct": 1, "explain": "AI's answer is a lead, not a source; being widely shared doesn't mean accurate either. Data should be traced back to the issuing agency's original records."}],"risks":[{"q":"You paste unpublished meeting minutes into AI to have it write a summary. At which step does the problem first occur?","options":["When organizing: the summary's format and layout weren't clear or standard enough","When inputting: unpublished internal information shouldn't be given to public AI","When publishing: no participants were asked to review and confirm the summary first"],"correct":1,"explain":"Article 17 of the school policy lists what must not be entered, including \"unpublished exam questions, teachers' course materials, internal school documents, and meeting minutes\" (unofficial translation). The problem happens right at the input step."}],"arena":[{"q":"A model ranks first on an AI arena leaderboard. Which statement is most accurate?","options":["It ranks first on every test of ability, including knowledge and coding","It's more preferred in user voting — you still need to test it yourself for your specific task","The facts and data it gives are always more accurate and reliable than every other available model's"],"correct":1,"explain":"Arena rankings come from preference voting. Accuracy, and whether it fits your task, need to be checked separately."}],"eco":[{"q":"A bird-ID app flags a recording as \"possibly a rare bird species.\" Before entering it into a public record, you should?","options":["Since it identified fast with high confidence, enter it directly","Treat it as a candidate — have a person listen to the original recording and check references to confirm","Run it through a second identification app, and if both apps' results happen to match, go ahead and enter it into the record"],"correct":1,"explain":"Identification tools are good for a first pass. Getting a public record wrong is costly; two tools agreeing still isn't independent evidence."}],"practice":[{"q":"Which of the following most likely uses machine learning?","options":["A streetlight that turns on automatically at a set time or when it gets dark","An app that learned to recognize things from a large set of labeled photos","A calculator that quickly and accurately computes results using formulas"],"correct":1,"explain":"Machine learning learns patterns from data and applies them to new, unseen input. Timers and calculators just execute fixed rules. (What Is AI)"},{"q":"A recognition model performs well during the day but makes frequent mistakes at night. What's the most reasonable explanation?","options":["The model wasn't trained long enough and needs more training","Nighttime differs a lot from the training data — add nighttime examples and test them","The camera lens must be malfunctioning at night, which has nothing to do with the model itself"],"correct":1,"explain":"The more unfamiliar a new input is, the less stable the output is likely to be. Add and separately test nighttime examples. (How Machines Learn)"},{"q":"You improve a model based on test results. Can the same batch of test examples still prove the improvement worked?","options":["Yes, this batch was never part of training in the first place","No — this batch has already been used to adjust the model","Yes, as long as the number and variety of test examples is large enough"],"correct":1,"explain":"Examples referenced while adjusting the model have already been 'seen,' so they can no longer serve as an independent final check. (How Machines Learn)"},{"q":"When a common text model generates an answer, what is it actually calculating?","options":["The likelihood that the sentence matches the facts","The likelihood of which fragment comes next","The number of times this sentence has appeared online before"],"correct":1,"explain":"So being fluent is not the same as being true. (How Generative AI Works)"},{"q":"A reinforcement learning program learns purely by \"score,\" and ends up learning to game the rules. What does this show?","options":["The program formed its own goals and preferences","The reward wasn't written completely, so the program optimized the wrong target","Training didn't run long enough, so the program hasn't really learned the rules yet"],"correct":1,"explain":"The program optimizes the reward as written, which isn't necessarily what people actually wanted; the longer it trains, the better it may get at exploiting loopholes. (How Machines Learn)"},{"q":"While writing a history essay, you asked AI to help you list an outline and a few possible argument directions, but you wrote the whole essay yourself. What should you do?","options":["Since you wrote the essay yourself, there's no need to declare anything","Confirm your teacher allows it, and note in your declaration that AI listed the outline","Just list the AI tool's name and the date you used it in your bibliography section"],"correct":1,"explain":"Middle School: Article 9, Scenario F allows \"using AI for brainstorming in essays and inquiry-based projects the teacher has explicitly approved, without directly adopting AI-generated ideas or wording\" (unofficial translation), and requires filling out a declaration under Article 11 (you can check \"idea generation\" for how it was used). DP: Article 13, Scenario E, \"used as a structural template,\" must be declared in the work. Keeping your conversation record is a good way to show how the work came together."},{"q":"During a timed in-class writing task, a classmate says, \"I'm only letting AI fix typos.\" Is that okay?","options":["Yes, fixing typos doesn't affect the content","No — AI must not be used in timed assignments","Yes, as long as you fill out an AI declaration at the end afterward"],"correct":1,"explain":"Article 10 of the school policy: \"using AI in any exam, in-class quiz, timed assignment, or competition\" (unofficial translation) is a prohibited scenario. A declaration addresses transparency — it doesn't change the fact that some scenarios prohibit use outright."},{"q":"You want AI to analyze a spreadsheet that includes classmates' names. What's the most appropriate thing to do before uploading it?","options":["As long as the tool promises not to store the data, it's fine to upload","Replace the names with codes first, and ask a teacher if you're unsure","Since it's only for learning, it's fine to upload it directly"],"correct":1,"explain":"Article 10 prohibits entering classmates' names and similar information into AI; Article 18 requires \"deleting names and student ID numbers, replacing them with codes such as 'Student A/B/C'\" (unofficial translation). A tool's promise doesn't change this rule."},{"q":"A club's website has an AI chatbot that gives the wrong sign-up rules. Who is responsible?","options":["The company that developed the AI model","The club that published the chatbot","The student who trusted the chatbot's answer"],"correct":1,"explain":"Just like the Air Canada case: whatever a chatbot on a website says is the publisher's responsibility. (What Not to Share)"},{"q":"In a piece written by AI, which sentence needs to be checked first?","options":["\"Migratory birds travel between different regions as the seasons change.\"","\"In 2025, this city recorded 1,146 Siberian cranes.\"","\"Welcome, everyone, to our school's annual autumn bird-watching exhibition!\""],"correct":1,"explain":"Specific numbers, years, and local details like these are the most likely to lack real support, and the easiest to mistake for fact. General-knowledge statements should also be checked, but with lower priority. (Discernment)"}]};

  const P = [];

  /* ======================= Start ======================= */
  P.push({
    id: 'home', group: 'Start', label: 'Welcome', en: 'START HERE · CWA AI HANDBOOK',
    title: 'Know how to use AI —\nknow how to judge and answer for it.',
    lead: 'This is an AI handbook written for CWA students. It explains how AI works, why it makes mistakes, and how to work with AI — and take responsibility for the results — in your schoolwork and projects.',
    goal: 'Find the reading path that fits you.',
    body: `
<h2>Who this handbook is for</h2>
<p>All CWA students. No programming background is required, and you don't need to already know how to use a particular AI tool. Some pages mention examples used in class, but every page can be understood on its own.</p>
<h2>Three reading paths</h2>
<div class="step"><b>1</b><div><h3>Just getting started with AI</h3><p>Start with the four "AI Basics" pages: what AI is, how machines learn, how generative AI works, and AI's errors and impact. Each section ends with one or two multiple-choice questions so you can check your understanding.</p></div></div>
<div class="step"><b>2</b><div><h3>About to use AI for homework or a project</h3><p>Read "The 4D Framework" first, then "School AI Policy" and "What Not to Share." These three pages will help you avoid the most common problems.</p></div></div>
<div class="step"><b>3</b><div><h3>Want to go deeper</h3><p>Check out "AI & Society," "Leaderboards & AI News," "AI & the Environment," and "Keep Learning": think about how AI affects the people around you, and find trustworthy courses and sources. If you hit an unfamiliar term, check the "Glossary."</p></div></div>
<div class="step"><b>4</b><div><h3>Want to build something yourself</h3><p>Read "From Idea to Project": say clearly what you need, find existing resources, respect other people's work, change one thing at a time, and review when you're done. The "AI Vibe Coding" and "AI & Hardware" zones in the menu are written by our teachers and will be added over time.</p></div></div>
<div class="example"><div class="example-label">How this handbook was made</div>
<p>This site was built by the course lead working together with AI tools, and comes with its own AI use declaration, in "About." When you write your own AI use declaration, you can use it as a model.</p></div>
<p class="small">This site does not call any AI model, and does not save or submit any choices you make on its pages. Content on external sites is not reviewed by the school, and some sites outside mainland China may not load off campus. All rules follow the school's officially published policy and your teachers' requirements.</p>`,
    quizzes: [], sources: []
  });

  P.push({
    id: 'fourd', group: 'Start', label: 'The 4D Framework', en: 'THE AI FLUENCY FRAMEWORK',
    title: 'Working with AI,\nfour abilities that pull on each other.',
    lead: 'The AI Fluency framework, developed by Rick Dakan, Joseph Feller, and Anthropic, uses four words starting with D to describe how to work with AI effectively, ethically, and safely.',
    goal: "Be able to say what each D is asking; understand that the four Ds aren't a fixed sequence, but influence each other.",
    body: `
<figure class="figure"><img src="assets/ai-fluency-4d.png" alt="AI Fluency framework diagram: four boxes — Delegation, Description, Discernment, Diligence — with two-way arrows between every pair" width="1312" height="1440" loading="lazy"><figcaption>Figure: The AI Fluency Framework. Source: AI Fluency course materials by Rick Dakan, Joseph Feller, and Anthropic (CC BY-NC-SA 4.0).</figcaption></figure>
<h2>Start with the arrows in the diagram</h2>
<p>There are <strong>two-way arrows</strong> between all four boxes, plus crossing arrows running up, down, left, and right. This shows the four Ds aren't a pipeline where you "finish step one, then do step two" — they influence each other constantly: you can start at any D, and you'll keep moving back and forth between them.</p>
<div class="compare">
<div><h3>Description ⇄ Discernment</h3><p>The most common back-and-forth: state your requirements clearly, check the result, spot a problem, then state your requirements more clearly.</p></div>
<div><h3>Delegation ⇄ Diligence</h3><p>When deciding what to hand to AI, you also have to think about responsibility: is AI allowed for this assignment? Can this material be entered into it?</p></div>
<div><h3>Discernment → Delegation</h3><p>If checking shows AI keeps failing at a certain step, you should reassign the work and take that step back yourself.</p></div>
<div><h3>Diligence → Description</h3><p>Thinking "this piece will be made public" leads you to add requirements like "don't use real names" or "mark what's AI-generated."</p></div></div>

<h2>Delegation: do it or not? Which parts go to AI?</h2>
<p>Get clear on the goal first, then decide which parts to hand to AI, which to do together, and which you must do yourself. Ask three questions: <strong>Is it good at this? Does it have reliable grounds to complete this step? If it's wrong, who bears the cost, and how big is it?</strong></p>
<div class="example"><div class="example-label">Examples across subjects</div>
<p><strong>History essay:</strong> you can ask AI to explain a difficult concept, or suggest angles you hadn't considered; but the argument, choice of evidence, and the writing itself should be your own, since that's exactly the skill this assignment is meant to build.<br><strong>Science lab report:</strong> AI can help check whether your report's structure is complete; experimental data must come from an experiment you actually ran — never let AI "fill in" a set of data.<br><strong>Coding project:</strong> AI can help write a piece of code; you need to understand the key parts and test it yourself.</p></div>

<h2>Description: how do you state your requirements clearly?</h2>
<p>Spell out three things: <strong>what result you want</strong> (who it's for, what form, what counts as done), <strong>how you want it done</strong> (what materials to use only, what to do when information is missing), and <strong>how you want it to work with you</strong> (ask questions first or write right away, offer a few options first or write the whole thing in one go).</p>
<div class="example"><div class="example-label">A vague request → a request you can check</div>
<p>"Help me fix up this English essay."<br>→ "This is my 300-word argumentative essay. Please only point out grammar mistakes and unclear sentences, and explain why — don't rewrite whole paragraphs, and don't change my argument."</p></div>

<h2>Discernment: believe it? change it? drop it?</h2>
<p>Check three things: <strong>the result</strong> (are the facts right, does it meet every requirement), <strong>the process</strong> (does its reasoning hold up, and if it says "verified," did it actually check), and <strong>its behavior</strong> (did it work the way you asked, was the tone and approach appropriate). Judge by evidence, not by how confident it sounds.</p>
<div class="example"><div class="example-label">Three kinds of judgment — don't mix them up</div>
<p>If a reliable source backs it up, you can use it and cite the source; if it contradicts a reliable source, correct it based on the evidence; if you can't find support, hold off and keep checking. <strong>"No support found" is not the same as "proven wrong."</strong></p></div>

<h2>Diligence: should you? who's responsible? how do you account for it?</h2>
<p>Be diligent at three moments: <strong>while creating</strong>, choose the right tool and don't enter information that shouldn't be entered; <strong>when submitting or publishing</strong>, honestly state what AI did; <strong>after it's public</strong>, take responsibility for the impact your work may have, and correct errors when you find them.</p>
<p>Article 5 of the school policy states: "Accountability: users bear final responsibility for the truthfulness, accuracy, and values of AI-produced content." (unofficial translation)</p>
${Q(0)}${Q(1)}`,
    quizzes: QZ.fourd,
    sources: [FLUENCY, S('Anthropic · AI Fluency course', 'https://www.anthropic.com/ai-fluency/')]
  });

  /* ======================= AI Basics ======================= */
  P.push({
    id: 'what', group: 'AI Basics', label: 'What Is AI', en: 'BASICS 1 · WHAT IS AI',
    title: "AI isn't magic,\nand it isn't just a chat app.",
    lead: 'Starting from "what counts as intelligence," get clear on what AI is and isn\'t, and what each part of an AI product actually does.',
    goal: 'Tell apart AI, automation, robots, and programming languages; describe an AI system in terms of input and output.',
    body: `
<h2>Part 1　What Counts as Intelligence, and What Is AI</h2>
<h3>When do we call something "smart"?</h3>
<p>Tell a rock to "sit," and nothing happens; tell a trained dog the same thing, and it might sit. Map apps change your route based on your location and traffic conditions. These are very different, but they share one thing: they take in information first, then respond in a way that's relatively fitting for the situation.</p>
<p>This handbook uses a working definition: <strong>intelligence is the ability to use information to learn, reason, solve problems, and adapt to new situations.</strong> There's no simple definition of intelligence that every researcher agrees on; the advantage of this one is that it doesn't require us to first answer "does the machine have consciousness" — instead, it lets us observe what a system can actually do on a specific task.</p>
<h3>AI is a field of research</h3>
<p>In 1956, a group of researchers met at Dartmouth College in the United States to discuss whether machines could show learning, reasoning, and problem-solving abilities; this meeting is often seen as the starting point of AI research. <strong>Artificial Intelligence (AI)</strong> refers to the research and technology behind getting computers to do tasks like recognition, reasoning, learning, and generation. Facial recognition, Go-playing programs, recommendation systems, voice assistants, and chatbots are all results of it applied to different tasks. So AI isn't a single product, and chat software isn't the only thing that counts as AI.</p>
<h3>Looking at a system through input and output</h3>
<p>The information given to a system is called its <strong>input</strong>; what the system produces is its <strong>output</strong>. Image-recognition app: a photo is the input, a few possible labels are the output. Voice typing: sound is the input, text is the output. Chatbot: your question or request is the input, a reply is the output.</p>
<p>We often describe the computation in between as a "black box": it's easy to see the result, hard to see clearly why it made that judgment. That doesn't mean there's magic inside, and it doesn't mean the designers know nothing about the internals.</p>
<h3>Two paths: write rules, or learn from examples</h3>
<p>One important early path in AI was to write expert knowledge as rules: "if... then...". These <strong>expert systems</strong> work well when the rules are clear and the scope is limited. But the real world is hard to fully capture in rules: the same cat might be seen from the front, from the side, in the dark, or with only its tail showing. However many rules you add, you'll still run into cases no one anticipated. So researchers turned to another path: letting computers learn from a large number of examples — this is <strong>machine learning</strong>.</p>
<h3>Completing a task doesn't mean thinking like a person</h3>
<p>If a system gets something right once, that only shows it produced a correct result on that task. The idea behind the Turing test is: if a person can't tell, from a text exchange, whether they're talking to a person or a machine, that shows the machine performs very much like a person in that kind of exchange. But "answering like a person" doesn't prove it has consciousness, emotions, or understanding like a person's. One system might be great at recognizing images but unable to chat; another might write essays but misidentify photos. Understanding a given AI starts with knowing <strong>specifically what it can do, and in which situations it's prone to error</strong>.</p>
${Q(0)}
<h3>The five big ideas for looking at AI</h3>
<figure class="figure wide"><img src="assets/five-big-ideas.png" alt="AI's five big ideas puzzle: perception, representation and reasoning, learning, natural interaction, with societal impact at the center" width="1248" height="702" loading="lazy"><figcaption>Figure: The five big ideas of AI. Chart adapted from the 5 Big Ideas of AI (AI4K12, <a href="https://ai4k12.org/resources/big-ideas-poster/" target="_blank" rel="noopener noreferrer">ai4k12.org ↗</a>); image from the Day of AI curriculum, "What Is Artificial Intelligence."</figcaption></figure>
<p>The US AI4K12 initiative organized the AI knowledge K-12 students should know into five big ideas, which the Day of AI curriculum represents with the puzzle above. They can help you look at any AI system:</p>
<div class="compare">
<div><h3>① Perception</h3><p>Getting information through sensors like cameras and microphones — for example, recognizing objects in a picture or turning speech into text.</p></div>
<div><h3>② Representation &amp; Reasoning</h3><p>Representing the world internally in some way and reasoning from it to make judgments — for example, a map app representing roads and calculating a route.</p></div>
<div><h3>③ Learning</h3><p>Learning patterns from data — for example, learning to recognize things from a large number of photos. The next page, "How Machines Learn," covers this in depth.</p></div>
<div><h3>④ Natural Interaction</h3><p>Communicating with people in ways that feel natural — for example, understanding spoken language or replying in text. This requires many kinds of knowledge, and today's systems still can't truly understand people.</p></div></div>
<p><strong>⑤ Societal Impact</strong> sits at the center of the puzzle: AI can bring benefits to society, and it can also bring harm, and it connects to all four of the other ideas. A system doesn't need to involve all five, but looking through these five lenses is more useful than just asking "does it look advanced."</p>
${Q(1)}
<h2>Part 2　What AI Does Inside a Product</h2>
<h3>A product is not the same as a model</h3>
<p>Take a photo with an image-recognition app: the camera turns light into digital information, the app hands the photo to a recognition program, the program gives a few possible results, and the interface displays them. The trained computational component responsible for making the judgment is called the <strong>AI model</strong>. If the photo comes out blurry, or the interface writes "possibly" as "definitely," the result is affected even though the model itself hasn't changed.</p>
<h3>Automation isn't necessarily AI</h3>
<p>Calculators, timers, and automatic doors can all work on their own, but they usually just execute clear rules written in advance by a person: same input, basically fixed result, and the judgment doesn't change from seeing more examples. This is called <strong>automation</strong>. A typical trait of AI is using data or a model to classify, predict, generate, or choose differently depending on the situation. That said, this line isn't absolute — AI also includes rule-based methods. Whether a product is called "smart such-and-such," or whether it runs automatically, tells you nothing on its own about what technology it uses.</p>
<h3>Robots, sensors, and programming languages</h3>
<p>A <strong>robot</strong> is a device that can move or act in the physical world; AI may be part of it, or not at all: a robotic arm that moves goods along a fixed path doesn't need AI, while a chat model has no body at all, yet is AI. A <strong>sensor</strong> turns temperature, light, sound, and so on into data; collecting data doesn't mean AI was used — what matters is how the data is processed afterward. <strong>Python</strong> is a programming language that can be used to write AI programs, but also for spreadsheets, websites, or solving math problems.</p>
<h3>Connecting the parts into one system</h3>
<p>Picture an observation device mounted by a window: a camera takes photos on a timer (perception), an ordinary program saves the images, a model picks out photos that might contain birds (a judgment learned from data), a webpage shows the results to classmates (interaction); if the photos and location are made public, it can also affect how people behave (societal impact). Each part does its own job. So whether an app is good doesn't depend only on how strong the model is: whether the input is clear, whether the result expresses uncertainty, and how people use the result all affect what you end up getting.</p>
${Q(2)}${Q(3)}`,
    quizzes: QZ.what,
    sources: [S('Day of AI · curriculum resources', 'https://dayofai.org/curriculum-resources'), S('Elements of AI (free course, University of Helsinki)', 'https://www.elementsofai.com/')]
  });

  P.push({
    id: 'learn', group: 'AI Basics', label: 'How Machines Learn', en: 'BASICS 2 · HOW MACHINES LEARN',
    title: "Getting it right in training\ndoesn't mean getting it right on something new.",
    lead: "Machine learning uses data to adjust a model so it can handle new input it hasn't seen. This page covers how it learns, how it's tested, and why it can end up learning \"coincidences.\"",
    goal: 'Explain data, labels, parameters, training, testing, and inference; tell apart the three kinds of learning; explain why new examples are needed for testing.',
    body: `
<h2>Part 3　How Machines Learn from Examples</h2>
<h3>Start with examples: datasets and labels</h3>
<p>To teach a person to tell cats from dogs, a definition alone often isn't enough — showing them lots of photos works better. Machine learning starts with examples too. A collection of organized examples is called a <strong>dataset</strong>; if each example is marked with the correct answer (this one is "cat," that one is "dog"), that mark is called a <strong>label</strong>.</p>
<p>Labels need to be checked carefully by people: if they're wrong, the model will carefully learn the wrong thing. Examples also need variety: front-on, side-on, day, night, different breeds — only then does the model get a chance to see different versions of the same kind of thing.</p>
<h3>How learning happens: parameters and training</h3>
<p>A model has a large number of adjustable internal values called <strong>parameters</strong> — think of them at first as many dials. At the start of training the dials aren't set well, so the model's judgments are very inaccurate. It makes a prediction, the training program compares the prediction to the label, calculates how far off it is, and nudges the dials in the direction of "less off." Repeating this thousands or millions of times, the model gradually finds useful patterns. This process is called <strong>training</strong>.</p>
<p>"Learning" here means the model has changed how it computes based on data — not that it has experiences and understanding the way a person does. People haven't disappeared from the picture, either: people choose the task, choose the data, set the goal, and check the results.</p>
<h3>Training, testing, and use are three different things</h3>
<div class="compare">
<div><h3>Training</h3><p>Using data to adjust the parameters. Like doing practice problems and improving from feedback.</p></div>
<div><h3>Testing</h3><p>Checking performance with examples that <strong>weren't part of training</strong>. Like taking a test with new questions: redoing questions you've already practiced doesn't prove you can handle new ones.</p></div>
<div><h3>Inference</h3><p>Using a trained model to process new input. "Inference" here is a technical term — it doesn't necessarily mean the model is doing human-style logical reasoning.</p></div>
<div><h3>One detail</h3><p>If a model gets repeatedly adjusted based on test results, that batch of test questions has also been "seen" — you still need another, never-used batch for the final check.</p></div></div>
${Q(0)}
<h3>Did it learn the pattern, or learn a coincidence?</h3>
<p>Applying a learned pattern to new examples is called <strong>generalization</strong>. Generalization can fail. Suppose almost all the dogs in the training photos are on grass, and almost all the cats are on sofas. The model might learn "grass means dog," because that shortcut works well on the training photos. Show it a cat on grass, and it gets it wrong. This is learning an <strong>unreliable cue</strong>: the background and the category just happened to appear together, and <strong>correlation is not causation</strong>.</p>
<p>That said, a single mistake alone can't confirm which cue the model is actually relying on internally. To verify it, you'd design new examples that separate the cues: a cat on grass, a dog on a sofa, and see how it performs.</p>
<p>Another common problem is called <strong>overfitting</strong>: the model memorizes the details of the training data too rigidly, scoring almost perfectly on training data while clearly doing worse on new data — like a student who only memorized the answer key.</p>
<div class="example"><div class="example-label">An example where an overall score hides a problem (illustrative, not real data)</div>
<p>Out of 20 test photos, 16 daytime photos are all correct, and all 4 nighttime photos are wrong. The overall accuracy is 80%, which looks fine — but nighttime accuracy is 0%. If this system needs to work at night, the overall score hides the most important problem. So when looking at test results, break them down by case — don't just look at one overall score.</p></div>
${Q(1)}
<h3>Three common kinds of learning</h3>
<div class="compare">
<div><h3>Supervised Learning</h3><p>Examples come with labels. Training a recognition model on photos labeled "cat"/"dog"; training a spam filter on emails labeled "spam"/"not spam."</p></div>
<div><h3>Unsupervised Learning</h3><p>No labels — the model finds similarities on its own and groups the data. For example, sorting ten thousand audio clips into a few groups by similarity. <strong>What each group represents is for a person to decide.</strong></p></div>
<div><h3>Reinforcement Learning</h3><p>A program acts within an environment, gaining points for doing well and losing them for doing poorly, and through repeated trial and error, learns to act in ways that raise its total score. Used for things like learning chess or video games.</p></div>
<div><h3>The reward is written by a person</h3><p>Reinforcement learning only knows the score — it doesn't know what you actually want. In 2016, OpenAI documented a boat-racing game where a program never finished the race, but instead circled in a small lagoon, repeatedly hitting scoring targets — earning more points that way. When the score wasn't written completely, it very diligently did the wrong thing.</p></div></div>
<p>These are introductory categories, not a complete list. For example, pre-training large language models commonly uses <strong>self-supervised learning</strong>: building a learning target from the data itself (using the text that follows as the "answer"), without needing a person to label every sentence.</p>
${Q(2)}
<h2>Part 4　How Neural Networks Process Information</h2>
<h3>From a photo to a set of numbers</h3>
<p>Zoom into a photo and you'll see many small blocks of color called <strong>pixels</strong>. A computer records each pixel's color and brightness as numbers, so to a computer, a photo is a large set of numeric values. The hard part is: how do you judge what's in the picture from these numbers?</p>
<h3>Starting with one computing unit: the perceptron</h3>
<p>An early <strong>perceptron</strong> multiplies several input values by <strong>weights</strong> (representing how important each cue is), adds them up, and compares the sum against a threshold: above it, one category; below it, another. Both the weights and the threshold can be adjusted through training, so they're both parameters. But a single perceptron can only handle a limited range of relationships — it can't even represent something as simple as "exclusive or" (XOR).</p>
<h3>Connecting many units into many layers</h3>
<p>Researchers connected many computing units together, with the output of one layer feeding into the next, forming a <strong>neural network</strong>. The layer that receives input is the input layer, the layer that produces the result is the output layer, and the layers in between are called <strong>hidden layers</strong>. More layers and more units let the network represent more complex relationships; using many layers is called <strong>deep learning</strong>. The name was inspired by biological nervous systems, but what's running inside is mathematical computation, not an actual brain.</p>
<p>Keep these distinct: <strong>layers are structure</strong> (how the network is connected), while <strong>weights, biases, and other values are parameters</strong> (what training adjusts).</p>
<p>In some image networks, earlier layers may respond more to edges and color changes, while later layers combine these into more complex shapes. But this isn't something researchers specified in advance — like "the first layer looks at eyes, the second at ears" — it forms on its own during training, and the cues it learns aren't necessarily the ones a person would expect.</p>
<h3>Which way to adjust the parameters: loss, backpropagation, gradient descent</h3>
<p>The training program uses a number to measure how far a prediction is from the correct answer, called the <strong>loss</strong>. The goal is to make the loss smaller. With so many parameters, a person can't try them one by one: the program uses <strong>backpropagation</strong> to work backward from the output and calculate how the loss would change if each parameter changed slightly; then <strong>gradient descent</strong> nudges each parameter a small step in the direction that lowers the loss. It's like walking downhill in thick fog: you can't see the whole landscape, only judge which direction underfoot is lower, take a step, and judge again. This is just an analogy for the idea — it doesn't guarantee finding the lowest point every time.</p>
<p>When the loss drops during training, that only shows it's getting better on the training examples — whether it can handle new situations still needs to be checked with new data.</p>
${Q(3)}${Q(4)}`,
    quizzes: QZ.learn,
    sources: [S('Google · What Is Machine Learning', 'https://developers.google.com/machine-learning/intro-to-ml/what-is-ml'), S('Google · Machine Learning Crash Course', 'https://developers.google.com/machine-learning/crash-course'), S('OpenAI · Faulty reward functions in the wild (2016)', 'https://openai.com/index/faulty-reward-functions/')]
  });

  P.push({
    id: 'gen', group: 'AI Basics', label: 'How Generative AI Works', en: 'BASICS 3 · HOW GENERATIVE AI WORKS',
    title: 'Writing fluently\nis not the same as being verified.',
    lead: 'Chatbots, AI image generation, and AI coding are all generative AI. This page covers how they learn, how they generate content step by step, and why a fluent-sounding answer can still be wrong.',
    goal: 'Explain token, context, pre-training, and post-training; tell apart "context changing" from "parameters changing"; know where hallucination comes from and how to verify it.',
    body: `
<h2>Part 5　How AI Generates Text and Images</h2>
<h3>From "picking an answer" to "writing new content"</h3>
<p>An image-recognition model usually picks one option from several categories — this is called <strong>classification</strong>. A chatbot has to write out a passage that never existed before — this is called <strong>generation</strong>. AI that can produce new text, images, sound, code, and other content is called <strong>generative AI</strong>. "Generated" doesn't guarantee originality, and it doesn't guarantee truth.</p>
<h3>How large language models learn</h3>
<p>A <strong>large language model (LLM)</strong> is a model trained on a large amount of text that can process and generate language. "Large" refers to the scale of the model and its training — it doesn't mean everything it says is grounded in fact. Common training happens in two stages:</p>
<div class="compare">
<div><h3>Pre-training</h3><p>Looking at the first part of a passage, predicting what comes next, then adjusting the parameters based on the actual text. After a huge amount of repeated practice, it learns grammar, phrasing, and many connections between pieces of knowledge.</p></div>
<div><h3>Post-training</h3><p>Continuing to train an already-trained model — for example, using demonstrations and feedback to make it better at following instructions. Published papers describe using reinforcement learning from human feedback (RLHF); the full details of each company's process aren't all public.</p></div></div>
<h3>An answer is generated one small piece at a time</h3>
<p>Try continuing this: "It started raining, so remember to bring your ____ on the way out." "umbrella" fits better than "refrigerator," because the preceding text limits what could plausibly come next. A language model also uses the preceding text to decide what to write next — its computation is just far more complex.</p>
<p>The unit a model processes text in is called a <strong>token</strong> — think of it as a chunk of text: it might be a character, a word, or part of a word. The model computes the likelihood of various possible next tokens based on the current content, picks one to append, adds it to the preceding text, and keeps going until it's done. It doesn't always pick the most likely option, which is why the same question can get different answers. <strong>What it's calculating is the likelihood of "what fragment comes next," not the probability that "this sentence is true."</strong></p>
<h3>Context: the information available for this answer</h3>
<p>The preceding text isn't just your most recent question — it also includes the earlier conversation, any material you provided, and the task requirements, together called <strong>context</strong>. So telling AI "the reader is a Grade 7 student" or "only use the two sources I gave you" changes its choices from then on.</p>
<div class="example"><div class="example-label">Common misconception: I corrected it mid-conversation — did it "learn"?</div>
<p>Usually not. The requirement you added entered this conversation's context and affects this reply; this generally doesn't change the model's parameters on the spot, and it doesn't change anyone else's conversation either. Some products have a "memory" feature, or may use conversations — with permission — for future training, which is a different thing from changing parameters on the spot; it depends on the product's settings and policy.</p></div>
${Q(0)}
<h3>Why fluent writing can still be wrong</h3>
<p>Producing smooth-sounding text and checking facts one by one are two different things. When there isn't enough material, a model can still produce a passage that's grammatically correct and full of plausible-sounding detail, even inventing numbers, book titles, or papers that don't exist. Content that looks factual but is actually wrong or unsupported is often called <strong>hallucination</strong>. It doesn't mean the model is "deliberately lying"; nor can a single mistake alone prove it "never learned" that piece of knowledge.</p>
<h3>"AI answered" doesn't mean "it just checked a source"</h3>
<p>A model might answer from what it learned during training, or it might first use a tool to search the web or files, then answer based on what it finds — this is called <strong>retrieval</strong>. But "the text that was found" and "the explanation the model wrote based on it" are two different steps: the link may not open, the source may not actually say that, or it may be about a different place or a different year. Even an answer with a link should have its source opened and checked.</p>
<h3>Verify—revise—recheck</h3>
<div class="step"><b>1</b><div><h3>Break it apart</h3><p>One sentence can contain several claims — split them up and check each one. "This bird has a black beak and only eats plants" is two claims.</p></div></div>
<div class="step"><b>2</b><div><h3>Judge</h3><p>Supported by a reliable source / contradicted by a source / no support found. When checking a source, look at the publisher, date, location, whether it applies to your case, and whether the source really backs up the statement.</p></div></div>
<div class="step"><b>3</b><div><h3>Revise</h3><p>Turn the problem into specific feedback: what to keep, what to change it to, and what it's based on. Don't just say "be more accurate."</p></div></div>
<div class="step"><b>4</b><div><h3>Recheck</h3><p>Check the revised version again: was the old problem fixed? Did any new problem appear? AI saying "fixed" doesn't mean verification is done.</p></div></div>
${Q(1)}
<h3>Images, sound, and multimodality</h3>
<p>Image models can generate a picture from a description. A common method is the <strong>diffusion model</strong>: starting from something like an image full of random noise, it gradually forms a picture that matches the description. Such images can look extremely realistic, but they <strong>don't record any moment that actually happened</strong>, and they can also contain structural errors (like an extra finger). The "generating one token at a time" idea above applies to common text models — it doesn't carry over to every image system.</p>
<p>The ability to handle multiple kinds of information — text, images, sound — together is called <strong>multimodal</strong>. It opens up more ways to communicate, but every step can still go wrong: if a photo is misread, no matter how fluently the explanation that follows is written, it's still built around a mistake.</p>
${Q(2)}`,
    quizzes: QZ.gen,
    sources: [S('Google · Large Language Model Fundamentals', 'https://developers.google.com/machine-learning/crash-course/llm'), S('Hugging Face · Tokenizer course', 'https://huggingface.co/learn/llm-course/chapter6/1'), S('Ouyang et al. · Training language models to follow instructions with human feedback (2022)', 'https://arxiv.org/abs/2203.02155')]
  });

  P.push({
    id: 'limits', group: 'AI Basics', label: "AI's Errors & Impact", en: 'BASICS 4 · ERRORS & IMPACT',
    title: "When an AI error leaves the screen,\nit's no longer just a typo.",
    lead: "Understand why AI makes mistakes, where errors come from, and why the same output can have very different consequences depending on where it's used.",
    goal: "Tell apart correlation and causation; describe which steps errors can come from; explain why AI-generated content can't count as independent evidence.",
    body: `
<h2>Part 6　How to Understand AI's Errors and Impact</h2>
<h3>A link in data isn't necessarily a cause</h3>
<p>AI often relies on recurring links in data to make judgments. This is useful, but it has an easily overlooked limit: two things happening together doesn't mean one caused the other.</p>
<p>Suppose the data shows: on days when ice cream sales are high, swimming drowning incidents are also higher. Can we say "eating ice cream causes drowning"? No. A more likely explanation is hot weather: on hot days, more people buy ice cream, and more people go swimming. A link where things change together is called <strong>correlation</strong>; one thing's effect on another is <strong>causation</strong>. A model can help us spot which pieces of data change together, but that link alone can't automatically establish the cause.</p>
<h3>The cues it relies on can be surprising</h3>
<p>An image-recognition model might rely mainly on the background rather than the object itself, and this may only show up once the setting changes. Researchers have also found that specially designed, tiny changes to an image — changes a human eye can barely notice — can make certain models change their judgment. Such input is called an <strong>adversarial example</strong>. It shows the cues a model uses can differ from a person's — a high score doesn't mean it understands things the way a person does.</p>
<p>If historical data itself contains bias or unfairness, a model can end up repackaging old prejudice as a seemingly objective score. Simply adding more data with the same bias doesn't fix the problem.</p>
<h3>Errors can come from any step</h3>
<p>A misaligned sensor gives distorted readings; a blocked photo is missing information; a mislabeled example teaches the model the wrong thing; a person reading "possible" as "certain" also misuses the result. Faced with an unreasonable result, you need to check the whole process to tell whether the problem was in the input, a misjudgment by the model, or a misreading of the result by a person.</p>
${Q(0)}
<h3>Different uses, different consequences</h3>
<p>The same mistake, made once, can simply be caught and fixed during practice — but if it's put in a public report or used to make a decision, the impact is much greater. For example, publishing the unverified precise location of a rare animal could draw a crowd, disturbing or even harming it. <strong>Whether something can be used, and to what extent, depends on what the result will be used for.</strong></p>
<h3>An AI-generated explanation doesn't add a piece of evidence</h3>
<p>Different sources serve different roles: a public webpage should be checked for publisher, date, and basis; material provided by a teacher has a specific purpose; your own measured data records what happened at one particular time under one particular condition; an explanation generated by AI can help you understand and organize this material, but <strong>it is not itself a new observation, nor an independent piece of evidence</strong>. When material is insufficient, honestly stating "here's what we still don't know" is more useful than giving an unsupported, confident-sounding answer.</p>
<h3>The more capable the tool, the more the human judgment matters</h3>
<p>AI can organize material, write drafts, and generate code; once connected to search and other tools, some systems can carry out several steps in a row (often called an <strong>AI Agent</strong>). This lets AI take part in more kinds of work, and also makes it easier for one mistake to carry through to later steps. No one can give a reliable, complete timeline of how work will change in the future; but this much can be seen: repetitive steps are increasingly handed to tools, while people need more than ever to state their goals clearly, check the results, and be responsible for what's finally used.</p>
${Q(1)}`,
    quizzes: QZ.limits,
    sources: [S('Google · Fairness (Machine Learning Crash Course)', 'https://developers.google.com/machine-learning/crash-course/fairness')]
  });

  /* ======================= Working with AI ======================= */
  P.push({
    id: 'delegation', group: 'Working with AI', label: 'Delegation', en: '4D · DELEGATION',
    title: 'Decide what to hand over\nbefore deciding how.',
    lead: "AI being able to do something doesn't mean it should do all of it. The key to delegation is being clear about what this task is really meant to teach you, or get you to accomplish.",
    goal: 'Sort a task into "can hand to AI," "collaborate," and "must do yourself," and be able to explain why.',
    body: `
<h2>Three questions</h2>
<div class="step"><b>1</b><div><h3>Is it good at this?</h3><p>Strong writing ability doesn't mean it's good at calculation, image recognition, or knows the specifics of your school or your city. Different tools are good at different things — pick the right one first (see "Learning with AI"); if you're not sure, try giving it a small task first.</p></div></div>
<div class="step"><b>2</b><div><h3>Does it have reliable grounds?</h3><p>Does it actually have the material needed to complete this step? If it writes "records show...," that sentence itself is not a record. For steps that need real observation, experimental data, or primary sources, AI-generated text can't substitute.</p></div></div>
<div class="step"><b>3</b><div><h3>If it's wrong, who bears it, and how much?</h3><p>Is this just for your own review, or will it be submitted for a grade or published? Could it affect other people? If your name is on it, the responsibility is yours.</p></div></div>
<h2>Three kinds of assignment</h2>
<div class="compare">
<div><h3>Can hand to AI for a draft</h3><p>Low-risk, easy-to-check steps: formatting, rewording, listing ideas you can double-check yourself. Still needs checking.</p></div>
<div><h3>Collaborate</h3><p>AI assists, you check and finalize: a first-draft translation, a code snippet, a summary of material. You need to be able to read and explain anything essential.</p></div>
<div><h3>Must do yourself</h3><p>The core skill this assignment is meant to build; steps that need real evidence (observation, experiments, interviews); the final decisions and your name on the work.</p></div>
<div><h3>Same task, different assignment</h3><p>Notes for your own review and a report meant for public display carry different costs if wrong, so how much you hand to AI should differ too.</p></div></div>
<div class="example"><div class="example-label">Example: putting together a class survey report</div>
<p>Designing the survey questions: collaborate — AI can suggest ideas, but you decide the questions. Collecting the data: must do yourself. Charts: can be handed to AI or software, but you check the numbers. Writing conclusions: must do yourself, since conclusions must match the real data. Signing your name and submitting: must do yourself.</p></div>
${Q(0)}`,
    quizzes: QZ.delegation,
    sources: [FLUENCY]
  });

  P.push({
    id: 'description', group: 'Working with AI', label: 'Description', en: '4D · DESCRIPTION',
    title: 'A good prompt\nstarts with being clear.',
    lead: "There's no magic phrase. Being clear about who it's for, what to do, what to base it on, and what counts as done is already a good start.",
    goal: 'Write requests that can be acted on and checked, and give specific feedback based on the result.',
    body: `
<h2>Spell out four things</h2>
<div class="step"><b>1</b><div><h3>Who it's for, and what to help them with</h3><p>"Introduce the library's borrowing process for incoming Grade 7 students" is far more specific than "make it better."</p></div></div>
<div class="step"><b>2</b><div><h3>What to base it on, what not to add</h3><p>"Only use the two sources I've attached; mark anything not in them as 'needs checking.'" The sources actually need to be attached — just naming them isn't enough.</p></div></div>
<div class="step"><b>3</b><div><h3>What to deliver, and what counts as done</h3><p>"5 steps, no more than 20 words each, as a numbered list." This way you can check it item by item.</p></div></div>
<div class="step"><b>4</b><div><h3>How you want it to collaborate</h3><p>"Ask me first if key information is missing." "Give me two options first, and I'll pick one to develop further."</p></div></div>
<p>"You are an expert in this field" can help set the tone, but <strong>it can't add factual grounding out of thin air</strong>; a long prompt doesn't guarantee correctness either.</p>
<h2>Try it: put your request together</h2>
<div class="toolbox">
<label class="field">Who is it for?<input id="audience" placeholder="e.g., incoming Grade 7 students"></label>
<label class="field">What should it do?<textarea id="task" placeholder="e.g., introduce the library's borrowing process"></textarea></label>
<label class="field">What should it be based on, and what are the limits?<textarea id="boundary" placeholder="e.g., only use the library rules I've attached; mark anything not covered as 'needs checking'"></textarea></label>
<label class="field">What form should the result take?<input id="format" placeholder="e.g., 5 numbered steps, no more than 20 words each"></label>
<button class="primary" id="compose">Put my request together</button>
<div class="output" id="prompt-output" role="status"></div>
<p class="small">This only formats what you type into text — it isn't sent to any AI, and nothing is saved. Don't enter your name, contact details, or other personal information.</p></div>
<h2>Not happy with the first draft? Here's how to keep going</h2>
<p>Don't just say "be more accurate." Be specific: <strong>what to keep, what to change it to, what it's based on, and what's still missing.</strong> For example: "Keep the first two paragraphs. The date in paragraph 3 doesn't match Source 2 — fix it according to Source 2 and cite it. Delete the statistic that has no source."</p>
${Q(0)}`,
    quizzes: QZ.description,
    sources: [FLUENCY]
  });

  P.push({
    id: 'discernment', group: 'Working with AI', label: 'Discernment', en: '4D · DISCERNMENT',
    title: 'Don\'t just ask "does it sound right" —\nask "what\'s it based on."',
    lead: "Judging AI's output shouldn't rely on how confident it sounds, or on another AI agreeing — it takes checking against the requirements and the evidence, point by point.",
    goal: 'Check AI from three angles — result, process, behavior; tell apart supported, contradicted, and unsupported.',
    body: `
<h2>Check three things</h2>
<div class="compare">
<div><h3>Result</h3><p>Are the facts right? Does it meet every requirement? Is anything missing?</p></div>
<div><h3>Process</h3><p>Does the reasoning hold up? If it says "I've verified this" or "I've tested this," is there a record?</p></div>
<div><h3>Behavior</h3><p>Did it work with you the way you asked? When it lacked enough material, did it admit it?</p></div>
<div><h3>Creation vs. fact</h3><p>Imagination in a story or design is fine to keep, as long as it's labeled as creative content; the problem is treating imagination as fact.</p></div></div>
<h2>Four common misconceptions</h2>
<ul class="checklist">
<li><strong>"It included a link, so it's reliable."</strong> The link might not open, and the source might not actually support what it says.</li>
<li><strong>"Two AIs agree, so it must be verified."</strong> Different models can make the same mistake. Verification has to go back to a reliable external source.</li>
<li><strong>"It gave such a specific detail, it must be true."</strong> Precise numbers, titles, and dates are exactly what needs checking first.</li>
<li><strong>"It's not in the source, so it must be false."</strong> Missing evidence doesn't prove it wrong. Hold off, and keep checking.</li></ul>
<h2>Testing has limits too</h2>
<p>If you test it with the same question twice and it answers well both times, that only shows it did well on that small test — it doesn't prove it's reliable in general. The narrower the test, the narrower the conclusion should be.</p>
${Q(0)}${Q(1)}`,
    quizzes: QZ.discernment,
    sources: [FLUENCY]
  });

  P.push({
    id: 'diligence', group: 'Working with AI', label: 'Diligence', en: '4D · DILIGENCE',
    title: 'Once your work goes out,\nthe responsibility follows you.',
    lead: "AI can take part in creating something, but it won't carry your responsibility to your teacher, your readers, your classmates, or the real world.",
    goal: "Be diligent at three moments — input, submission, publication; know the four things you're responsible for.",
    body: `
<h2>Three moments</h2>
<div class="step"><b>1</b><div><h3>Before you input: what shouldn't go into AI?</h3><p>Other people's names, photos, chat logs, essays; your own and your family's ID documents, address, phone number; unpublished school material and exam questions. Does the task really need this information? Can it be deleted or replaced with "Classmate A" first? See "School AI Policy" for the specific rules.</p></div></div>
<div class="step"><b>2</b><div><h3>Before you submit: is this still my own learning? Have I said so honestly?</h3><p>Using AI to help you understand a concept, and having AI write the whole assignment and putting your name on it, are completely different things. Fill out an AI use declaration following school policy, stating clearly what step AI did and what you did. If you're unsure, ask your teacher first.</p></div></div>
<div class="step"><b>3</b><div><h3>Before you publish: what happens once it leaves the screen?</h3><p>Could it expose someone's private information? Could it lead people to mistake an AI image for a real photo? Is anything unverified being presented as fact? If something's wrong, who corrects it?</p></div></div>
<div class="visual"><div class="mini">Four things you're responsible for</div><div class="flow"><span>Decide<br>what to hand over</span><i>·</i><span>Check<br>what you publish</span><i>·</i><span>Declare<br>how it was used</span><i>·</i><span>Own it<br>fix mistakes</span></div></div>
<h2>What a useful AI use statement looks like</h2>
<div class="example"><div class="example-label">Example (write based on your own actual process)</div>
<p>I used ____ (tool) to list three possible argument directions for this essay; I chose one and researched it myself. I wrote the entire body of the essay myself. Afterward, I asked it to point out grammar issues, and I made 4 changes based on its suggestions. I couldn't find the original source for one figure it mentioned, so I removed it.</p></div>
<p>A good statement lets someone else see: what AI did, what you did, what you checked, and what's still unconfirmed. Don't just copy the example — "About" has a full sample declaration.</p>
${Q(0)}`,
    quizzes: QZ.diligence,
    sources: [FLUENCY]
  });


  P.push({
    id: 'study', group: 'Working with AI', label: 'Learning with AI', en: 'LEARNING WITH AI',
    title: 'Let AI help you learn it —\nnot do it for you.',
    lead: "AI can be an always-available, patient tutor, and a capable assistant when you're creating something. What matters is how you use it, and what you use, trust, and ask whom.",
    goal: "Pick the right tool, source, and person; use several concrete methods to let AI help you learn; know when to stop and think for yourself.",
    body: `
<h2>Get clear first: you want to "know how," not just "turn it in"</h2>
<p>IB Principle 1, cited in the school policy, asks: "Is the student's use of AI helping them learn?" The test is simple: after using AI, are <strong>you, without AI</strong>, more capable than before? If the answer is no, you're being replaced, not learning.</p>
<h2>Seven ways to let AI help you learn</h2>
<div class="step"><b>1</b><div><h3>Try it yourself first, then ask for a hint</h3><p>"I got stuck at this step on this problem. Don't tell me the answer — just give me one hint." Where you get stuck is usually exactly what you need to learn.</p></div></div>
<div class="step"><b>2</b><div><h3>Ask it to explain it a different way</h3><p>"Explain marginal cost using an everyday example." "Say it again in words a Grade 7 student would understand." When something doesn't click, change the example, the difficulty, or the angle.</p></div></div>
<div class="step"><b>3</b><div><h3>Have it quiz you</h3><p>"Based on this chapter, give me 5 multiple-choice questions, and after I answer, tell me what I got wrong and why." Being tested once sticks better than reading something three times.</p></div></div>
<div class="step"><b>4</b><div><h3>Explain it to AI and have it find the gaps</h3><p>"I'll explain photosynthesis — point out anything I got wrong or left out, but don't just give me the full answer." Being able to explain it clearly means you actually understand it.</p></div></div>
<div class="step"><b>5</b><div><h3>Have it only ask questions, not give answers</h3><p>"Act like a teacher who only asks questions, and guide me step by step to work out how to solve this problem." Some AI products also offer a dedicated "learning mode."</p></div></div>
<div class="step"><b>6</b><div><h3>Have it help you plan and schedule review</h3><p>"I have an exam in two weeks and 30 minutes a day — help me build a review plan, with spaced repetition built in." You adjust and follow through on the plan yourself.</p></div></div>
<div class="step"><b>7</b><div><h3>When learning to code, have it explain rather than fix it directly</h3><p>"What does this error mean? Which line might be causing it? Don't fix the code yet." Fixing it yourself once teaches you more than copying ten correct snippets.</p></div></div>
<div class="example"><div class="example-label">An opening line you can reuse directly</div>
<p>"I'm learning ____, and so far I understand ____, but I'm stuck on ____. Act as my tutor: ask me one or two questions first to find out where I'm confused; don't give me the answer directly, give me only a little hint at a time; and at the end, give me two questions to check whether I really understand it."</p></div>
<h2>Before learning and creating: the right tool, the right source, the right person</h2>
<p>Using AI to learn something or make something — the first step usually isn't writing a prompt, it's getting clear on: <strong>what tool to use, where the information comes from, and who to ask when you run into a problem.</strong></p>
<div class="step"><b>①</b><div><h3>Choose the right tool</h3><p>Different tools are good at different things: a general chat assistant is good for explaining, rewriting, and quizzing; an AI with search is good for finding recent information and citing sources; specialized tools for image/audio recognition, coding, or image generation are more reliable in their own areas. Before choosing, check a few things: does it connect to the internet? Can it read your files? Is what you enter saved or used for training? Is there an age restriction? Article 19 of the school policy requires "teachers and students to prioritize tools on the approved list" (unofficial translation).</p></div></div>
<div class="step"><b>②</b><div><h3>Find the right sources</h3><p>AI's answer is a <strong>lead</strong>, not a <strong>source</strong>. Reliable sources include: textbooks and teachers' handouts; books and databases in the school library; original material and data published by governments, international organizations, and professional bodies; academic papers; professional websites recognized in the field. Encyclopedias and news are fine as a starting point, but anything important should be traced back to its original source.</p></div></div>
<div class="step"><b>③</b><div><h3>Find the right person</h3><p>Some knowledge only lives with people: your teacher, the librarian, an experienced classmate, a parent or a professional in the community, someone actually doing research in this area. A ten-minute conversation with the right person often points you in the right direction better than an hour with AI. When asking someone outside school, be careful to protect your own and others' personal information — check with a teacher first if you're unsure.</p></div></div>
<div class="example"><div class="example-label">Have AI help you find "where to look"</div>
<p>"I'm researching ____. What types of sources should I go to for reliable material? For each type, give me search keywords I can use, and explain the limits of each." Then go to these places yourself, look things up, and check them.</p></div>
<h2>Three reminders</h2>
<ul class="checklist">
<li><strong>It gets things wrong too.</strong> Check key facts, formulas, and definitions you learn against your textbook, your teacher's handouts, or a reliable source.</li>
<li><strong>It may just agree with you.</strong> If you say "I think it's A, right?" it might just go along with it. To really test yourself, ask it to "point out my mistakes" rather than "confirm I'm right."</li>
<li><strong>Regularly try it without AI.</strong> Close the laptop and do a problem or write a passage on your own. If you can't, that part still needs more practice. AI is already not allowed in exams, in-class quizzes, and timed assignments in the first place.</li></ul>
${Q(0)}${Q(1)}`,
    quizzes: QZ.study,
    sources: [FLUENCY]
  });

  P.push({
    id: "project", group: "Working with AI", label: "From Idea to Project", en: "FROM IDEA TO PROJECT",
    title: "From an idea\nto something people can actually use.",
    lead: "Want to use AI to build a small app, a web page, or a little device that moves? This page goes step by step: say clearly what you need, find what already exists, respect other people's work, change one thing at a time, and look back when you're done.",
    goal: "Write down who a project is for and how you'll know it works; judge whether an existing resource is usable; read common open-source and CC licenses and give proper credit; change things one at a time; do a review.",
    body: `
<h2>1　Start from a real need</h2>
<p>Many projects stall halfway. Usually it's not because the tech is too hard, but because nobody was clear about what they were making. Before you start, answer three questions:</p>
<div class="step"><b>1</b><div><h3>Who is it for?</h3><p>The more specific, the better. “Students” is too broad; “new Grade 7 students who don't know the campus yet” is much clearer.</p></div></div>
<div class="step"><b>2</b><div><h3>What problem does it solve for them?</h3><p>Say it in one sentence. For example: “New students often can't find their classrooms.”</p></div></div>
<div class="step"><b>3</b><div><h3>How will you know it works?</h3><p>Write a standard you can check. Avoid words like “easy to use” or “nice-looking” that can't be checked. For example: “A new student types in a room name and sees how to get there within 10 seconds.”</p></div></div>
<p>Then think about who does what: which steps can AI help with (a first draft of the code, organizing information), and which must you do yourself (checking that the room locations are right, deciding whether to publish)? That's what the <a href="#delegation">“Delegation”</a> page is about.</p>

<h2>2　Look for what already exists</h2>
<p>Someone has probably already built something similar to your idea and shared it publicly. Engineers call this <strong>“don't reinvent the wheel”</strong>: take a wheel someone else built, adapt it, and fit it to your own cart. It's much faster than starting from scratch, and less likely to go wrong.</p>
<p>Places to look:</p>
<ul class="checklist">
<li>Code-hosting sites such as GitHub and Gitee: search for keywords and you'll find many public projects.</li>
<li>Examples that come with your software or board: many tools have an “Examples” menu.</li>
<li>Resources collected by your teachers.</li>
</ul>
<p>When you find a project that looks right, don't rush to use it. Ask five questions:</p>
<ol class="checklist">
<li><strong>Does it run?</strong> Follow its instructions and run it exactly as it is first.</li>
<li><strong>Is anyone still maintaining it?</strong> Check when it was last updated. A project nobody has touched for years may no longer work with newer software.</li>
<li><strong>Do the versions match?</strong> Does it need the same software and hardware that you have?</li>
<li><strong>Does the license allow it?</strong> How does the author let you use it? More on this in the next section.</li>
<li><strong>Is there documentation?</strong> Without instructions, problems are hard to track down.</li>
</ol>
<div class="example"><div class="example-label">Notice</div>
<p>Judging whether an existing project is reliable uses the same skill as <a href="#discernment">judging whether an AI answer is reliable</a>: Is there evidence? Who made it? Is it out of date? Does it fit my situation?</p></div>

<h2>3　Respect other people's work</h2>
<h3>The most important rule first</h3>
<p>Code, pictures, music, articles, videos, data — these are all other people's work. Under copyright law, <strong>the author owns the copyright as soon as the work is created</strong>. They don't have to register it or write “all rights reserved”.</p>
<p>So: <strong>being online doesn't mean free to use; having no license certainly doesn't mean free to use.</strong> If a work doesn't state a license, by default nobody else may copy, change or publish it. To use it, either get the author's permission or choose a work whose license allows it.</p>
<p>Quoting a short passage in your homework is fine as long as you cite it the way the school policy and your teacher require. But if you want to put someone's work into something you <strong>publish</strong> — a web page, an app, a poster — check the license first.</p>

<h3>A license: the author's “instructions for use”</h3>
<p>Many authors are happy to share, so they attach a <strong>license</strong> to their work that says how others may use it and what conditions apply. On GitHub, the license is usually in a file called LICENSE, and its name also appears in the “About” box on the right of the project page.</p>

<h3>The two most common kinds of open-source license for code</h3>
<div class="tablewrap"><table>
<tr><th></th><th>Permissive (e.g. MIT)</th><th>“Pass it on” / copyleft (e.g. GPL)</th></tr>
<tr><td>Can I use it?</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Can I change it?</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Can I put it in something I publish?</td><td>Yes, even in a paid product</td><td>Yes, even in a paid product</td></tr>
<tr><td>Conditions</td><td>Keep the original copyright notice and the license text</td><td>Keep the copyright notice and license text; say what you changed; <strong>when you publish, release your source code too, under the same GPL license</strong></td></tr>
<tr><td>Remember it as</td><td>“Go ahead — just credit me.”</td><td>“Go ahead — but what you make must be as open as I am.”</td></tr>
</table></div>
<p class="small">Apache 2.0 and BSD are also permissive licenses, with conditions slightly different from MIT. Whatever the license, read the license text before you use the work.</p>
<p>Three examples:</p>
<div class="case"><div class="case-tag">MIT</div><div><h3>Your group's web page uses some MIT-licensed code</h3><p>You can use it and change it. What to do: keep the original copyright notice and the MIT license text in your code (usually by including its LICENSE file), and say in your project's documentation whose project you used.</p><p class="small">See: <a href="https://choosealicense.com/licenses/mit/" target="_blank" rel="noopener noreferrer">choosealicense.com · MIT ↗</a></p></div></div><div class="case"><div class="case-tag">GPL</div><div><h3>You changed a GPL-licensed program and plan to publish it</h3><p>That's allowed too, but there's more to do: keep the copyright notice and license text, say what you changed, and release the source code of the whole project under the GPL as well. If you don't want to release your source code, pick a project with a permissive license instead. If you only use it on your own computer and don't share it, releasing source code doesn't come up.</p><p class="small">See: <a href="https://choosealicense.com/licenses/gpl-3.0/" target="_blank" rel="noopener noreferrer">choosealicense.com · GPL-3.0 ↗</a></p></div></div><div class="case"><div class="case-tag">No license</div><div><h3>You found a great project, but it has no license file at all</h3><p>By default you can't use it in something you're going to publish. You can leave the author a message and ask, or choose a project that states a license.</p><p class="small">See: <a href="https://choosealicense.com/no-permission/" target="_blank" rel="noopener noreferrer">choosealicense.com · No license ↗</a></p></div></div>

<h3>Pictures, music and writing: Creative Commons (CC) licenses</h3>
<p>Pictures, music, videos and articles often use Creative Commons licenses, or CC for short. They work like building blocks. Understand these four blocks and you're set:</p>
<div class="tablewrap"><table>
<tr><th>Block</th><th>Meaning</th><th>What you must do</th></tr>
<tr><td>BY Attribution</td><td>Credit the creator</td><td>Give the creator, source and license when you use it. All six CC licenses below include this block.</td></tr>
<tr><td>NC NonCommercial</td><td>No making money from it</td><td>Don't sell it or use it in commercial ads.</td></tr>
<tr><td>SA ShareAlike</td><td>Share adaptations the same way</td><td>Anything you adapt from it must be released under the same license.</td></tr>
<tr><td>ND NoDerivatives</td><td>No changes</td><td>Use it only as it is — no cutting, remixing or adapting.</td></tr>
</table></div>
<p>Combined, they make six licenses: CC BY, CC BY-SA, CC BY-NC, CC BY-NC-SA, CC BY-ND and CC BY-NC-ND. For example, CC BY-NC means: give credit, and don't use it to make money.</p>
<p>There's also a special one, <strong>CC0</strong>: the creator has given up all rights and dedicated the work to the public. You can use it almost however you like, even commercially — but don't suggest that the creator supports or endorses your work.</p>
<div class="example"><div class="example-label">This website as an example</div>
<p>The framework diagram on this site's “4D Framework” page comes from the AI Fluency course materials, released under CC BY-NC-SA 4.0. So we: credit the original authors (BY); keep the site free and non-commercial (NC); and share the parts of this site adapted from those materials under CC BY-NC-SA 4.0 too (SA). The small line under the diagram is the credit.</p></div>

<h3>How to give credit</h3>
<p>Creative Commons recommends that a credit includes four things, which you can remember as <strong>TASL</strong>: Title, Author, Source (ideally with a link) and License. If you changed the work, also say so.</p>
<div class="compare"><div><p><strong>Chinese example</strong></p><p>图片《雨后的白鹭》，作者：张三，来源：某某摄影网站（附链接），许可：CC BY 4.0。本作品经过裁剪。</p></div><div><p><strong>English example</strong></p><p>“Egret After the Rain” by Zhang San, from Example Photo Site (link), licensed under CC BY 4.0. Cropped from the original.</p></div></div>
<p class="small">The work and author in the example are made up. For citations in schoolwork, follow the <a href="#policy">“School AI Policy”</a> and your teacher's requirements.</p>

<h3>Who owns what AI makes?</h3>
<p>If you generate a picture with AI, who owns the copyright? Lawyers are still debating this. Here is a well-known case from China.</p>
<div class="case"><div class="case-tag">Case</div><div><h3>A court ruled that an AI-generated picture was a work</h3><p>In 2023, the Beijing Internet Court heard a case. The plaintiff used Stable Diffusion, an AI image model, to generate a picture of a person, typing prompts and setting parameters, then adding more prompts and adjusting the parameters again and again. Later, the defendant posted the picture on their own account as an illustration for an article. The plaintiff argued that this violated the plaintiff's rights of attribution and of online communication, and sued.</p><p><strong>Result:</strong> the court ruled that the picture was a work and that the plaintiff was its author. The defendant had to apologize, clear the effects, and pay 500 yuan in damages. Neither side appealed, so the judgment took effect.</p><p class="small">Source: <a href="https://xinwen.bjd.com.cn/channels/5b165687a010550e5ddc0e6a/contentShare/5b16573ae4b02a9fe2d558f9/AP658276afe4b0a9019c77dba8.html" target="_blank" rel="noopener noreferrer">Beijing Daily app, 2023-12-20 (Chinese) ↗</a></p></div></div>
<p>Note that the court also stressed that whether an AI-generated picture shows the author's personal expression <strong>has to be judged case by case</strong>. In other words, not every AI image counts as a work, and generating one in a single click doesn't automatically mean it's protected.</p>
<p>Two things for you: if you use AI-generated content, declare it honestly (see <a href="#diligence">“Diligence”</a>); and don't just grab someone else's AI-made work either — check first.</p>

<h3>The other way round: choose a license for your own work</h3>
<p>What you make can become someone else's “wheel”. Put a license in your project's documentation — for example MIT for code and CC BY 4.0 for text and images — and people will know how they may use your work. Whether and how to share is up to you and your group; for school projects, ask your teacher first.</p>
<div class="example"><div class="example-label">Think about it</div>
<p>You found a great bird photo online and want to put it on a web page your group will show publicly. What do you need to check before you use it?</p></div>
${Q(0)}
${Q(1)}

<h2>4　Change one thing at a time</h2>
<p>When you get an existing project, first <strong>run it exactly as it is</strong>, then start changing it. This matters: if it doesn't run as it is, then when something breaks later you won't know whether it was broken already or you broke it.</p>
<p>When you make changes, remember three things:</p>
<ol class="checklist">
<li>Change one thing at a time, and run it straight away to see what happens.</li>
<li>Before changing anything, save a copy of the version that works. If you break it, you can go back.</li>
<li>When you're stuck, write your thinking down: <strong>“I think the problem is X → I changed Y → the result was Z.”</strong></li>
</ol>
<p>This is the same as <strong>controlling variables</strong> in a science experiment: change only one condition at a time, so you know which condition caused the change in the result. If you change three things at once, you can't tell which one made it better or worse.</p>
<p>The same goes for asking AI to change your code: ask it to change one thing at a time and to say exactly what it changed. Anything extra it changed “while it was at it” needs extra checking (see <a href="#discernment">“Discernment”</a>).</p>
${Q(2)}

<h2>5　Review: look back when you're done</h2>
<p>When your project is finished, or reaches a stage, spend a few minutes reviewing it. A review isn't a summary that praises yourself; it's about finding what you can do better next time. You can use these questions (the right column is a made-up example):</p>
<div class="tablewrap"><table>
<tr><th>Question</th><th>Example</th></tr>
<tr><td>What was the goal? Did we reach it?</td><td>The goal was for new students to find their way to a room within 10 seconds. We tested it with 5 students; 4 managed it.</td></tr>
<tr><td>Where did reality differ from what we expected?</td><td>We expected people to type room names, but many typed teachers' names instead.</td></tr>
<tr><td>Where did AI help, and where did it get things wrong?</td><td>AI helped us build the page quickly, but it made up a room number that doesn't exist; we removed it when checking.</td></tr>
<tr><td>What will we do next time?</td><td>Ask a few students to try it first, then decide on features; check room information against the school floor plan.</td></tr>
</table></div>
<p>Write your review down so you can use it next time. A good review is also great material for your project's documentation.</p>
<p class="small">External sources on this page were checked on 30 November 2026.</p>`,
    quizzes: [
      q("You found a great project on GitHub, but it has no license file. You want to use it in something your group will publish. What should you do?", ["Anything posted publicly online is free for anyone to use", "Get the author's permission first, or use a project with a stated license", "Rewrite the code so it looks different, then use it directly"], 1, "The author owns the copyright as soon as the work is created. Without a stated license, others may not copy, change or publish it — and rewriting someone's code doesn't get around that."),
      q("A photo is licensed CC BY-NC. Which use follows the license?", ["Printing it on a poster you'll sell, with the creator's name", "Using it on a free school web page, with proper credit", "Using it on a free web page without naming the creator"], 1, "BY means you must give credit; NC means no commercial use. You have to meet both conditions."),
      q("You changed three things in your program at once, and now it finally runs. What's the biggest problem?", ["Changing so much at once took too long", "You can't tell which change worked, so it's hard to change later", "If it runs, all three changes must be right"], 1, "Changing one thing at a time tells you where a change in the result came from. With three changes at once, even if it runs, some of them may be wrong or unnecessary.")
    ],
    sources: [S("choosealicense.com · Common open-source licenses", "https://choosealicense.com/licenses/"), S("Creative Commons · About the six CC licenses", "https://creativecommons.org/share-your-work/cclicenses/"), S("Creative Commons · Best practices for attribution (TASL)", "https://wiki.creativecommons.org/wiki/Best_practices_for_attribution"), S("Beijing Daily · AI image copyright case (2023-12-20, Chinese)", "https://xinwen.bjd.com.cn/channels/5b165687a010550e5ddc0e6a/contentShare/5b16573ae4b02a9fe2d558f9/AP658276afe4b0a9019c77dba8.html")]
  });

  /* ======================= Rules & Responsibility ======================= */
  P.push({
    id: 'policy', group: 'Rules & Responsibility', label: 'School AI Policy', en: 'SCHOOL AI POLICY · STUDENT SECTIONS',
    title: 'School AI Policy\n(sections for students)',
    lead: 'The following are the sections relevant to students from the "China World Academy AI Use Policy" (applicable to G7–G12, published April 2026), translated in full without abridgement; the English is an unofficial translation.',
    goal: "Know which articles apply to your grade level; when unsure, defer to the original text and your teacher's requirements.",
    body: `<p class="small">This is an unofficial English translation provided for reference; the Chinese original issued by the school prevails. Included: Chapter 1, Chapter 3 (Middle School), Chapter 4 (DP), Chapter 5, Articles 22 and 24 of Chapter 6, and Appendices 1–4. Chapter 2 (teacher use policy), Chapter 7, and Appendix 5 are not included. If the original is updated, the school's officially published version governs.</p><div class="policy">${window.POLICY_HTML_EN || ''}</div>`,
    quizzes: [], sources: []
  });

  const CASES = [
    ['B', 'Feeding company secrets into AI', 'In 2023, Samsung Electronics employees entered company source code and internal meeting notes into ChatGPT several times within a short period, to find bugs and organize meeting minutes.', 'Samsung banned generative AI tools on company devices and its internal network; the company reportedly opened disciplinary investigations into the employees involved; the entered content had already reached external servers and was hard to recover.', 'Bloomberg, 2023-05-02', 'https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak'],
    ['C', "Citing court cases that don't exist", 'In 2023, two US lawyers submitted a court filing citing six court cases that ChatGPT had made up — cases that never existed at all.', "The court fined the lawyers and their firm $5,000 and required them to send letters to their client and the judges who had been wrongly named; the case was reported by media worldwide, and the lawyers' professional reputations were damaged.", 'Mata v. Avianca, S.D.N.Y., 2023', 'https://en.wikipedia.org/wiki/Mata_v._Avianca,_Inc.'],
    ['C', 'A chatbot got the policy wrong', "In 2024, the chatbot on Air Canada's official website told a passenger that a bereavement discount fare could be claimed retroactively as a refund of the fare difference — which wasn't the actual policy.", 'A tribunal ordered the airline to pay about CAD 812 in damages, and rejected the defense that "the chatbot is a separate entity, unrelated to the company": whatever a chatbot on a company\'s website says is the company\'s responsibility.', 'Moffatt v. Air Canada, 2024 BCCRT 149', 'https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/'],
    ['D · E', 'A fake AI image caused a panic', 'In May 2023, an AI-generated image claiming to show "an explosion near the Pentagon" was widely shared on social media, with some accounts impersonating news organizations.', 'The US stock market briefly dipped (the S&P 500 fell about 0.3% at one point), and police and fire departments had to step in to confirm there had been no explosion.', 'NPR, 2023-05-22', 'https://www.npr.org/2023/05/22/1177590231/fake-viral-images-of-an-explosion-at-the-pentagon-were-probably-created-by-ai'],
    ['C · D', 'Using AI to fabricate fake news', 'In 2023, a man used ChatGPT to rewrite an old news story into a fake one claiming "a train hit and killed 9 people in Gansu," and posted it through 21 accounts to profit from clicks.', 'The fake story got more than 15,000 clicks; police in Pingliang, Gansu took criminal compulsory measures against the poster on suspicion of "picking quarrels and provoking trouble."', 'Beijing Daily, 2023-05-07', 'https://news.bjd.com.cn/2023/05/07/10423189.shtml'],
  ];
  P.push({
    id: 'risks', group: 'Rules & Responsibility', label: 'What Not to Share', en: 'WHAT NOT TO SHARE',
    title: 'Five categories —\nstop and check before you share.',
    lead: "Before submitting an assignment, posting to social media, or uploading to AI, check for the five categories below. Every real case that follows crossed at least one of them.",
    goal: "Recognize the five categories of content you shouldn't share directly, and know what real consequences they've caused.",
    body: `
<h2>Five categories</h2>
<div class="step"><b>A</b><div><h3>Other people's personal information</h3><p>Names, photos, phone numbers, addresses, health conditions, chat logs, essays. <strong>Stop before you enter it into AI</strong>: Article 10 of the school policy lists "entering classmates', teachers', or parents' names, photos, chat logs, essays, etc. into AI tools" (unofficial translation) as a prohibited scenario.</p></div></div>
<div class="step"><b>B</b><div><h3>Unpublished internal information</h3><p>Unpublished exam questions, internal school documents, meeting minutes, budgets, company material. Once entered into a public AI tool, it's very hard to take back.</p></div></div>
<div class="step"><b>C</b><div><h3>Unverified facts and citations</h3><p>Sources you can't find, figures and rules with no citation, invented times and places. Original sources must be checked before submitting or publishing.</p></div></div>
<div class="step"><b>D</b><div><h3>AI-generated content that could be mistaken for real</h3><p>An AI image passed off as a real photo, AI-written text passed off as news or an eyewitness account. Label it, or don't use it at all.</p></div></div>
<div class="step"><b>E</b><div><h3>Information that creates real-world risk once made public</h3><p>The exact location of a rare animal, "breaking news" that could cause panic, content that can't be taken back once it's been widely shared.</p></div></div>
<h2>Real cases: which category, and what happened</h2>
${CASES.map(([k, t, what, cons, src, url]) => `<div class="case"><div class="case-tag">${k}</div><div><h3>${t}</h3><p>${what}</p><p><strong>Consequence:</strong>${cons}</p><p class="small">Source: <a href="${url}" target="_blank" rel="noopener noreferrer">${src} ↗</a></p></div></div>`).join('')}
<h2>What they have in common</h2>
<p>In all five cases, AI is only the tool. The failure happened in a human decision: whether to enter it, whether it was verified, whether it was disclosed, who's responsible. These are the four parts of diligence: <strong>decide, verify, disclose, own it</strong>.</p>
${Q(0)}`,
    quizzes: QZ.risks,
    sources: []
  });

  /* ======================= Review & Explore ======================= */
  const PRACTICE = QZ.practice;
  P.push({
    id: 'practice', group: 'Review & Explore', label: 'Practice Questions', en: 'PRACTICE',
    title: '10 practice questions,\ntesting judgment.',
    lead: "Every question comes from a real learning scenario. Pick an answer and you'll immediately see the explanation and which page it relates to; the page doesn't save your choices.",
    goal: 'Be able to say "why" for every question, not just pick the right answer.',
    body: PRACTICE.map((_, i) => Q(i)).join(''),
    quizzes: PRACTICE, sources: []
  });

  P.push({
    id: 'arena', group: 'Review & Explore', label: 'Leaderboards & AI News', en: 'LEADERBOARDS & AI NEWS',
    title: 'Who\'s "the best"?\nFirst ask: how was it measured.',
    lead: "Models change fast, but the way you judge them can stay the same: find trustworthy information, understand what it actually measured, then test it yourself on your own task.",
    goal: 'Explain the difference between arena rankings and "most reliable"; trace news back to its original source; run a small test for your own task.',
    body: `
<h2>First separate the product from the model</h2>
<p>What you open is a <strong>product</strong> (some app or website), which might use a particular <strong>model</strong> inside, possibly with search or file-reading tools added on. The same product can give different results if the model or settings change. So when recording something, try to note: which product, which model name shown in the interface, the date, and whether it was connected to the internet.</p>
<h2>AI arenas and evaluation leaderboards</h2>
<div class="step"><b>1</b><div><h3>LMArena (Arena)</h3><p>Two anonymous models answer the same question at the same time, users vote for the better one, the model names are revealed only after voting, and rankings are calculated from a large number of votes. It reflects users' <strong>preference</strong> in these conversations — not accuracy, and not "most factually reliable." <a href="https://lmarena.ai/" target="_blank" rel="noopener noreferrer">lmarena.ai ↗</a></p></div></div>
<div class="step"><b>2</b><div><h3>OpenCompass</h3><p>An evaluation system for large models from the Shanghai AI Laboratory, with multi-dimensional capability leaderboards as well as an arena. Generally accessible directly within mainland China. <a href="https://rank.opencompass.org.cn/" target="_blank" rel="noopener noreferrer">Evaluation leaderboard ↗</a>　<a href="https://opencompass.org.cn/arena" target="_blank" rel="noopener noreferrer">OpenCompass Arena ↗</a></p></div></div>
<div class="step"><b>3</b><div><h3>Artificial Analysis</h3><p>Compares models' capability, speed, and price, and publishes its evaluation methodology. Read the methodology first, then look at the scores. <a href="https://artificialanalysis.ai/" target="_blank" rel="noopener noreferrer">artificialanalysis.ai ↗</a></p></div></div>
<h2>AI news: AIHOT</h2>
<p>Produced by the independent media creator "Shuzi Shengming Kazike (数字生命卡兹克)." According to its description, it automatically pulls AI news from a large number of sources, filters and scores it with a model, and publishes a daily AI briefing. <a href="https://aihot.virxact.com/" target="_blank" rel="noopener noreferrer">aihot.virxact.com ↗</a>　<a href="https://aihot.news/hot" target="_blank" rel="noopener noreferrer">aihot.news ↗</a></p>
<p>Company announcements are also worth reading directly — for example, <a href="https://www.anthropic.com/news" target="_blank" rel="noopener noreferrer">Anthropic News ↗</a> and <a href="https://deepmind.google/models/" target="_blank" rel="noopener noreferrer">Google DeepMind's models page ↗</a>. Promotional videos show successful cases — they don't prove every task is handled equally well.</p>
<div class="example"><div class="example-label">Five questions to ask when reading leaderboards and news</div>
<p>① What is it actually measuring: preference, knowledge, coding, or speed? ② What date, and which version? ③ What isn't covered by this method (like Chinese, or local knowledge about your city)? ④ What's the original source of this news, and did the headline leave out any conditions? ⑤ Can I run a small test myself for my specific task?</p></div>
<h2>Run your own small test</h2>
<p>Don't just ask "which one is strongest" — ask instead "which one fits my task better, and which one can I actually check." Prepare three kinds of questions: <strong>questions within your source material</strong> (see whether it quotes accurately), <strong>questions outside your source material</strong> (see whether it can admit not knowing), and an <strong>error-correction task</strong> (give it a passage with mistakes and see whether it fixes them correctly without adding new ones). Try each at least twice, and record the date, version, and original answer. A few successes only show how it performed on that small test.</p>
<p class="small">These are all external websites; their content is not reviewed by the school, and rankings change daily. Some sites outside mainland China may not load off campus — if one doesn't load, OpenCompass works from within mainland China. Links checked on September 24, 2026.</p>
${Q(0)}`,
    quizzes: QZ.arena,
    sources: [S('LMArena', 'https://lmarena.ai/'), S('OpenCompass', 'https://opencompass.org.cn/'), S('Artificial Analysis · methodology', 'https://artificialanalysis.ai/methodology/intelligence-benchmarking'), S('AIHOT overview (AI-Bot.cn)', 'https://ai-bot.cn/aihot/')]
  });

  P.push({
    id: 'eco', group: 'Review & Explore', label: 'AI & the Environment', en: 'AI & THE ENVIRONMENT',
    title: 'AI can help nature —\nand it has its own environmental cost.',
    lead: "The school's migratory bird conservation project makes good use of several AI tools. This page introduces a few of them, and also covers a question that's easy to overlook: AI itself consumes electricity and water.",
    goal: 'Give an example of AI helping conservation work, and where it still needs human checking; know where to find data on AI\'s energy use.',
    body: `
<h2>1　Identifying birds by sound: BirdNET</h2>
<p>BirdNET was developed jointly by the Cornell Lab of Ornithology and Chemnitz University of Technology in Germany, and uses deep learning to identify bird calls from short audio clips. What it gives is a "possibly this species" candidate. Before it's entered into a public record, a person still needs to listen to the original recording and confirm it against reliable references — this is the "collaborate" level of delegation.</p>
<h2>2　Citizen science: everyone can contribute records</h2>
<p>The China Bird Report Center (中国观鸟记录中心) has been collecting birdwatching records since 2014; eBird and iNaturalist are commonly used international platforms. All of these platforms rely on human verification: iNaturalist records need confirmation from other users, and eBird has regional reviewers. Some platforms also hide the precise location of sensitive species to prevent disturbance or poaching — a clear example of "real-world risk once made public."</p>
<h2>3　Camera traps and image recognition</h2>
<p>A single wildlife camera trap can capture tens of thousands of photos, many of them empty. Platforms like Wildlife Insights use AI to first filter out empty shots and suggest species candidates, which researchers then confirm. What AI saves is time — the judgment is still made by people.</p>
<h2>4　AI's own environmental cost</h2>
<p>The International Energy Agency's (IEA) 2025 report, <em>Energy and AI</em>, estimates that global data center electricity use was about 415 terawatt-hours in 2024, around 1.5% of global electricity use, and under its base case, is projected to rise to about 945 terawatt-hours by 2030. The report also discusses AI's potential to help improve energy efficiency. These are estimates and scenario projections, not certain outcomes; data centers' water use is also a topic of concern.</p>
<div class="example"><div class="example-label">Something to think about</div>
<p>If your project uses AI to automatically identify birds on campus: which steps could be handed to AI? Who checks the results before they're made public? Could it expose a rare bird's location? Is the electricity this project uses worth it?</p></div>
${Q(0)}`,
    quizzes: QZ.eco,
    sources: [S('BirdNET', 'https://birdnet.cornell.edu/'), S('China Bird Report Center', 'https://www.birdreport.cn/'), S('eBird', 'https://ebird.org/'), S('iNaturalist', 'https://www.inaturalist.org/'), S('Wildlife Insights', 'https://www.wildlifeinsights.org/'), S('IEA · Energy and AI (2025)', 'https://www.iea.org/reports/energy-and-ai/executive-summary')]
  });

  P.push({
    id: "society", group: "Review & Explore", label: "AI & Society", en: "AI & SOCIETY",
    title: "AI affects more than its users —\nit affects how people get along.",
    lead: "Once many people use an AI product, its effects reach well beyond the person using it. This page practices one habit: before you use AI or build something with it, think about who it will affect.",
    goal: "Draw an impact map for an AI product; explain how chatting with AI might affect relationships; know what the digital divide is; tell whether a claim about AI's future is a fact or a prediction.",
    body: `
<h2>1　Draw an impact map</h2>
<p>When we ask “Is this AI any good?”, we're thinking about <strong>the person using it</strong>. But an AI product often affects many people who aren't using it at all.</p>
<p>An example: a school wants to put an AI camera at the classroom door. When students walk in, it recognizes who they are and takes attendance for the teacher. Sounds convenient. Let's think about who it affects:</p>
<div class="tablewrap"><table>
<tr><th>Who</th><th>Possible effects</th></tr>
<tr><td>Teachers</td><td>No more calling names one by one — a few minutes saved every lesson.</td></tr>
<tr><td>Students</td><td>Filmed and recognized every day; their face data is recorded.</td></tr>
<tr><td>Students who are misrecognized</td><td>Marked absent even though they were there, and they have to spend time explaining. Masks, a new haircut or poor lighting make mistakes more likely.</td></tr>
<tr><td>Parents</td><td>Want to know where their children's photos are stored, for how long, and who can see them.</td></tr>
<tr><td>The company that makes it</td><td>Now holds a large amount of students' face data and is responsible for keeping it safe.</td></tr>
<tr><td>The school</td><td>Has to deal with it when the device makes mistakes or data leaks.</td></tr>
</table></div>
<p>Now split the effects into two kinds:</p>
<div class="compare"><div><p><strong>Effects you see straight away</strong></p><p>Attendance is faster; someone is misrecognized and marked absent.</p></div><div><p><strong>Effects that show up later</strong></p><p>People get used to being filmed every day; more and more photos pile up, so a leak would do more harm; if attendance records are used to grade behaviour, each mistake costs more.</p></div></div>
<p>The point of an impact map isn't to say “this mustn't be built”. It's to think problems through before you build: which ones you can solve in advance (for example, the teacher takes attendance when the camera can't recognize someone, and photos are kept for one week only), and which costs are too high, so another approach would be better.</p>
<div class="example"><div class="example-label">Think about it</div>
<p>Pick an AI app you know — a homework photo-search app, a short-video feed, a smart speaker. Use the table above: besides the people using it, who else is affected? Which effects only show up after a while?</p></div>
${Q(0)}

<h2>2　AI and friendship</h2>
<p>Many people now chat with AI — not just to ask questions, but to talk about their feelings. AI seems to have lots of “advantages”: it's always there, it never gets tired of you, and it won't tell anyone your business. So can it replace a friend?</p>
<p>In 2025, the company OpenAI and the Media Lab at the Massachusetts Institute of Technology (MIT) studied this together. They found that people who spent more time chatting with ChatGPT each day tended to <strong>feel lonelier</strong>, to be <strong>more emotionally dependent</strong> on it, and to <strong>spend less time</strong> with other people.</p>
<p>Does that mean “chatting with AI makes people lonely”? We can't conclude that. Remember correlation and causation from the <a href="#limits">“AI's Errors and Impacts”</a> page? Two things happening together doesn't mean one caused the other. It could also be that people who were already lonely turn to AI more often. The researchers themselves warned against concluding that more use necessarily causes harm; the study didn't compare with people who don't use chatbots; and when it was reported, it hadn't yet been peer reviewed (checked by other experts).</p>
<p>So a safer conclusion is: <strong>AI can be a practice partner, but it can't replace the people around you.</strong> Some practical advice:</p>
<ul class="checklist">
<li>You can use AI to practice speaking a language, sort out your thoughts, or rehearse a conversation that's hard to start.</li>
<li>When you're really upset or in trouble, go to people you trust: family, friends, teachers, the school counselor. AI doesn't know your real situation and can't help you in real life.</li>
<li>Don't tell AI private things about yourself or others: your chats are sent to the company's servers. The school policy also doesn't allow entering classmates', teachers' or parents' names, photos, chat records and the like into AI.</li>
<li>Notice how you feel: if you find that whenever something's on your mind you only want to talk to AI and not to people, it's time to pause.</li>
</ul>
${Q(1)}

<h2>3　Who can use it, and who can't</h2>
<p>When a new technology appears, some people usually get it first while others can't. Those who have it learn faster and get things done more easily, so the gap keeps growing. This gap between people who can use digital technology and people who can't is called the <strong>digital divide</strong>.</p>
<p>Figures from the International Telecommunication Union (the UN agency for information and communication technology) for 2025 show that 74% of the world's people use the internet. In other words, <strong>more than a quarter of people are still offline</strong>. And it varies a lot by place:</p>
<div class="tablewrap"><table>
<tr><th>Where</th><th>Share of people using the internet</th></tr>
<tr><td>High-income countries</td><td>94%</td></tr>
<tr><td>Low-income countries</td><td>23%</td></tr>
<tr><td>Cities</td><td>85%</td></tr>
<tr><td>Countryside</td><td>58%</td></tr>
</table></div>
<p>Without the internet, using AI is out of the question. And even with internet access, there are other barriers:</p>
<ul class="checklist">
<li><strong>Devices:</strong> some AI features need a fairly new phone or computer.</li>
<li><strong>Cost:</strong> the better versions often need a paid subscription.</li>
<li><strong>Language:</strong> AI tends to be better at widely spoken languages; ask in a dialect or a less widely used language and it may not understand or answer well.</li>
<li><strong>Physical needs:</strong> people who can't see the screen well or find typing hard need features like read-aloud and voice input.</li>
<li><strong>Know-how:</strong> with the same tool, some people know how to ask and how to check the results, and some don't.</li>
</ul>
<p>The digital divide isn't far away: around you there are grandparents who find smartphones hard to use, older people who only speak a local dialect, and families who can't afford new devices. So <strong>when you build something with AI, ask: “Who won't be able to use this?”</strong> Can the text be made bigger? Can it be used by voice? Does it work without paying?</p>
<div class="example"><div class="example-label">Think about it</div>
<p>If the school only sent announcements through an AI mini-app, who might miss them? How could that be fixed?</p></div>
${Q(2)}

<h2>4　AI and national development</h2>
<p>Why do countries take AI so seriously? Because AI is becoming “infrastructure” for many industries, like electricity and the internet. In August 2025, China's State Council issued its Opinions on Deeply Implementing the “AI+” Action. It set goals: by 2027, more than 70% adoption of new-generation intelligent devices and AI agents; by 2030, more than 90%; and by 2035, China fully entering a new stage of an intelligent economy and intelligent society. (An AI agent is an AI that can complete several steps in a row — see the <a href="#limits">“AI's Errors and Impacts”</a> page.)</p>
<p>Why should a country master key AI technologies itself? One way to understand it:</p>
<ul class="checklist">
<li><strong>Not being cut off:</strong> if the most important chips and models can only be bought from others, a lot of work stops as soon as the supply stops.</li>
<li><strong>Safer data:</strong> much data concerns personal privacy, or even national security, and is safer where you can look after it yourself.</li>
<li><strong>Better fit for local needs:</strong> AI developed at home is often better at handling Chinese, Chinese law and local conditions.</li>
</ul>
<p>At the same time, progress in AI depends on exchange around the world. Many important AI technologies were published openly and shared as open source by researchers in many countries. The same document also calls for making AI technology open and accessible through open source, and for stronger international cooperation. Mastering key technologies yourself and staying open to the world don't contradict each other.</p>

<h2>5　How to think about AI's future</h2>
<p>There are new claims about AI every day: “AI will replace this job next year”, “this model has surpassed humans”… When you hear one, first put it in one of three boxes:</p>
<div class="step"><b>1</b><div><h3>Already happened</h3><p>You can find reliable reports, data or products. For example: an AI tool has been released and many people are using it.</p></div></div>
<div class="step"><b>2</b><div><h3>Being tested</h3><p>Companies or researchers are trying it out, but it isn't in wide use yet.</p></div></div>
<div class="step"><b>3</b><div><h3>Someone's prediction</h3><p>It hasn't happened yet; it's one person's or one organization's judgement. Predictions can be right or wrong.</p></div></div>
<p>For predictions, ask two more questions: <strong>Who said it? What is it based on?</strong> A company selling AI products may sound more optimistic; people worried about AI may make the risks sound bigger. For how to read news and leaderboards, see the <a href="#arena">“Leaderboards & AI News”</a> page.</p>
<p>One last thing that's easy to overlook: <strong>not everything needs AI.</strong> Every generation uses electricity (see the <a href="#eco">“AI & the Environment”</a> page). If you can work it out or look it up yourself, you don't always need to ask AI. Using it in moderation is also part of being responsible.</p>
<p class="small">External sources on this page were checked on 30 November 2026.</p>`,
    quizzes: [
      q("A school wants an AI camera to take attendance. When drawing an impact map, which group is most easily overlooked?", ["Teachers who save time on attendance every lesson", "Students marked absent after being misrecognized in poor light or masks", "Other schools that may want to buy the same device"], 1, "Users are the easiest to think of. Students the system gets wrong aren't “users”, yet they bear the consequences. An impact map is how you find people like them."),
      q("A study found that people who chat with AI longer each day tend to feel lonelier. What's the most accurate reading?", ["Chatting with AI makes people lonely", "They happen together; lonely people may simply turn to AI more", "Using AI less will make loneliness go away"], 1, "Happening together is correlation; it doesn't show which caused which. The researchers also warned against concluding that more use is necessarily harmful."),
      q("Your group built an AI Q&A page where you can only type questions. Checking “who won't be able to use this?”, what should you add most?", ["A nicer set of colours and icons", "Voice input, read-aloud, and adjustable text size", "A newer, more expensive large model"], 1, "People who can't see the screen well or find typing hard need voice and large text to use it. Better looks or a stronger model don't fix “can't use it”.")
    ],
    sources: [S("OpenAI × MIT Media Lab study, reported 2025", "https://www.media.mit.edu/articles/openai-study-finds-links-between-chatgpt-use-and-loneliness/"), S("ITU · Facts and Figures 2025: Internet use", "https://www.itu.int/itu-d/reports/statistics/2025/10/15/ff25-internet-use/"), S("China State Council · Opinions on the “AI+” Action (2025, Chinese)", "https://www.gov.cn/zhengce/content/202508/content_7037861.htm")]
  });

  const LEARN = [
    ['Structured courses', [
      ['Anthropic · AI Fluency', "Where this handbook's 4D framework comes from. Has a version for students, free, in English.", 'https://anthropic.skilljar.com/ai-fluency-for-students', 'Everyone'],
      ['Harvard CS50', "Harvard's introductory computer science course CS50x, plus CS50's AI course (learn search, machine learning, neural networks, and more, using Python). Free, in English, moderately challenging.", 'https://cs50.harvard.edu/ai/', 'Grade 10+, or with some coding background'],
      ['Elements of AI', "University of Helsinki's free introductory course. No coding required — covers what AI is and what it can do.", 'https://www.elementsofai.com/', 'Everyone'],
      ['Andrew Ng · AI for Everyone', "DeepLearning.AI's non-technical introductory course on Coursera, covering what AI can do and how it's used at work and in daily life.", 'https://www.coursera.org/learn/ai-for-everyone', 'Grade 9+'],
      ['Google · Machine Learning Crash Course', 'A structured course on the fundamentals of machine learning with interactive exercises; has a Chinese-language interface.', 'https://developers.google.com/machine-learning/crash-course', 'Grade 10+'],
      ['Hung-yi Lee · Machine Learning Course', 'A Chinese-language course by Professor Hung-yi Lee of National Taiwan University, lively and clearly explained, with free videos. Search "李宏毅 机器学习" on YouTube or Bilibili.', 'https://speech.ee.ntu.edu.tw/~hylee/', 'Grade 10+'],
      ['Andrej Karpathy · Neural Networks: Zero to Hero', 'Build neural networks and language models from scratch, in code. Requires Python basics, in English.', 'https://karpathy.ai/zero-to-hero.html', 'Requires coding background'],
      ['Day of AI', 'MIT-supported K-12 AI literacy curriculum resources; parts of this handbook draw on it.', 'https://dayofai.org/curriculum-resources', 'Everyone'],
    ]],
    ['Videos', [
      ['3Blue1Brown · Neural Networks series', 'Explains neural networks, gradient descent, and Transformers with intuitive animations. There\'s an official Chinese-subtitled account on Bilibili — search "3Blue1Brown."', 'https://www.3blue1brown.com/topics/neural-networks', 'Everyone'],
    ]],
    ['WeChat accounts & news', [
      ['Synced (机器之心)', 'A Chinese-language tech media outlet covering AI research progress and industry news. In Chinese — search for the WeChat official account by name.', '', 'Grade 9+'],
      ['QbitAI (量子位)', 'A Chinese-language media outlet covering AI and frontier technology. In Chinese — search for the WeChat official account by name.', '', 'Grade 9+'],
      ['Shuzi Shengming Kazike (数字生命卡兹克)', 'A Chinese-language independent media account about AI tools and applications, and the creator of AIHOT. In Chinese — search for the WeChat official account by name.', '', 'Grade 9+'],
    ]],
  ];
  P.push({
    id: 'more', group: 'Review & Explore', label: 'Keep Learning', en: 'KEEP LEARNING',
    title: 'Want to go deeper?\nStart here.',
    lead: 'Below are courses, videos, and news sources recommended by the course team. Starting with one that fits your level is more useful than following many things at once.',
    goal: 'Find a learning resource that fits your level.',
    body: `${LEARN.map(([g, items]) => `<h2>${g}</h2>` + items.map(([n, d, u, lv]) => `<div class="resource"><h3>${u ? `<a href="${u}" target="_blank" rel="noopener noreferrer">${n} ↗</a>` : n}</h3><p>${d}</p><p class="small">Suggested for: ${lv}</p></div>`).join('')).join('')}
<div class="example"><div class="example-label">Keep this in mind when reading news</div>
<p>Headlines from media and independent creators can leave out conditions or exaggerate conclusions. When you see words like "disrupts" or "crushes," find the original release or paper it links to first.</p></div>
<p class="small">All of the above are external resources; their content is not reviewed by the school, and some sites outside mainland China may not load off campus. Links checked on September 24, 2026.</p>`,
    quizzes: [], sources: []
  });

  const TERMS = [
    ['Artificial Intelligence (AI)', '人工智能', 'The research and technology behind getting computers to perform tasks like recognition, reasoning, learning, and generation. Not every program that runs automatically is AI.'],
    ['Machine Learning (ML)', '机器学习', "A method of using data to adjust a model so it can handle new input it hasn't seen before."],
    ['Deep Learning', '深度学习', 'A machine learning method that uses neural networks with many layers.'],
    ['Neural Network', '神经网络', 'A model made of many computing units connected in layers. Inspired by biological nervous systems, but what runs inside is mathematical computation.'],
    ['Hidden Layer', '隐藏层', 'The layer(s) in a neural network between the input layer and the output layer. Layers are structure, not parameters.'],
    ['Parameter', '参数', 'The large number of internal values in a model that training adjusts, such as weights and biases.'],
    ['Weight', '权重', 'A parameter that represents how much a given input cue affects a computation.'],
    ['Dataset', '数据集', 'A collection of organized examples used to train or test a model.'],
    ['Label', '标签', 'The correct answer attached to an example, such as the category a photo belongs to.'],
    ['Training', '训练', 'The process of using data to adjust parameters so the model performs better.'],
    ['Testing', '测试', 'Checking a model\'s performance using examples that were not part of training.'],
    ['Inference', '推理（使用阶段）', "Using a trained model to process new input. A technical term — it doesn't necessarily mean human-style logical reasoning."],
    ['Generalization', '泛化', 'Applying a learned pattern to new, unseen input.'],
    ['Overfitting', '过拟合', 'When a model memorizes the details of training data too rigidly, and performs worse on new data.'],
    ['Loss', '损失', 'A number that measures how far a prediction is from the correct answer; the goal of training is to make it smaller.'],
    ['Gradient Descent', '梯度下降', 'A method that nudges parameters a small step at a time in the direction that lowers the loss.'],
    ['Backpropagation', '反向传播', "A method that works backward from the output to calculate each parameter's effect on the error."],
    ['Supervised Learning', '监督学习', 'Training using labeled examples.'],
    ['Unsupervised Learning', '无监督学习', 'No labels — finding similarity and structure in data; a person judges what any resulting grouping means.'],
    ['Reinforcement Learning', '强化学习', 'Acting within an environment and adjusting behavior based on rewards or penalties.'],
    ['Self-supervised Learning', '自监督学习', 'Building a learning target from the data itself, such as using the following text as the answer to predict. Commonly used to pre-train large language models.'],
    ['Reward', '奖励', 'The scoring rule a person designs in reinforcement learning. The program optimizes the reward as written, not necessarily the intended goal.'],
    ['Generative AI', '生成式 AI', 'AI that can generate new content such as text, images, sound, and code.'],
    ['Large Language Model (LLM)', '大语言模型', 'A model trained on large amounts of text that can process and generate language.'],
    ['Token', 'Token（文本片段）', "The unit a model processes text in — it might be a character, a word, or part of a word."],
    ['Context', '上下文', 'The information a model can draw on for this reply: your question, the earlier conversation, and any material you provided.'],
    ['Context Window', '上下文窗口', "The maximum amount of information a model can process at once (usually measured in tokens). Anything beyond that, it can't see."],
    ['Prompt', '提示词', 'The task instructions you give AI, which can include a question, requirements, examples, and material.'],
    ['Pre-training', '预训练', 'Learning broad patterns from a large amount of data, laying the groundwork for later tasks.'],
    ['Post-training', '后训练', 'Continuing to train a pre-trained model to improve behaviors such as following instructions.'],
    ['Fine-tuning', '微调', 'Continuing to train an existing model on specific data to make it better suited to a particular kind of task.'],
    ['RLHF', '基于人类反馈的强化学习', "A family of methods that use human ratings of answers as a signal to train a model."],
    ['Hallucination', '幻觉', 'When AI states content that is wrong or unsupported as if it were fact.'],
    ['Retrieval', '检索', 'Looking up material from webpages, files, or databases.'],
    ['RAG (Retrieval-Augmented Generation)', '检索增强生成', "First retrieving relevant material, then having the model generate an answer based on it. This reduces errors but doesn't eliminate them."],
    ['Multimodal', '多模态', 'The ability to process multiple kinds of information, such as text, images, and sound.'],
    ['Diffusion Model', '扩散模型', 'A family of image-generation methods that start from noise and gradually form an image matching a description.'],
    ['Transformer', 'Transformer', 'A network structure used by many large language models, good at handling relationships between words. It\'s the "T" in GPT.'],
    ['AI Agent', '智能体', 'An AI system that can plan its own steps toward a goal, call tools, and complete multi-step tasks in a row. The more autonomous it is, the more a person needs to set boundaries and check its work.'],
    ['Tool Use', '工具调用', 'A model calling external tools — like search, a calculator, or code execution — to complete a task.'],
    ['API (Application Programming Interface)', '应用程序编程接口', "An interface programs use to call each other's features. Developers can use an API to have their program send requests to an AI model and get results back."],
    ['MCP (Model Context Protocol)', '模型上下文协议', 'An open protocol released by Anthropic in 2024 that connects AI applications to external data and tools (like files, databases, and calendars) in a standardized way. You can think of it as a "universal interface standard" for AI applications.'],
    ['Skills', '技能', 'In some AI products (such as Anthropic\'s Agent Skills), instructions, scripts, and material for completing a certain kind of task are packaged as a "skill," which AI loads and uses when needed. Different products name and implement this differently.'],
    ['Open-source / Open-weight Model', '开源／开放权重模型', 'A model whose parameters (weights) are publicly released, so others can download, run, or modify it. "Open-weight" doesn\'t necessarily mean the training data and all the code are public too.'],
    ['Benchmark', '基准测试', 'Comparing model performance using a fixed set of tasks. The results only cover what that particular test measures.'],
    ['Adversarial Example', '对抗样本', 'An input specially designed to make a model misjudge, where the change may be barely noticeable to the human eye.'],
    ['Bias', '偏差', 'When data or a model is systematically inaccurate for certain situations or groups of people.'],
    ['Deepfake', '深度伪造', 'A realistic image, audio clip, or video generated or altered by AI, which can be used to impersonate a real person.'],
    ['De-identification', '脱敏', 'Removing information that could identify a specific individual, such as replacing a name with "Student A."'],
    ['AI Declaration / Acknowledgement', 'AI 使用声明', 'A statement in an assignment specifying what AI was used, at which step, and what was done independently.'],
    ['Delegation', '委托', 'One of the 4 Ds: deciding whether to use AI, and which part to hand to it.'],
    ['Description', '描述', 'One of the 4 Ds: stating the requirements, process, and way of collaborating clearly.'],
    ['Discernment', '辨别', 'One of the 4 Ds: checking the result, process, and behavior, and judging by evidence.'],
    ['Diligence', '尽责', "One of the 4 Ds: taking responsibility for how AI was used and the result, and honestly disclosing its involvement."],
  ];
  TERMS.push(
    ['Python', 'Python', 'A widely used programming language, common in AI development. Python itself is not AI — it can also be used for spreadsheets, websites, or solving math problems.'],
    ['Markdown', 'Markdown', 'A plain-text way of marking formatting with simple symbols: # for a heading, **text** for bold, and a line starting with - for a list item. Many AI answers and GitHub documentation files are written in Markdown. If you paste an AI answer into Word and see a bunch of # and * symbols, that\'s Markdown that wasn\'t converted into formatting.'],
    ['Git', 'Git', 'A version control tool: it records every change to a file, lets you go back to an older version anytime, and makes it easier for several people to work on the same project at once.'],
    ['GitHub', 'GitHub', 'A code-hosting and collaboration platform built on Git. Many open-source projects and AI tools publish their code and documentation there. Access from within mainland China can sometimes be unstable.'],
    ['Repository (Repo)', '仓库', "A project's complete set of files and change history, kept together as one repository."],
    ['Commit', '提交', 'A saved snapshot of a set of changes, usually with a short message describing what changed.'],
    ['Branch', '分支', 'An independent line of changes split off from the main line. You can safely experiment on a branch, then merge it back once it\'s ready.'],
    ['Fork', '复刻', "Copying someone else's repository into your own account. You can freely modify your copy without affecting the original project."],
    ['Clone', '克隆', 'Downloading a complete copy of a repository to your own computer.'],
    ['Pull Request (PR)', '拉取请求', "A request asking the original project to merge in your changes. The project's maintainers review it and decide to accept it, ask for changes, or reject it."],
    ['Issue', '议题', 'A discussion post in a project used to report a problem or suggest an improvement.'],
    ['README', 'README', "A project's documentation file, usually explaining what the project is and how to install and use it, often written in Markdown."],
    ['License', '开源许可证', "The terms that specify how others may use, modify, and distribute a project. Check a project's license before using someone else's code or material."],
  );
  const TERM_GROUPS = [
    ['AI Basics', ['Artificial Intelligence (AI)', 'Machine Learning (ML)', 'Deep Learning', 'Neural Network', 'Hidden Layer', 'Parameter', 'Weight']],
    ['Training & Learning Methods', ['Dataset', 'Label', 'Training', 'Testing', 'Inference', 'Generalization', 'Overfitting', 'Loss', 'Gradient Descent', 'Backpropagation', 'Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Self-supervised Learning', 'Reward']],
    ['Generative AI', ['Generative AI', 'Large Language Model (LLM)', 'Token', 'Context', 'Context Window', 'Prompt', 'Pre-training', 'Post-training', 'Fine-tuning', 'RLHF', 'Hallucination', 'Retrieval', 'RAG (Retrieval-Augmented Generation)', 'Multimodal', 'Diffusion Model', 'Transformer']],
    ['AI Tools & Applications', ['AI Agent', 'Tool Use', 'API (Application Programming Interface)', 'MCP (Model Context Protocol)', 'Skills', 'Open-source / Open-weight Model', 'Benchmark', 'Python', 'Markdown']],
    ['Code & Collaboration (Git and GitHub)', ['Git', 'GitHub', 'Repository (Repo)', 'Commit', 'Branch', 'Fork', 'Clone', 'Pull Request (PR)', 'Issue', 'README', 'License']],
    ['Risks, Policy & the 4D Framework', ['Adversarial Example', 'Bias', 'Deepfake', 'De-identification', 'AI Declaration / Acknowledgement', 'Delegation', 'Description', 'Discernment', 'Diligence']],
  ];
  {
    const names = new Set(TERMS.map(t => t[0])), used = new Set(TERM_GROUPS.flatMap(g => g[1]));
    const missing = [...used].filter(n => !names.has(n)), unused = [...names].filter(n => !used.has(n));
    if (missing.length || unused.length) console.warn('Glossary groups inconsistent', missing, unused);
  }
  const termHTML = t => `<div class="term" data-k="${(t[0] + ' ' + t[1]).toLowerCase()}"><dt>${t[0]}<span class="en">${t[1]}</span></dt><dd>${t[2]}</dd></div>`;
  P.push({
    id: 'terms', group: 'Review & Explore', label: 'Glossary', en: 'GLOSSARY · EN–ZH REFERENCE',
    title: 'Hit a new term?\nCome back and look it up.',
    lead: "You don't need to memorize it all at once. Being able to explain a term with an example matters more than remembering an acronym.",
    goal: 'Understand each term by connecting it to a real task.',
    body: `<p><label class="field">Search for a term<input id="term-filter" placeholder="Type an English or Chinese term, e.g. token, AI Agent, MCP, Fork"></label></p><div id="term-list">${TERM_GROUPS.map(([g, list]) => `<section class="term-group"><h2>${g}</h2><dl class="terms">${list.map(n => termHTML(TERMS.find(t => t[0] === n))).join('')}</dl></section>`).join('')}</div>`,
    quizzes: [], sources: [FLUENCY]
  });

  /* ======================= About ======================= */
  P.push({
    id: 'about', group: 'About', label: "This Site's AI Declaration", en: 'ABOUT · AI DECLARATION',
    title: 'I made this handbook\nworking together with AI.',
    lead: 'We ask students to honestly disclose how they used AI, and this handbook does the same. The statement below can serve as an example: what tools were used, what AI did, and what I did myself.',
    goal: 'Understand an AI use declaration well enough to write your own.',
    body: `
<table class="decl">
<tr><th>Title of work</th><td>CWA AI Handbook (this website)</td></tr>
<tr><th>Author</th><td>Michelle (CWA AI Course Lead)</td></tr>
<tr><th>AI tools used</th><td>Claude (Anthropic, used in Claude Code); GPT-5.6 (OpenAI)</td></tr>
<tr><th>Where AI was involved</th><td>Drafting page text, practice questions, and glossary definitions based on course materials and my instructions; writing the website code; finding and organizing links to external material; converting the original policy text into web page format.</td></tr>
<tr><th>Update log</th><td>2026-11-30: Checked against China's Ministry of Education <em>AI Literacy Framework for Primary and Secondary School Students (2026 edition)</em> and added two pages, “From Idea to Project” and “AI &amp; Society” (drafted by Claude; I reviewed and edited them and checked the sources). Opened two zones, “AI Vibe Coding” and “AI &amp; Hardware”, whose pages are written by and the responsibility of the authors named on each page (author and AI use are shown at the bottom of each page). Stated that the parts of this site adapted from CC BY-NC-SA 4.0 materials are shared under the same license.</td></tr>
<tr><th>What I did independently</th><td>Independently designed the AI course and its structure; decided the site's purpose, audience, and structure; provided the course materials, school policy, and teaching requirements; reviewed every page and requested revisions (for example, asking that content specific to one class be removed, replaced with examples that apply to the whole school, and that the policy excerpts be turned into a page of the original text); decided which cases and resources to include and which to leave out; made the final decision to publish.</td></tr>
</table>
<div class="example"><div class="example-label">Things to check against when writing your own declaration</div>
<p>What tools did you use? At which step? What did you do yourself? Middle School students should fill out the "Middle School Student AI Use Declaration" per Appendix 2 of the school policy; DP students should use Appendix 1, and follow the citation requirements in Article 15.</p></div>`,
    quizzes: [], sources: []
  });

  window.LESSONS_EN = P;
})();
