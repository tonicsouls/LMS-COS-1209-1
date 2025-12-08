// ========================================
// Official Regulations Data - Chapter 1603
// Texas Occupations Code - Barbering and Cosmetology
// ========================================

const REGULATIONS_DATA = {
    source: {
        id: "toc-1603",
        name: "Texas Occupations Code",
        title: "Title 9: Regulation of Barbers, Cosmetologists, and Related Occupations",
        chapter: "Chapter 1603: Regulation of Barbering and Cosmetology",
        effectiveDate: "As of 11/30/2025"
    },

    subchapters: [
        // SUBCHAPTER A - General Provisions
        {
            id: "sub-a",
            code: "Subchapter A",
            title: "General Provisions",
            category: "definitions",
            summary: "Definitions and scope of barbering/cosmetology practice",
            sections: [
                {
                    code: "§1603.001",
                    title: "General Definitions",
                    text: "Defines key terms: Advisory Board, Commission, Department, Establishment, Executive Director, Manager, School"
                },
                {
                    code: "§1603.0011",
                    title: "Practice of Barbering or Cosmetology",
                    text: "The practices of barbering and cosmetology consist of performing or offering to perform for compensation services including:",
                    items: [
                        "(1) Treating hair: arranging, beautifying, bleaching, cleansing, coloring, cutting, dressing, dyeing, processing, shaping, styling, tinting, or waving",
                        "(2) Treating mustache or beard: arranging, beautifying, coloring, processing, styling, trimming, or shaving with safety razor",
                        "(3) Cleansing, stimulating, or massaging scalp, face, neck, shoulders, or arms",
                        "(4) Beautifying face, neck, shoulders, or arms using cosmetic preparations",
                        "(5) Administering facial treatments",
                        "(6) Removing superfluous hair using depilatories, tweezers, or other devices",
                        "(7) Treating nails: cutting, trimming, polishing, tinting, coloring, cleansing, manicuring, pedicuring, or attaching false nails",
                        "(8) Massaging, cleansing, treating, or beautifying hands or feet",
                        "(9) Weaving hair by attaching commercial hair to a person's hair or scalp"
                    ]
                },
                {
                    code: "§1603.0012",
                    title: "Services NOT Constituting Barbering or Cosmetology",
                    text: "Barbering and cosmetology do NOT include:",
                    items: [
                        "(1) Threading - removing unwanted hair using a piece of thread",
                        "(2) Servicing wigs, toupees, or artificial hairpieces after initial retail sale"
                    ]
                },
                {
                    code: "§1603.0013",
                    title: "Application of Chapter - Exemptions",
                    text: "This chapter does not apply to persons who:",
                    items: [
                        "Licensed medical professionals operating within scope",
                        "Commissioned or authorized medical/surgical officers of US armed forces",
                        "Inmates performing services during incarceration",
                        "Persons providing emergency services",
                        "Persons in makeup applications only",
                        "Volunteers at nursing/care homes",
                        "Natural hair braiding without chemicals or adhesives"
                    ]
                }
            ]
        },

        // SUBCHAPTER B - Advisory Board
        {
            id: "sub-b",
            code: "Subchapter B",
            title: "Barbering and Cosmetology Advisory Board",
            category: "governance",
            summary: "Composition and duties of the Advisory Board",
            sections: [
                {
                    code: "§1603.051",
                    title: "Advisory Board Membership",
                    text: "The Advisory Board consists of 9 members:",
                    items: [
                        "(1) Four practitioners: at least 1 Class A barber, at least 1 cosmetology operator",
                        "(2) Two establishment license holders",
                        "(3) Two school license holders",
                        "(4) One public representative"
                    ]
                },
                {
                    code: "§1603.052",
                    title: "Duties of Advisory Board",
                    text: "The advisory board shall advise the commission on:",
                    items: [
                        "(1) Education and curricula for applicants",
                        "(2) Content of examinations",
                        "(3) Proposed rules and standards on technical issues",
                        "(4) Other issues affecting barbering and cosmetology"
                    ]
                },
                {
                    code: "§1603.053",
                    title: "Terms; Vacancy",
                    text: "Members serve staggered six-year terms. Vacancies filled by presiding officer with commission approval."
                }
            ]
        },

        // SUBCHAPTER C - Powers and Duties
        {
            id: "sub-c",
            code: "Subchapter C",
            title: "Powers and Duties",
            category: "authority",
            summary: "Department authority for regulations and inspections",
            sections: [
                {
                    code: "§1603.101",
                    title: "Rules",
                    text: "The commission shall adopt rules consistent with this chapter for the administration of this chapter and the operations of the department in regulating barbering and cosmetology."
                },
                {
                    code: "§1603.102",
                    title: "Sanitation Rules",
                    text: "The commission shall establish sanitation rules to prevent the spread of an infectious or contagious disease."
                },
                {
                    code: "§1603.104",
                    title: "Inspections",
                    text: "The department may enter and inspect at any time during business hours:",
                    items: [
                        "(1) The place of business of any person regulated under this chapter",
                        "(2) Any place where department has reasonable cause to believe violation is occurring"
                    ]
                }
            ]
        },

        // SUBCHAPTER D - Complaint Procedures
        {
            id: "sub-d",
            code: "Subchapter D",
            title: "Public Participation and Complaint Procedures",
            category: "compliance",
            summary: "Consumer notification and complaint handling",
            sections: [
                {
                    code: "§1603.151",
                    title: "Notification of Public Interest Information",
                    text: "Commission shall establish methods for notifying consumers of department contact info for complaints via:",
                    items: [
                        "(1) Registration forms, applications, or contracts",
                        "(2) Sign prominently displayed in place of business",
                        "(3) Bill for service provided"
                    ]
                },
                {
                    code: "§1603.152",
                    title: "Complaint Jurisdiction",
                    text: "If department lacks jurisdiction, it shall notify complainant in writing that complaint is being closed."
                }
            ]
        },

        // SUBCHAPTER E - License Provisions
        {
            id: "sub-e",
            code: "Subchapter E",
            title: "General License and Permit Provisions",
            category: "licensing",
            summary: "Requirements for licenses and permits",
            sections: [
                {
                    code: "§1603.2001",
                    title: "Rules for Issuance of License or Permit",
                    text: "Commission shall establish requirements for issuance of licenses considering:",
                    items: [
                        "Minimum age",
                        "Education level",
                        "Completed hours of instruction",
                        "Least restrictive requirements possible to ensure public safety"
                    ]
                },
                {
                    code: "§1603.2025",
                    title: "Temporary License",
                    text: "Temporary license expires on 60th day after issued. May not be renewed."
                },
                {
                    code: "§1603.203",
                    title: "Provisional License",
                    text: "May be issued to applicant licensed in good standing for at least 2 years in jurisdiction with substantially equivalent requirements."
                }
            ]
        },

        // SUBCHAPTER E-1 - Individual Practitioner Licenses
        {
            id: "sub-e1",
            code: "Subchapter E-1",
            title: "Individual Practitioner Licenses; Student Permit; Practice",
            category: "licensing",
            summary: "Types of individual licenses and their scope",
            sections: [
                {
                    code: "§1603.2101",
                    title: "License Required",
                    text: "A person may not perform or offer to perform any act of barbering or cosmetology unless the person holds a license or permit."
                },
                {
                    code: "§1603.2103",
                    title: "Individual Practitioner Licenses",
                    text: "License types and scope:",
                    items: [
                        "(1) Class A barber license - may perform any barbering service",
                        "(2) Cosmetology operator license - may perform any cosmetology service",
                        "(3) Manicurist license - nail services",
                        "(4) Esthetician license - skin care services",
                        "(5) Manicurist/esthetician license - combined services",
                        "(6) Hair weaving specialist license",
                        "(7) Hair weaving specialist/esthetician license",
                        "(8) Eyelash extension specialist license"
                    ]
                },
                {
                    code: "§1603.2107",
                    title: "Display of License or Permit",
                    text: "License holder shall display original license and photograph in conspicuous place near work chair OR make available at reception desk."
                },
                {
                    code: "§1603.2108",
                    title: "Location of Practice",
                    text: "A person holding a license or permit may practice barbering or cosmetology ONLY at a licensed establishment or school."
                }
            ]
        },

        // SUBCHAPTER E-2 - Establishment Licenses
        {
            id: "sub-e2",
            code: "Subchapter E-2",
            title: "Establishment Licenses; Operation",
            category: "establishments",
            summary: "Requirements for licensed establishments",
            sections: [
                {
                    code: "§1603.2201",
                    title: "License Required",
                    text: "A person may not own, operate, or manage an establishment in which barbering or cosmetology is practiced unless the person holds a license."
                },
                {
                    code: "§1603.2203",
                    title: "Establishment License Types",
                    text: "Types of establishment licenses:",
                    items: [
                        "(1) Establishment - any barbering or cosmetology service",
                        "(2) Manicurist specialty establishment",
                        "(3) Esthetician specialty establishment",
                        "(4) Manicurist/esthetician specialty establishment",
                        "(5) Hair weaving specialty establishment",
                        "(6) Eyelash extension specialty establishment",
                        "(7) Mini-establishment - room/suite in connected premises",
                        "(8) Mobile establishment - readily movable facility"
                    ]
                },
                {
                    code: "§1603.2205",
                    title: "Use of Establishment as Sleeping Quarters Prohibited",
                    text: "Owner/manager may not permit sleeping in room used as part of establishment. May not perform services in room used as sleeping quarters."
                }
            ]
        },

        // SUBCHAPTER E-3 - School Licenses
        {
            id: "sub-e3",
            code: "Subchapter E-3",
            title: "School Licenses; Operation",
            category: "schools",
            summary: "Requirements for licensed schools",
            sections: [
                {
                    code: "§1603.2301",
                    title: "License Required",
                    text: "A person may not operate a school for instruction in the practice of barbering or cosmetology unless the person holds a license."
                },
                {
                    code: "§1603.2307",
                    title: "Course Length and Curriculum Content",
                    text: "School shall design course length and curriculum to reasonably ensure student develops job skills and knowledge necessary for employment."
                },
                {
                    code: "§1603.2310",
                    title: "Instructor-to-Student Ratio",
                    text: "A licensed school must have at least one instructor for every 25 students on premises."
                }
            ]
        },

        // SUBCHAPTER F - Examination Requirements
        {
            id: "sub-f",
            code: "Subchapter F",
            title: "Examination Requirements",
            category: "licensing",
            summary: "Written and practical examination requirements",
            sections: [
                {
                    code: "§1603.252",
                    title: "General Examination Requirements",
                    text: "Examination must include written examination and may include practical examination. Executive director determines uniform standards for acceptable performance."
                },
                {
                    code: "§1603.253",
                    title: "Written Examination",
                    text: "Written examination must be validated by independent testing professional OR purchased from national testing service."
                }
            ]
        },

        // SUBCHAPTER G - License Renewal
        {
            id: "sub-g",
            code: "Subchapter G",
            title: "License Renewal",
            category: "renewal",
            summary: "Renewal terms and requirements",
            sections: [
                {
                    code: "§1603.3001",
                    title: "License Terms",
                    text: "Licenses (except temporary) expire on second anniversary of issue date. School licenses expire on first anniversary."
                },
                {
                    code: "§1603.3002",
                    title: "Renewal Rules",
                    text: "Commission may establish requirements for renewal including continuing education. Must consider potential impact regarding identifying and assisting trafficked persons."
                },
                {
                    code: "§1603.302",
                    title: "Continuing Education Regarding Human Trafficking",
                    text: "Commission shall adopt rules requiring license holder to complete continuing education on identifying and assisting victims of human trafficking."
                }
            ]
        },

        // SUBCHAPTER H - Practice Provisions
        {
            id: "sub-h",
            code: "Subchapter H",
            title: "Practice Provisions Applicable to More Than One License Type",
            category: "compliance",
            summary: "Sterilization, equipment, and display requirements",
            sections: [
                {
                    code: "§1603.352",
                    title: "Sterilization Requirements for Certain Services",
                    text: "Before performing nail services, person shall clean, disinfect, and sterilize with autoclave or dry heat sterilizer, OR sanitize with UV sanitizer, each metal instrument used."
                },
                {
                    code: "§1603.355",
                    title: "Display of License",
                    text: "A licensed school or establishment shall display the license in a conspicuous place."
                },
                {
                    code: "§1603.356",
                    title: "Display of Human Trafficking Information",
                    text: "Licensed school or establishment shall display sign concerning services available to victims of human trafficking in English, Spanish, Vietnamese, and other required languages."
                },
                {
                    code: "§1603.357",
                    title: "Display of Sanitation Rules",
                    text: "A licensed school or establishment shall display a copy of the commission's sanitation rules."
                }
            ]
        },

        // SUBCHAPTER I - Disciplinary Procedures
        {
            id: "sub-i",
            code: "Subchapter I",
            title: "Denial and Disciplinary Procedures",
            category: "enforcement",
            summary: "Grounds for denial, suspension, or revocation",
            sections: [
                {
                    code: "§1603.401",
                    title: "Denial, Suspension, or Revocation",
                    text: "Department may deny, suspend, or revoke license/permit if applicant/holder:",
                    items: [
                        "(1) Engages in gross malpractice",
                        "(2) Knowingly continues to practice while having infectious or contagious disease",
                        "(3) Knowingly makes false or deceptive statement in advertising",
                        "(4) Advertises, practices, or attempts to practice under another person's name",
                        "(5) Engages in fraud or deceit in obtaining license/permit",
                        "(6) Engages in act that violates this chapter or rules"
                    ]
                }
            ]
        },

        // SUBCHAPTER J - Other Enforcement
        {
            id: "sub-j",
            code: "Subchapter J",
            title: "Other Enforcement Provisions",
            category: "enforcement",
            summary: "Attorney General enforcement authority",
            sections: [
                {
                    code: "§1603.454",
                    title: "Enforcement by Attorney General",
                    text: "The attorney general shall represent the department in an action to enforce this chapter."
                }
            ]
        }
    ]
};

// Make it available globally
window.REGULATIONS_DATA = REGULATIONS_DATA;
