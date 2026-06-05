(function (global) {
  "use strict";

  global.UM_POLICY_DATA = {
    statuses: {
      permitted: {
        label: "Permitted",
        sentence: "is permitted"
      },
      limited: {
        label: "Limited",
        sentence: "is permitted with limits"
      },
      required: {
        label: "Required",
        sentence: "is required"
      },
      notPermitted: {
        label: "Not permitted",
        sentence: "is not permitted"
      }
    },
    categories: [
      {
        id: "help",
        icon: "help",
        label: "Outside help",
        shortCode: "HELP",
        prompt: "Help from people or support services",
        defaultOption: "campus-support",
        options: [
          {
            id: "no-help",
            status: "notPermitted",
            label: "No outside help",
            summary: "Do not receive help from another person or support service unless the instructor grants an approved accommodation.",
            rationale: "Getting help on this assignment is not permitted."
          },
          {
            id: "course-staff-only",
            status: "limited",
            label: "Course staff only",
            summary: "Questions should go to the instructor, TA, or approved course staff.",
            rationale: "Getting help is limited to approved course staff."
          },
          {
            id: "campus-support",
            status: "permitted",
            label: "Campus support allowed",
            summary: "Approved university support services, including tutoring, writing, library, accessibility, or technology support, may be used.",
            rationale: "Getting help from approved university support services is permitted."
          },
          {
            id: "acknowledged-help",
            status: "permitted",
            label: "Any help with acknowledgment",
            summary: "You may receive help from another person when the assistance is acknowledged and the submitted work remains your own.",
            rationale: "Getting help is permitted when meaningful assistance is acknowledged."
          }
        ]
      },
      {
        id: "collaboration",
        icon: "collaboration",
        label: "Collaboration",
        shortCode: "TEAM",
        prompt: "Working with classmates or peers",
        defaultOption: "discuss-concepts",
        options: [
          {
            id: "individual-only",
            status: "notPermitted",
            label: "Individual work only",
            summary: "Complete the work independently. Do not share answers, drafts, code, files, or problem solutions.",
            rationale: "Collaborating or completing the assignment with others is not permitted."
          },
          {
            id: "discuss-concepts",
            status: "limited",
            label: "Discuss concepts only",
            summary: "You may discuss concepts or directions, but final answers, drafts, code, and submissions must be created independently.",
            rationale: "Collaboration is limited to high-level discussion."
          },
          {
            id: "peer-review",
            status: "limited",
            label: "Peer review allowed",
            summary: "Peers may provide feedback, but they may not rewrite, solve, or substantially produce the submission.",
            rationale: "Peer feedback is permitted with clear boundaries."
          },
          {
            id: "group-work",
            status: "permitted",
            label: "Group work allowed",
            summary: "Collaboration is expected or allowed according to the group roles and submission instructions.",
            rationale: "Working with others is permitted within the stated group process."
          }
        ]
      },
      {
        id: "reuse",
        icon: "reuse",
        label: "Reuse of prior work",
        shortCode: "REUSE",
        prompt: "Previous work, templates, code, or examples",
        defaultOption: "permission-citation",
        options: [
          {
            id: "new-work-only",
            status: "notPermitted",
            label: "New work only",
            summary: "Submit work created for this assignment. Do not reuse prior submissions, files, or substantial portions of previous work.",
            rationale: "Copying or reusing previous work is not permitted."
          },
          {
            id: "permission-citation",
            status: "limited",
            label: "Permission plus citation",
            summary: "Prior work may be reused only with instructor permission and clear citation or disclosure.",
            rationale: "Reuse of previous work is limited to approved and cited material."
          },
          {
            id: "templates-ok",
            status: "permitted",
            label: "Templates and examples allowed",
            summary: "Templates, starter files, examples, and reusable patterns may be used when adapted and cited as required.",
            rationale: "Course-approved templates and examples are permitted."
          },
          {
            id: "portfolio-continuation",
            status: "permitted",
            label: "Portfolio continuation",
            summary: "You may build on your own prior work when the new submission clearly advances, revises, or extends it.",
            rationale: "Building on prior work is permitted when the new contribution is clear."
          }
        ]
      },
      {
        id: "resources",
        icon: "resources",
        label: "Books and research",
        shortCode: "BOOK",
        prompt: "Books, notes, web, library, and course materials",
        defaultOption: "open-web-library",
        options: [
          {
            id: "closed-book",
            status: "notPermitted",
            label: "Closed book",
            summary: "Do not use books, notes, web pages, library sources, or other reference materials unless explicitly provided.",
            rationale: "Open-book research for this assignment is not permitted."
          },
          {
            id: "course-materials",
            status: "limited",
            label: "Course materials only",
            summary: "You may use assigned course materials and your own course notes, but not outside web or library sources.",
            rationale: "Research is limited to assigned course materials."
          },
          {
            id: "open-web-library",
            status: "permitted",
            label: "Open web and library",
            summary: "Web, library, book, article, and reference sources may be used when cited according to the assignment requirements.",
            rationale: "Open-book research is permitted and encouraged when cited."
          },
          {
            id: "all-resources",
            status: "permitted",
            label: "All credible resources",
            summary: "Any credible resource may be used, including course, library, web, archival, and professional materials, with attribution.",
            rationale: "Broad research is permitted with appropriate attribution."
          }
        ]
      },
      {
        id: "setting",
        icon: "setting",
        label: "Work setting",
        shortCode: "PLACE",
        prompt: "Where and under what conditions the work happens",
        defaultOption: "take-home",
        options: [
          {
            id: "controlled-setting",
            status: "required",
            label: "Controlled setting required",
            summary: "Complete the work only in the stated classroom, lab, proctored, or otherwise controlled setting.",
            rationale: "The stated work setting is required for this assignment."
          },
          {
            id: "timed-online",
            status: "limited",
            label: "Timed online setting",
            summary: "Work remotely only within the stated time window and technical conditions.",
            rationale: "Working remotely is permitted within the stated online conditions."
          },
          {
            id: "take-home",
            status: "permitted",
            label: "Take-home allowed",
            summary: "The assignment may be completed away from class within the due date, resource, and collaboration limits shown here.",
            rationale: "Working from home or another location is permitted."
          },
          {
            id: "field-work",
            status: "permitted",
            label: "Field work allowed",
            summary: "Work may happen in a field, community, clinical, studio, lab, or professional setting when the assignment calls for it.",
            rationale: "Work in the assigned field setting is permitted."
          }
        ]
      },
      {
        id: "ai",
        icon: "ai",
        label: "AI use",
        shortCode: "AI",
        prompt: "Generative AI using the AI Assessment Scale",
        defaultOption: "aias-2",
        source: "AIAS",
        options: [
          {
            id: "aias-1",
            status: "notPermitted",
            badge: "1",
            label: "AIAS 1: No AI",
            summary: "Do not use AI at any point. The assessment is completed without AI assistance.",
            rationale: "Use of generative AI is not permitted for this assignment."
          },
          {
            id: "aias-2",
            status: "limited",
            badge: "2",
            label: "AIAS 2: Planning",
            summary: "AI may be used for planning, brainstorming, outlining, or initial research. The final submission should show your own development and refinement.",
            rationale: "AI use is limited to planning and idea development."
          },
          {
            id: "aias-3",
            status: "limited",
            badge: "3",
            label: "AIAS 3: Collaboration",
            summary: "AI may assist with drafting, feedback, refinement, or specific tasks. You must critically evaluate and modify AI output.",
            rationale: "AI collaboration is permitted when you evaluate, revise, and take responsibility for the output."
          },
          {
            id: "aias-4",
            status: "permitted",
            badge: "4",
            label: "AIAS 4: Full AI",
            summary: "AI may be used extensively or as directed. Your work should show how you directed AI and applied critical thinking.",
            rationale: "Extensive AI use is permitted within the assignment goals."
          },
          {
            id: "aias-5",
            status: "required",
            badge: "5",
            label: "AIAS 5: Exploration",
            summary: "Use AI creatively to solve the task, generate insights, or explore new approaches as part of the assessment design.",
            rationale: "Creative AI exploration is required or expected for this assignment."
          }
        ]
      },
      {
        id: "tools",
        icon: "tools",
        label: "Tools and software",
        shortCode: "TOOL",
        prompt: "Calculators, software, plugins, and apps",
        defaultOption: "approved-software",
        options: [
          {
            id: "no-tools",
            status: "notPermitted",
            label: "No tools beyond provided materials",
            summary: "Do not use calculators, apps, plugins, software, or automation unless explicitly provided by the instructor.",
            rationale: "External tools and software are not permitted."
          },
          {
            id: "basic-calculator",
            status: "limited",
            label: "Basic calculator only",
            summary: "A basic calculator may be used, but symbolic, programmable, networked, or AI-enabled tools are not allowed.",
            rationale: "Calculator use is limited to basic computation."
          },
          {
            id: "approved-software",
            status: "limited",
            label: "Approved software only",
            summary: "Use only the software, plugins, datasets, or platforms named in the assignment instructions.",
            rationale: "Tool use is limited to approved software."
          },
          {
            id: "professional-tools",
            status: "permitted",
            label: "Professional tools allowed",
            summary: "Relevant professional tools may be used when the method, settings, and outputs are documented as required.",
            rationale: "Professional tool use is permitted with documentation."
          }
        ]
      },
      {
        id: "data",
        icon: "data",
        label: "Data and materials",
        shortCode: "DATA",
        prompt: "Datasets, samples, media, and sensitive information",
        defaultOption: "provided-data",
        options: [
          {
            id: "provided-data",
            status: "limited",
            label: "Provided data only",
            summary: "Use only the dataset, samples, case materials, media, or files supplied with the assignment.",
            rationale: "Data and materials are limited to those provided for the assignment."
          },
          {
            id: "public-data",
            status: "permitted",
            label: "Public data allowed",
            summary: "Public datasets or openly licensed materials may be used when cited and handled according to course requirements.",
            rationale: "Public data use is permitted with citation."
          },
          {
            id: "collect-data",
            status: "limited",
            label: "Collect data with approval",
            summary: "New data collection is allowed only when the assignment, instructor, and any required review process permit it.",
            rationale: "Data collection is limited to approved methods."
          },
          {
            id: "no-sensitive-data",
            status: "notPermitted",
            label: "No sensitive data",
            summary: "Do not enter private, protected, confidential, or sensitive information into external tools or shared documents.",
            rationale: "Sensitive data use in external tools is not permitted."
          }
        ]
      },
      {
        id: "citation",
        icon: "citation",
        label: "Citation and disclosure",
        shortCode: "CITE",
        prompt: "Attribution, acknowledgments, and process notes",
        defaultOption: "cite-all",
        options: [
          {
            id: "cite-all",
            status: "required",
            label: "Citations required",
            summary: "Cite all outside sources, tools, data, media, and substantial assistance according to the requested citation style.",
            rationale: "Citation and disclosure are required for this assignment."
          },
          {
            id: "disclose-ai-help",
            status: "required",
            label: "Disclose AI or help",
            summary: "Disclose AI use, outside help, peer feedback, or tool assistance in the format requested by the instructor.",
            rationale: "Disclosure of AI use or outside assistance is required."
          },
          {
            id: "process-note",
            status: "limited",
            label: "Brief process note",
            summary: "A short note naming sources, tools, collaborators, or decision points is sufficient unless otherwise stated.",
            rationale: "Disclosure is limited to a brief process note."
          },
          {
            id: "no-outside-sources",
            status: "notPermitted",
            label: "No outside sources",
            summary: "Do not use outside sources. Citations should only refer to materials explicitly allowed in the assignment.",
            rationale: "Outside sources are not permitted."
          }
        ]
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
