// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Alfra Blog",
  module: "alfra",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "ab_005",
      element: SECTION,
      data: { label: "Blog header", class: "pt-16 pb-4" },
      elements: [
        {
          node: "ab_004",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10" },
          elements: [
            {
              node: "ab_001",
              element: HEADING,
              data: {
                text: "Blog",
                class: "text-primary uppercase tracking-wider text-sm font-semibold",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "ab_002",
              element: HEADING,
              data: { text: "Writing", class: "mb-3", level: "h1", size: "display" },
            },
            {
              node: "ab_003",
              element: PARAGRAPH,
              data: {
                text: "Build-in-public notes: architecture decisions, lessons from shipping to real businesses, and the road from Honduras to Boston.",
                class: "text-muted-foreground max-w-2xl mx-auto",
              },
            },
          ],
        },
      ],
    },
    {
      node: "ab_007",
      element: SECTION,
      data: { label: "Blog list", class: "pb-16" },
      elements: [
        {
          node: "ab_006",
          element: COLLECTION,
          data: {
            options: "Post",
            columns: 3,
            page_size: 9,
            empty_message: "No posts yet — the first one is coming soon.",
          },
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
});
