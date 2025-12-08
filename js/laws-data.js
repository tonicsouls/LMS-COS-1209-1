// ========================================
// Official Laws & State Regulations Data
// Source: Texas Administrative Code Chapter 83
// Source: Texas Occupations Code Chapter 1603
// ========================================

const LAWS_DATA = {
    sources: [
        {
            id: "tac-83",
            name: "Texas Administrative Code",
            title: "Title 16: Economic Regulation",
            part: "Part 4: Texas Department of Licensing and Regulation",
            chapter: "Chapter 83: Barbers and Cosmetologists",
            effectiveDate: "11/30/2025"
        },
        {
            id: "toc-1603",
            name: "Texas Occupations Code",
            chapter: "Chapter 1603: Regulation of Barbering and Cosmetology",
            description: "Legal framework for licensing, practice, and enforcement"
        }
    ],

    regulations: [
        // §83.25 - Continuing Education
        {
            id: "83.25",
            code: "§83.25",
            title: "License Requirements--Continuing Education",
            source: "tac-83",
            category: "license",
            summary: "Requirements for practitioner license renewal through continuing education",
            sections: [
                {
                    subsection: "(b)",
                    text: "To renew a practitioner license, a licensee must complete at least 4 hours of continuing education through department-approved courses. The continuing education hours must include the following:",
                    items: [
                        "(1) 1 hour in sanitation required under the Act and this chapter;",
                        "(2) for renewals on or after September 1, 2025, 1 hour on human trafficking prevention;",
                        "(3) the remaining hours in any topics listed in subsection (h)."
                    ]
                },
                {
                    subsection: "(d)",
                    text: "For a timely or a late renewal, a licensee must complete the required continuing education hours within the two-year period immediately preceding the renewal date."
                },
                {
                    subsection: "(k)",
                    text: "Notwithstanding subsection (b), a licensee who has held a practitioner license in Texas for at least 15 years may satisfy the continuing education requirement for renewal by completing department-approved courses as follows: (1) for renewals before September 1, 2025, one hour of sanitation; or (2) for renewals on or after September 1, 2025: (A) one hour of sanitation; and (B) one hour of human trafficking prevention."
                }
            ]
        },

        // §83.100 - Health and Safety Definitions
        {
            id: "83.100",
            code: "§83.100",
            title: "Health and Safety Definitions",
            source: "tac-83",
            category: "sanitation",
            summary: "Definitions of key terms used in health and safety standards",
            sections: [
                {
                    subsection: "(1)",
                    term: "Chlorine bleach solutions",
                    text: "A chemical used to destroy bacteria and to disinfect implements and non-porous surfaces; solution should be mixed fresh at least once per day. As used in this chapter, chlorine bleach solutions fall into three categories based on concentration and exposure time:",
                    items: [
                        "(A) Low level disinfection (100 - 200 ppm)--Add two teaspoons household (5.25%) bleach to one gallon water. Soak 10 minutes minimum.",
                        "(B) High level disinfection (1,000 ppm)--Add one-third (1/3) cup household (5.25%) bleach to one gallon water. Soak 20 minutes minimum.",
                        "(C) Blood and body fluid cleanup and disinfection (5,000 ppm)--Add one and three-quarters (1 3/4) cups household (5.25%) bleach to one gallon water. Also referred to as a 10% bleach solution."
                    ]
                },
                {
                    subsection: "(2)",
                    term: "Clean or cleansing",
                    text: "Washing with liquid soap and water, detergent, antiseptics, or other adequate methods to remove all visible debris or residue. Cleansing is not disinfection."
                },
                {
                    subsection: "(3)",
                    term: "Disinfect or disinfection",
                    text: "The use of chemicals to destroy pathogens on implements and other non-porous surfaces to render an item safe for handling, use, and disposal."
                },
                {
                    subsection: "(4)",
                    term: "Disinfectant",
                    text: "In this chapter, one of the following department-approved chemicals: (A) an EPA-registered bactericidal, fungicidal, and virucidal disinfectant used in accordance with the manufacturer's instructions; or (B) a chlorine bleach solution used in accordance with this chapter."
                },
                {
                    subsection: "(5)",
                    term: "EPA-registered bactericidal, fungicidal, and virucidal disinfectant",
                    text: "When used according to manufacturer's instructions, a chemical that is a low-level disinfectant used to destroy bacteria and to disinfect implements and non-porous surfaces."
                },
                {
                    subsection: "(6)",
                    term: "Multi-use items",
                    text: "Items constructed of hard materials with smooth surfaces such as metal, glass, or plastic typically for use on more than one client. The term includes but is not limited to such items as clippers, scissors, combs, nippers, tweezers, and some nails files."
                },
                {
                    subsection: "(7)",
                    term: "Single-use items",
                    text: "Porous items made or constructed of cloth, wood, or other absorbent materials having rough surfaces usually intended for single use including but not limited to such items as tissues, orangewood sticks, cotton balls, thread, surgical tape, extension pads, some buffer blocks, and gauze."
                },
                {
                    subsection: "(8)",
                    term: "Sterilize or sterilization",
                    text: "To eliminate all forms of bacteria or other microorganisms by use of an autoclave or dry heat sterilizer."
                },
                {
                    subsection: "(9)",
                    term: "Sanitize or sanitization",
                    text: "To reduce the number of microorganisms to a safe level by use of an ultraviolet sanitizer."
                }
            ]
        },

        // §83.101 - Department-Approved Disinfectants
        {
            id: "83.101",
            code: "§83.101",
            title: "Health and Safety Standards--Department-Approved Disinfectants",
            source: "tac-83",
            category: "sanitation",
            summary: "Proper use of EPA-registered and chlorine bleach disinfectants",
            sections: [
                {
                    subsection: "(a)",
                    text: "EPA-registered bactericidal, fungicidal, and virucidal disinfectants must be used as follows:",
                    items: [
                        "(1) Implements and surfaces must first be thoroughly cleaned of all visible debris prior to disinfection.",
                        "(2) Some disinfectants may be sprayed on the instruments, tools, or equipment to be disinfected.",
                        "(3) Disinfectants in which implements are to be immersed must be prepared fresh daily or more often if solution becomes diluted or soiled.",
                        "(4) In all cases the disinfectant must be used in accordance with the manufacturers' instructions."
                    ]
                },
                {
                    subsection: "(b)",
                    text: "Chlorine bleach solutions must be used as follows:",
                    items: [
                        "(1) Chlorine bleach at the appropriate concentration is an effective disinfectant for all purposes in an establishment.",
                        "(2) Chlorine bleach solutions must be mixed daily.",
                        "(3) Chlorine bleach must be kept in a closed covered container and not exposed to sunlight.",
                        "(4) Chlorine bleach may affect the long-term use of scissors and other sharp objects, so the department does not recommend leaving items in bleach solution beyond 2 minutes for effective disinfection (5 minutes if disinfecting for blood contamination).",
                        "(5) Chlorine bleach vapors might react with vapors from other chemicals. Therefore, chlorine bleach solution must not be placed or stored near other chemicals used in establishments.",
                        "(6) Used or soiled chlorine bleach solution must be properly disposed of each day."
                    ]
                }
            ]
        },

        // §83.102 - General Requirements
        {
            id: "83.102",
            code: "§83.102",
            title: "Health and Safety Standards--General Requirements",
            source: "tac-83",
            category: "sanitation",
            summary: "General health and safety requirements for practitioners",
            sections: [
                {
                    subsection: "(a)",
                    text: "All practitioners must clean their hands with soap and water or use a hand sanitizer prior to performing any services and as necessary during the service to ensure a client health and safety."
                },
                {
                    subsection: "(b)",
                    text: "A practitioner may not perform services on a client if the practitioner has reason to believe the client has a contagious condition such as head lice, nits, ringworm, conjunctivitis; or inflamed, infected, broken, raised or swollen skin or nail tissue; or an open wound or sore in the area to be serviced."
                },
                {
                    subsection: "(c)",
                    text: "Multi-use equipment, implements, tools or materials not addressed in this chapter must be cleaned and disinfected before use on each client."
                },
                {
                    subsection: "(d)",
                    text: "Single-use equipment, implements, tools or porous items not addressed in this rule must be discarded after use on a single client."
                },
                {
                    subsection: "(f)",
                    text: "All clean and disinfected implements and materials when not in use must be stored in a clean, dry, debris-free environment including but not limited to drawers, cases, tool belts, rolling trays, or hung from hooks. Ultraviolet electrical sanitizers are permissible for use as a dry storage container."
                },
                {
                    subsection: "(l)",
                    text: "Clean towels must be used on each client. Towels must be washed in hot water and chlorine bleach."
                }
            ]
        },

        // §83.103 - Hair Services
        {
            id: "83.103",
            code: "§83.103",
            title: "Health and Safety Standards--Hair Cutting, Styling, Shaving, and Treatment Services",
            source: "tac-83",
            category: "sanitation",
            summary: "Standards specific to hair services",
            sections: [
                {
                    subsection: "(c)",
                    text: "After each client, all non-single-use implements must be wiped with a clean paper or fabric towel and sprayed with either an EPA-registered bactericidal, fungicidal, and virucidal disinfectant, or a high-level disinfectant chlorine bleach solution. Equipment, implements, tools and materials to be cleaned and disinfected include but are not limited to combs and picks, haircutting shears, thinning shears/texturizers, razors, safety razors, edgers, guards, clippers, and perm rods."
                },
                {
                    subsection: "(d)",
                    text: "At the end of each day of use, the above items, along with any other tools, such as sectioning clips, brushes, combs and picks must be cleaned by manually scrubbing with soap and water or adequate methods, and then disinfected by complete immersion in an appropriate disinfectant."
                }
            ]
        },

        // §83.111 - Blood and Body Fluids
        {
            id: "83.111",
            code: "§83.111",
            title: "Health and Safety Standards--Blood and Body Fluids",
            source: "tac-83",
            category: "sanitation",
            summary: "Procedures for handling blood and body fluid exposure",
            sections: [
                {
                    subsection: "(a)",
                    text: "Blood can carry many pathogens. For this reason, licensees should never touch a client's open sore or wound. Powdered alum, styptic powder, or a cyanoacrylate (e.g. liquid-type bandage) may be used to contact the skin to stop minor bleeding, and should be applied to the open area with a disposable cotton-tipped instrument that is immediately discarded after application."
                },
                {
                    subsection: "(b)",
                    text: "In the case of blood or body fluid contact on any surface area such as a table, chair, or the floor, an EPA-registered hospital grade disinfectant, a tuberculocidal disinfectant, or a blood and body fluid cleanup and disinfection chlorine bleach solution must be used per manufacturer's instructions immediately to clean up all visible blood or body fluids."
                },
                {
                    subsection: "(c)",
                    text: "If any non-porous instrument is contacted with blood or body fluid, it must be immediately cleaned and disinfected using an EPA-registered hospital grade disinfectant, a tuberculocidal disinfectant in accordance with the manufacturer's instructions, or totally immersed in a blood and body fluid cleanup and disinfection chlorine bleach solution for 5 minutes."
                },
                {
                    subsection: "(d)",
                    text: "If any porous instrument contacts blood or body fluid, it must be immediately double-bagged and discarded in a closed trash container or biohazard box."
                }
            ]
        },

        // §83.112 - Prohibited Products
        {
            id: "83.112",
            code: "§83.112",
            title: "Health and Safety Standards--Prohibited Products or Practices",
            source: "tac-83",
            category: "sanitation",
            summary: "Products and practices prohibited in barbering and cosmetology",
            sections: [
                {
                    subsection: "(a)",
                    text: "Practitioners may not use any of the following substances or products in performing barbering or cosmetology services:",
                    items: [
                        "(1) Methyl Methacrylate Liquid Monomers, (MMA).",
                        "(2) Razor-type callus shavers designed and intended to cut growths of skin such as corns and calluses, e.g., credo blades.",
                        "(3) Alum or other astringents in stick or lump form. (Alum or other astringents in powder or liquid form are acceptable.)",
                        "(4) Fumigants such as formalin (formaldehyde) tablets or liquids."
                    ]
                },
                {
                    subsection: "(b)",
                    text: "Possession on licensed premises of any item listed in this section is a violation under this chapter."
                },
                {
                    subsection: "(c)",
                    text: "The use of any product, preparation or procedure that comes into contact with or penetrates the dermis layer of the skin is prohibited."
                }
            ]
        },

        // §83.114 - Establishments and Schools
        {
            id: "83.114",
            code: "§83.114",
            title: "Health and Safety Standards--Establishments and Schools",
            source: "tac-83",
            category: "establishment",
            summary: "Requirements for licensed establishments and schools",
            sections: [
                {
                    subsection: "(a)",
                    text: "Establishments and schools must keep the floors, walls, ceilings, shelves, furniture, furnishings, and fixtures clean and in good repair."
                },
                {
                    subsection: "(b)",
                    text: "All floors in areas where services under the Act are performed, including restrooms and areas where chemicals are mixed or where water may splash, must be of a material which is not porous or absorbent and is easily washable."
                },
                {
                    subsection: "(d)",
                    text: "Each establishment and school must have suitable plumbing that provides an adequate and readily available supply of hot and cold running water at all times."
                },
                {
                    subsection: "(e)",
                    text: "Every establishment and school must provide at least one restroom located on or near the licensed premises. For public safety, chemical supplies may not be stored in the restroom."
                },
                {
                    subsection: "(g)",
                    text: "For public health and safety, licensed premises must eliminate any strong odors through adequate ventilation, including but not limited to, exhaust fans and air filtration."
                },
                {
                    subsection: "(h)",
                    text: "Licensed premises may not be utilized for living or sleeping purposes. An establishment or school that is attached to a residence must have an entrance that is separate and distinct from the residential entrance."
                },
                {
                    subsection: "(i)",
                    text: "Only service animals are allowed in establishments and schools. Covered aquariums are allowed provided that they are maintained in a sanitary condition."
                }
            ]
        }
    ]
};

// Make it available globally
window.LAWS_DATA = LAWS_DATA;
