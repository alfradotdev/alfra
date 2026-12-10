// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Alfra About",
  module: "alfra",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "aa_006",
      element: SECTION,
      data: { label: "About", class: "py-16" },
      elements: [
        {
          node: "aa_005",
          element: ROW,
          data: {
            layout: "[55,45]",
            spacing: "3",
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "center",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "aa_002",
              element: COL,
              data: { animation: "fade-right" },
              elements: [
                {
                  node: "aa_001",
                  element: MARKDOWN,
                  data: {
                    label: "About me",
                    value: `# About me

I'm **Alfredo Ramirez Diaz**, a full-stack developer living in Massachusetts, near Boston.

I studied **Computer Engineering at UNITEC** in Honduras. My first serious work was in PHP with Yii2's MVC; later I spent years building business systems on **Frappe and ERPNext** — that's where [Ren POS](/projects), my restaurant point of sale, comes from.

Over time I kept writing the same plumbing again and again: models, forms, permissions, APIs, deployment. So I started [**Loopar**](https://loopar.build) — an open-source meta-framework where you define an entity once and get the database, the REST API, the forms and the views. This site is itself a Loopar app.

## What drives me

I'm motivated by automation and by tools that give people back their time. I also want to show other developers from Honduras, and from anywhere with fewer opportunities, that you can build serious software from wherever you start.

## Outside the code

I film planes, birds and New England landscapes under **Ardframes** — the same patience it takes to wait for the right light helps with hard bugs.`,
                  },
                },
              ],
            },
            {
              node: "aa_004",
              element: COL,
              data: { animation: "fade-left" },
              elements: [
                {
                  node: "aa_003",
                  element: IMAGE,
                  data: {
                    background_image: [
                      { name: "alfra-route.svg", type: "image", src: "/assets/public/alfra-route.svg" },
                    ],
                    background_size: "contain",
                    aspect_ratio: "4:3",
                    class: "p-0",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "aa_023",
      element: SECTION,
      data: { label: "Toolbox", class: "py-12" },
      elements: [
        {
          node: "aa_009",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10" },
          elements: [
            {
              node: "aa_007",
              element: HEADING,
              data: {
                text: "Toolbox",
                class: "text-primary uppercase tracking-wider text-sm font-semibold",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "aa_008",
              element: HEADING,
              data: { text: "What I work with", class: "mb-3", level: "h1", size: "display" },
            },
          ],
        },
        {
          node: "aa_022",
          element: ROW,
          data: {
            layout: "[25,25,25,25]",
            spacing: "2",
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "stretch",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "aa_012",
              element: COL,
              data: {},
              elements: [
                {
                  node: "aa_011",
                  element: PANEL,
                  data: {
                    label: "Tool panel Languages",
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    class: "p-6 h-full",
                  },
                  elements: [
                    {
                      node: "aa_010",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Code",
                        text: "JavaScript / TypeScript, Python, PHP, SQL",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Languages",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "aa_015",
              element: COL,
              data: {},
              elements: [
                {
                  node: "aa_014",
                  element: PANEL,
                  data: {
                    label: "Tool panel Frontend",
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    class: "p-6 h-full",
                  },
                  elements: [
                    {
                      node: "aa_013",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Layout",
                        text: "React, Vite, Tailwind, shadcn/ui, SSR",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Frontend",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "aa_018",
              element: COL,
              data: {},
              elements: [
                {
                  node: "aa_017",
                  element: PANEL,
                  data: {
                    label: "Tool panel Backend",
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    class: "p-6 h-full",
                  },
                  elements: [
                    {
                      node: "aa_016",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Server",
                        text: "Node.js, Express, Knex, Frappe, Yii2",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Backend",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "aa_021",
              element: COL,
              data: {},
              elements: [
                {
                  node: "aa_020",
                  element: PANEL,
                  data: {
                    label: "Tool panel Ops",
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    class: "p-6 h-full",
                  },
                  elements: [
                    {
                      node: "aa_019",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Rocket",
                        text: "PM2, Caddy, versioned releases, Cloudinary, Stripe",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Ops",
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
  ],
  translations: "{\"es\":{\"aa_006\":{\"label\":{\"value\":\"Acerca de\",\"source\":\"58e096de\",\"machine\":true}},\"aa_001\":{\"value\":{\"value\":\"# Sobre mí\\n\\nSoy **Alfredo Ramirez Diaz**, un desarrollador full-stack que vive en Massachusetts, cerca de Boston.\\n\\nEstudié **Ingeniería en Computación en UNITEC** en Honduras. Mi primer trabajo serio fue en PHP con el MVC de Yii2; después pasé años construyendo sistemas empresariales con **Frappe y ERPNext** — de ahí viene [Ren POS](/projects), mi punto de venta para restaurantes.\\n\\nCon el tiempo seguí escribiendo la misma plomería una y otra vez: modelos, formularios, permisos, APIs, despliegue. Así que empecé [**Loopar**](https://loopar.build) — un meta-framework de código abierto donde defines una entidad una vez y obtienes la base de datos, la API REST, los formularios y las vistas. Este sitio es en sí mismo una app de Loopar.\\n\\n## Qué me motiva\\n\\nMe motiva la automatización y las herramientas que devuelven tiempo a las personas. También quiero mostrar a otros desarrolladores de Honduras, y de cualquier lugar con menos oportunidades, que se puede construir software serio desde donde sea que empieces.\\n\\n## Fuera del código\\n\\nGrabo aviones, pájaros y paisajes de Nueva Inglaterra bajo **Ardframes** — la misma paciencia que se necesita para esperar la luz adecuada ayuda con los bugs difíciles.\",\"source\":\"bc942d8f\",\"machine\":true}},\"aa_023\":{\"label\":{\"value\":\"Herramientas\",\"source\":\"239a9538\",\"machine\":true}},\"aa_007\":{\"text\":{\"value\":\"Herramientas\",\"source\":\"239a9538\",\"machine\":true}},\"aa_008\":{\"text\":{\"value\":\"Con qué trabajo\",\"source\":\"59d4b53b\",\"machine\":true}},\"aa_010\":{\"text\":{\"value\":\"JavaScript / TypeScript, Python, PHP, SQL\",\"source\":\"0103a8f8\",\"machine\":true},\"title\":{\"value\":\"Lenguajes\",\"source\":\"0c632e38\",\"machine\":true}},\"aa_013\":{\"text\":{\"value\":\"React, Vite, Tailwind, shadcn/ui, SSR\",\"source\":\"6f1bd7a8\",\"machine\":true},\"title\":{\"value\":\"Frontend\",\"source\":\"35e2889d\",\"machine\":true}},\"aa_016\":{\"text\":{\"value\":\"Node.js, Express, Knex, Frappe, Yii2\",\"source\":\"f92f7289\",\"machine\":true},\"title\":{\"value\":\"Backend\",\"source\":\"56cdb9ef\",\"machine\":true}},\"aa_019\":{\"text\":{\"value\":\"PM2, Caddy, lanzamientos versionados, Cloudinary, Stripe\",\"source\":\"dbfed0a3\",\"machine\":true},\"title\":{\"value\":\"Operaciones\",\"source\":\"1aad313b\",\"machine\":true}}}}",
  __ENTITY__: "Page Builder",
});
