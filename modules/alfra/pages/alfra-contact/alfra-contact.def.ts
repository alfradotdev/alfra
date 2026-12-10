// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Alfra Contact",
  module: "alfra",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "ac_006",
      element: SECTION,
      data: { label: "Contact", class: "py-16" },
      elements: [
        {
          node: "ac_005",
          element: ROW,
          data: {
            layout: "[50,50]",
            spacing: "3",
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "top",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "ac_002",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ac_001",
                  element: MARKDOWN,
                  data: {
                    label: "Contact info",
                    value: `# Contact

Have a project, an idea, or a question about Loopar? Send me a message and I'll get back to you.

**Email**
[hello@alfra.dev](mailto:hello@alfra.dev)

**Elsewhere**
- [GitHub](https://github.com/alfradev)
- [X / Twitter](https://x.com/alfradev)
- [LinkedIn](https://www.linkedin.com/in/alfradev)
- [YouTube](https://www.youtube.com/@alfradev)

## Good fits

- Business software on Loopar or ERPNext
- Websites for service companies, with quoting tools built in
- Loopar consulting and contributions
`,
                  },
                },
              ],
            },
            {
              node: "ac_004",
              element: COL,
              data: {},
              elements: [
                { node: "ac_003", element: CONTACT_FORM, data: { entity: "Contact Form" } },
              ],
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
});
