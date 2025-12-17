import type { Template } from "./types"
import { nanoid } from "nanoid"

export const templates: Template[] = [
  {
    id: "blank",
    name: "Blank Document",
    thumbnail: "/blank-document.png",
    document: {
      title: "Untitled Document",
      pages: [
        {
          id: nanoid(),
          name: "Page 1",
          sections: [
            {
              id: nanoid(),
              columns: [
                {
                  id: nanoid(),
                  blocks: [],
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "resume",
    name: "Professional Resume",
    thumbnail: "/professional-resume-template.png",
    document: {
      title: "My Resume",
      pages: [
        {
          id: nanoid(),
          name: "Resume",
          sections: [
            {
              id: nanoid(),
              columns: [
                {
                  id: nanoid(),
                  blocks: [
                    {
                      id: nanoid(),
                      type: "heading",
                      content: { text: "John Doe", level: 1 },
                      style: { textAlign: "center", fontSize: "36px", fontWeight: "bold" },
                    },
                    {
                      id: nanoid(),
                      type: "text",
                      content: { text: "Full Stack Developer" },
                      style: { textAlign: "center", fontSize: "18px" },
                    },
                    {
                      id: nanoid(),
                      type: "divider",
                      content: {},
                    },
                  ],
                },
              ],
            },
            {
              id: nanoid(),
              columns: [
                {
                  id: nanoid(),
                  blocks: [
                    {
                      id: nanoid(),
                      type: "heading",
                      content: { text: "Experience", level: 2 },
                      style: { fontSize: "24px", fontWeight: "bold" },
                    },
                    {
                      id: nanoid(),
                      type: "timeline",
                      content: {
                        items: [
                          {
                            title: "Senior Developer",
                            company: "Tech Corp",
                            date: "2020 - Present",
                            description: "Led team of 5 developers",
                          },
                          {
                            title: "Developer",
                            company: "StartupXYZ",
                            date: "2018 - 2020",
                            description: "Built core product features",
                          },
                        ],
                      },
                    },
                  ],
                },
              ],
            },
            {
              id: nanoid(),
              columns: [
                {
                  id: nanoid(),
                  blocks: [
                    {
                      id: nanoid(),
                      type: "heading",
                      content: { text: "Skills", level: 2 },
                      style: { fontSize: "24px", fontWeight: "bold" },
                    },
                    {
                      id: nanoid(),
                      type: "skills",
                      content: {
                        skills: ["React", "TypeScript", "Node.js", "Python", "SQL", "AWS"],
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "portfolio",
    name: "Portfolio Page",
    thumbnail: "/portfolio-website-template.png",
    document: {
      title: "My Portfolio",
      pages: [
        {
          id: nanoid(),
          name: "Portfolio",
          sections: [
            {
              id: nanoid(),
              columns: [
                {
                  id: nanoid(),
                  blocks: [
                    {
                      id: nanoid(),
                      type: "heading",
                      content: { text: "Welcome to My Portfolio", level: 1 },
                      style: { textAlign: "center", fontSize: "48px", fontWeight: "bold" },
                    },
                    {
                      id: nanoid(),
                      type: "text",
                      content: { text: "I create beautiful digital experiences" },
                      style: { textAlign: "center", fontSize: "20px" },
                    },
                  ],
                },
              ],
              style: { padding: "80px 20px", backgroundColor: "#1a1a1a" },
            },
          ],
        },
      ],
    },
  },
  {
    id: "proposal",
    name: "Business Proposal",
    thumbnail: "/business-proposal-template.png",
    document: {
      title: "Business Proposal",
      pages: [
        {
          id: nanoid(),
          name: "Proposal",
          sections: [
            {
              id: nanoid(),
              columns: [
                {
                  id: nanoid(),
                  blocks: [
                    {
                      id: nanoid(),
                      type: "heading",
                      content: { text: "Project Proposal", level: 1 },
                      style: { fontSize: "36px", fontWeight: "bold" },
                    },
                    {
                      id: nanoid(),
                      type: "text",
                      content: { text: "Prepared for: Client Name" },
                      style: { fontSize: "16px" },
                    },
                    {
                      id: nanoid(),
                      type: "divider",
                      content: {},
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  },
]
