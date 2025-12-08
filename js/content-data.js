// ========================================
// LMS Content Data - Extended with Status Tracking
// ========================================

const LMS_CONTENT = {
    hours: [
        {
            id: "hour1",
            title: "Hour 1: Sanitation",
            description: "Health and Safety Definitions (§83.100)",
            lessons: [
                {
                    id: "h1-s1",
                    title: "Section 1: Ultraviolet Sanitizer",
                    status: { content: "ready", audio: "missing", video: "partial", quiz: "missing" },
                    tiers: {
                        hook: {
                            title: "Why should I care?",
                            content: `<p>Imagine buying a "magic box" that you think kills 100% of bacteria, only to fail an inspection because you used it wrong. That is the UV sanitizer trap. Most people think it's a sterilizer (a super-killer). It is not. Knowing the difference saves you money and inspection fines.</p>`
                        },
                        code: {
                            title: "What does the State say?",
                            content: `<p>"An ultraviolet sanitizer is not a sterilizer. Sanitize or sanitization—To reduce the number of microorganisms to a safe level by use of an ultraviolet sanitizer."</p>`,
                            quote: "An ultraviolet sanitizer is not a sterilizer. Sanitize or sanitization—To reduce the number of microorganisms to a safe level by use of an ultraviolet sanitizer."
                        },
                        translation: {
                            title: "What does that actually mean?",
                            content: `<p>This machine does not kill everything. It is not powerful enough to "sterilize" (kill all life). It simply keeps things "safe enough." Think of it as a holding zone, not a cleaning zone.</p>`
                        },
                        breakdown: {
                            title: "What are the moving parts?",
                            content: `<ul>
                                <li><strong>The Box:</strong> Usually a cabinet with a blue light.</li>
                                <li><strong>The Light:</strong> UV-C light that disrupts bacteria growth but doesn't penetrate deep enough to sterilize dirty tools.</li>
                                <li><strong>The Use:</strong> It is officially defined as a "Dry Storage Container" for implements that are already clean.</li>
                            </ul>`
                        },
                        concept: {
                            title: "Why does this rule exist?",
                            content: `<p>If you put a dirty pair of shears in a UV box, the light cannot hit the bacteria hiding under the dirt or hair. The rule exists to remind you that cleaning must happen first. The UV box just maintains that cleanliness; it doesn't create it.</p>`
                        },
                        application: {
                            title: "How do I pass inspection?",
                            content: `<ul>
                                <li><strong>Do:</strong> Wash and disinfect your tools first, dry them, and then place them in the UV unit to keep them sanitary until the next client.</li>
                                <li><strong>Don't:</strong> Throw dirty combs in there expecting the light to "zap" the germs away.</li>
                                <li><strong>Inspector Check:</strong> If an inspector sees hair or debris in your UV box, it's a violation because it proves you didn't clean the tools before putting them in.</li>
                            </ul>`
                        },
                        summary: {
                            title: "What do I need to memorize?",
                            content: `<p>UV = Sanitizer (Reduces germs), NOT a Sterilizer (Eliminates germs). Primary Use = Dry Storage for clean tools.</p>`
                        },
                        notecard: {
                            title: "Notecard Review",
                            content: `<ul>
                                <li><strong>Q:</strong> Is a UV sanitizer a sterilizer? <strong>A:</strong> No.</li>
                                <li><strong>Q:</strong> What is the primary purpose of a UV sanitizer? <strong>A:</strong> To store clean/disinfected tools.</li>
                                <li><strong>Q:</strong> Can you put dirty tools in a UV sanitizer to clean them? <strong>A:</strong> No, tools must be disinfected first.</li>
                            </ul>`
                        }
                    },
                    prompts: {
                        audio: { status: "missing", script: "" },
                        video: { status: "partial", script: "Show UV cabinet with blue light", assets: ["The_UV_Sanitizer_Trap.mp4"] },
                        quiz: { status: "missing", questions: [] }
                    },
                    curriculum: { included: null, notes: "" }
                },
                {
                    id: "h1-s2",
                    title: "Section 2: Clean or Cleansing",
                    status: { content: "ready", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>You cannot disinfect dirt. If you skip this step, your expensive chemical disinfectant is useless.</p>` },
                        code: { title: "What does the State say?", content: `<p>"Washing with liquid soap and water, detergent, antiseptics, or other adequate methods to remove all visible debris or residue. Cleansing is not disinfection."</p>`, quote: "Washing with liquid soap and water, detergent, antiseptics, or other adequate methods to remove all visible debris or residue. Cleansing is not disinfection." },
                        translation: { title: "What does that actually mean?", content: `<p>Scrubbing. Using old-fashioned soap and water to physically remove the gunk you can see.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>Visible Debris:</strong> Hair, skin, gel, hairspray, oils.</li><li><strong>Liquid Soap:</strong> Breaks down grease.</li><li><strong>Not Disinfection:</strong> Cleans but doesn't kill pathogens.</li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>Bio-films protect bacteria. Cleaning removes the shield so disinfectant can work.</p>` },
                        application: { title: "How do I pass inspection?", content: `<ul><li><strong>Do:</strong> Wash tools with soap and water before disinfectant.</li><li><strong>Don't:</strong> Rinse quickly and assume ready.</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>Clean = Soap & Water. Order: Clean first, Disinfect second.</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> Is cleansing the same as disinfecting? <strong>A:</strong> No.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                },
                {
                    id: "h1-s3",
                    title: "Section 3: Disinfect or Disinfection",
                    status: { content: "ready", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>This is the legal standard for safety. Mess this up and you spread infections.</p>` },
                        code: { title: "What does the State say?", content: `<p>"The use of chemicals to destroy pathogens on implements and other non-porous surfaces."</p>`, quote: "The use of chemicals to destroy pathogens on implements and other non-porous surfaces to render an item safe for handling, use, and disposal." },
                        translation: { title: "What does that actually mean?", content: `<p>Chemical warfare against germs on hard surfaces.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>Chemicals:</strong> Liquid chemistry, not heat or light.</li><li><strong>Non-porous:</strong> Hard things only (glass, metal, plastic).</li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>Disinfection kills specific germs without ruining equipment.</p>` },
                        application: { title: "How do I pass inspection?", content: `<ul><li><strong>Do:</strong> Submerge tool completely.</li><li><strong>Don't:</strong> Leave handle sticking out.</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>Disinfection = Chemicals on Hard Surfaces.</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> Can you disinfect a cotton ball? <strong>A:</strong> No, only non-porous.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                },
                {
                    id: "h1-s4",
                    title: "Section 4: Multi-use Items",
                    status: { content: "ready", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>These are your assets—the expensive tools you don't want to throw away.</p>` },
                        code: { title: "What does the State say?", content: `<p>"Items constructed of hard materials with smooth surfaces such as metal, glass, or plastic."</p>`, quote: "Items constructed of hard materials with smooth surfaces such as metal, glass, or plastic typically for use on more than one client." },
                        translation: { title: "What does that actually mean?", content: `<p>If it's hard and smooth, you can clean it and use it again.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>Materials:</strong> Metal, glass, plastic.</li><li><strong>Texture:</strong> Must be smooth.</li><li><strong>Examples:</strong> Clippers, scissors, combs.</li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>Smooth surfaces allow disinfectant to reach 100% of surface area.</p>` },
                        application: { title: "How do I pass inspection?", content: `<ul><li><strong>Do:</strong> Disinfect between every client.</li><li><strong>Don't:</strong> Use cracked items.</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>Hard & Smooth = Keep & Disinfect.</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> What are three materials for multi-use items? <strong>A:</strong> Metal, glass, plastic.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                },
                {
                    id: "h1-s5",
                    title: "Section 5: Single-use Items",
                    status: { content: "ready", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>Reusing these is the fastest way to fail an inspection.</p>` },
                        code: { title: "What does the State say?", content: `<p>"Porous items made of cloth, wood, or other absorbent materials."</p>`, quote: "Porous items made or constructed of cloth, wood, or other absorbent materials having rough surfaces usually intended for single use." },
                        translation: { title: "What does that actually mean?", content: `<p>If it absorbs water, it absorbs bacteria. Can't clean inside a sponge.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>Materials:</strong> Wood, cloth, foam, paper.</li><li><strong>Examples:</strong> Orangewood sticks, cotton balls, buffer blocks.</li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>You cannot squeeze bacteria out of porous materials.</p>` },
                        application: { title: "How do I pass inspection?", content: `<ul><li><strong>Do:</strong> Throw away immediately after use.</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>Porous = Trash.</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> Can porous items be disinfected? <strong>A:</strong> No.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                },
                {
                    id: "h1-s6",
                    title: "Section 6: Disinfectant (The Definition)",
                    status: { content: "ready", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>You can't use Windex or Vinegar. The state has a strict menu.</p>` },
                        code: { title: "What does the State say?", content: `<p>"An EPA-registered or chlorine bleach solution."</p>`, quote: "In this chapter, one of the following department-approved chemicals: (A) an EPA-registered bactericidal, fungicidal, and virucidal disinfectant... or (B) a chlorine bleach solution..." },
                        translation: { title: "What does that actually mean?", content: `<p>Two choices only: Professional brand (Barbicide) OR bleach solution.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>Choice A:</strong> Professional Chemical (EPA stamp).</li><li><strong>Choice B:</strong> Bleach (mixed daily).</li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>Standardization. State needs to verify chemical strength.</p>` },
                        application: { title: "How do I pass inspection?", content: `<ul><li><strong>Do:</strong> Pick one method and stick to it.</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>EPA or Bleach. Only two options.</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> Is vinegar approved? <strong>A:</strong> No.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                },
                {
                    id: "h1-s7",
                    title: "Section 7: EPA-Registered Disinfectant",
                    status: { content: "ready", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>This is the "Easy Button." Costs more, but less math than bleach.</p>` },
                        code: { title: "What does the State say?", content: `<p>"When used according to manufacturer's instructions..."</p>`, quote: "When used according to manufacturer's instructions, a chemical that is a low-level disinfectant used to destroy bacteria and to disinfect implements and non-porous surfaces." },
                        translation: { title: "What does that actually mean?", content: `<p>Store-bought chemical verified by the EPA.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>The Big Three:</strong> Bactericidal, Fungicidal, Virucidal.</li><li><strong>Follow the label.</strong></li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>EPA verified the liquid kills what it claims, if mixed correctly.</p>` },
                        application: { title: "How do I pass inspection?", content: `<ul><li><strong>Do:</strong> Measure according to label.</li><li><strong>Don't:</strong> Eyeball the mixture.</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>Follow the label exactly.</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> What three things must EPA disinfectant kill? <strong>A:</strong> Bacteria, Fungi, Viruses.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                },
                {
                    id: "h1-s8",
                    title: "Section 8: Chlorine Bleach Solutions",
                    status: { content: "ready", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>Bleach is powerful and economical, but concentration matters.</p>` },
                        code: { title: "What does the State say?", content: `<p>"Three categories: Low (2 tsp/gal, 10 min), High (1/3 cup/gal, 20 min), Blood (1¾ cups/gal)."</p>`, quote: "Chlorine bleach solutions fall into three categories: (A) Low level (100-200 ppm), (B) High level (1,000 ppm), (C) Blood/body fluid (5,000 ppm)." },
                        translation: { title: "What does that actually mean?", content: `<p>Three strengths for different purposes. Must be mixed fresh daily.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>Low-Level:</strong> 2 tsp/gal, 10 min (surfaces)</li><li><strong>High-Level:</strong> 1/3 cup/gal, 20 min (tools)</li><li><strong>Blood:</strong> 1¾ cups/gal (biohazard)</li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>Different contamination levels need different strengths.</p>` },
                        application: { title: "How do I pass inspection?", content: `<ul><li><strong>Always:</strong> Mix fresh daily.</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>Bleach fresh daily. Three levels: Low, High, Blood.</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> How often mix bleach? <strong>A:</strong> Daily.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                },
                {
                    id: "h1-s9",
                    title: "Section 9: Sterilize or Sterilization",
                    status: { content: "ready", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>You likely won't do this, but know the definition.</p>` },
                        code: { title: "What does the State say?", content: `<p>"To eliminate all forms of bacteria by use of an autoclave or dry heat sterilizer."</p>`, quote: "To eliminate all forms of bacteria or other microorganisms by use of an autoclave or dry heat sterilizer." },
                        translation: { title: "What does that actually mean?", content: `<p>Nuclear option. Total destruction of all life on the tool.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>Equipment:</strong> Autoclave or Dry Heat.</li><li><strong>Result:</strong> Kills everything including spores.</li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>Reserved for invasive procedures (piercing, tattooing, medical).</p>` },
                        application: { title: "How do I pass inspection?", content: `<ul><li><strong>Do:</strong> Only say "sterilize" if you have an autoclave.</li><li><strong>Don't:</strong> Say "I sterilized my combs."</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>Sterilization = Kills ALL (Autoclave).</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> What machines sterilize? <strong>A:</strong> Autoclave or Dry Heat.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                }
            ]
        },
        {
            id: "hour2",
            title: "Hour 2: TBD",
            description: "Content not yet developed",
            lessons: []
        },
        {
            id: "hour3",
            title: "Hour 3: Ethics & Regulations",
            description: "1603 Subchapters A-E (General Provisions, Advisory Board, Powers)",
            lessons: [
                {
                    id: "h3-intro",
                    title: "Introduction to 1603",
                    status: { content: "partial", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>Chapter 1603 is the foundation of your legal authority to practice.</p>` },
                        code: { title: "What does the State say?", content: `<p>Chapter 1603 of the Texas Occupations Code governs all aspects of barbering and cosmetology regulation.</p>`, quote: "Chapter 1603, Texas Occupations Code - Regulation of Barbering and Cosmetology" },
                        translation: { title: "What does that actually mean?", content: `<p>This is the rulebook. Everything about who can practice, where, how, and consequences.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>Subchapter A:</strong> General Provisions</li><li><strong>Subchapter B:</strong> Advisory Board</li><li><strong>Subchapters C-J:</strong> Powers, Licensing, Discipline</li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>Standardized, enforceable framework protecting public and professionals.</p>` },
                        application: { title: "How do I stay compliant?", content: `<ul><li>Know the definitions</li><li>Understand license scope</li><li>Follow renewal requirements</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>Chapter 1603 = Complete legal framework for TX barbering/cosmetology.</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> What chapter governs barbering/cosmetology? <strong>A:</strong> Chapter 1603.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                }
            ]
        },
        {
            id: "hour4",
            title: "Hour 4: Business Practices",
            description: "1603 Subchapters F-J (Licensing, Renewal, Discipline)",
            lessons: [
                {
                    id: "h4-intro",
                    title: "Business & Compliance Overview",
                    status: { content: "partial", audio: "missing", video: "missing", quiz: "missing" },
                    tiers: {
                        hook: { title: "Why should I care?", content: `<p>Your license is your livelihood. Understanding business side avoids costly mistakes.</p>` },
                        code: { title: "What does the State say?", content: `<p>Subchapters F-J cover exams, renewal, practice provisions, and enforcement.</p>`, quote: "Subchapters F-J of Chapter 1603" },
                        translation: { title: "What does that actually mean?", content: `<p>How to get licensed, keep it, and what happens if you mess up.</p>` },
                        breakdown: { title: "What are the moving parts?", content: `<ul><li><strong>Subchapter F:</strong> Exams</li><li><strong>Subchapter G:</strong> Renewal</li><li><strong>Subchapters H-J:</strong> Practice, Discipline, Enforcement</li></ul>` },
                        concept: { title: "Why does this rule exist?", content: `<p>Ensure qualified individuals, current licenses, and consequences for violations.</p>` },
                        application: { title: "How do I stay compliant?", content: `<ul><li>Renew on time</li><li>Complete CE hours before deadline</li><li>Know violations to avoid them</li></ul>` },
                        summary: { title: "What do I need to memorize?", content: `<p>Stay licensed, renewed, out of trouble.</p>` },
                        notecard: { title: "Notecard Review", content: `<ul><li><strong>Q:</strong> What subchapter covers renewal? <strong>A:</strong> Subchapter G.</li></ul>` }
                    },
                    prompts: { audio: { status: "missing", script: "" }, video: { status: "missing", script: "" }, quiz: { status: "missing", questions: [] } },
                    curriculum: { included: null, notes: "" }
                }
            ]
        }
    ]
};

// Make it available globally
window.LMS_CONTENT = LMS_CONTENT;
