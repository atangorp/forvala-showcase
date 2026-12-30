// =====================================================================
// FORVALA OPENGRAPH PREVIEW (WHITE HERO AESTHETIC - 1200x630)
// =====================================================================

#set page(
  width: 1200pt,
  height: 630pt,
  margin: 0pt,
  fill: rgb("#fafafa"),
)

#set text(
  font: ("Helvetica Neue", "Helvetica", "Arial"),
  fill: rgb("#09090b"),
)

// Background Grid Lines
#let canvas-grid() = {
  for x in range(0, 13) {
    place(top + left, dx: x * 100pt, line(start: (0pt, 0pt), end: (0pt, 630pt), stroke: 0.5pt + rgb("#eeeeee")))
  }
  for y in range(0, 8) {
    place(top + left, dy: y * 90pt, line(start: (0pt, 0pt), end: (1200pt, 0pt), stroke: 0.5pt + rgb("#eeeeee")))
  }
}

#canvas-grid()

#place(top + left, dx: 70pt, dy: 55pt)[
  #block(width: 660pt)[
    // Header Tag & Status
    #grid(
      columns: (auto, auto),
      gutter: 14pt,
      align: horizon,
      [
        #rect(
          stroke: 1pt + rgb("#e4e4e7"),
          radius: 999pt,
          fill: rgb("#ffffff"),
          inset: (x: 14pt, y: 8pt),
          [
            #grid(
              columns: (auto, auto),
              gutter: 8pt,
              align: horizon,
              [
                #rect(
                  fill: rgb("#09090b"),
                  radius: 4pt,
                  width: 16pt,
                  height: 16pt,
                  inset: 2pt,
                  align(center + horizon)[#text(size: 9pt, weight: "bold", fill: white)[F]]
                )
              ],
              [
                #text(size: 11pt, weight: "bold", fill: rgb("#09090b"), tracking: 2pt)[
                  FORVALA · PORTFOLIO
                ]
              ]
            )
          ]
        )
      ],
      [
        #rect(
          stroke: 1pt + rgb("#bbf7d0"),
          radius: 999pt,
          fill: rgb("#f0fdf4"),
          inset: (x: 12pt, y: 7pt),
          [
            #grid(
              columns: (auto, auto),
              gutter: 6pt,
              align: horizon,
              [
                #circle(radius: 3.5pt, fill: rgb("#16a34a"))
              ],
              [
                #text(size: 10pt, weight: "bold", fill: rgb("#15803d"), tracking: 1.5pt)[
                  AVAILABLE
                ]
              ]
            )
          ]
        )
      ]
    )

    #v(24pt)

    // Hero Title
    #text(size: 78pt, weight: "bold", fill: rgb("#09090b"), tracking: -3pt)[
      FORVALA.
    ]

    #v(8pt)

    // Subtitle
    #text(size: 26pt, weight: "bold", fill: rgb("#18181b"))[
      Fathan Orvala
    ]
    #h(6pt)
    #text(size: 22pt, weight: "regular", fill: rgb("#71717a"))[
      — Artificial Intelligence Trainer
    ]

    #v(14pt)

    // Bio paragraph
    #par(leading: 0.6em)[
      #text(size: 14.5pt, fill: rgb("#52525b"))[
        Mahasiswa Teknik Informatika Universitas Negeri Surabaya. Spesialisasi dalam Computer Vision, Deep Learning, dan Sistem Rekayasa Alur Kerja.
      ]
    ]

    #v(20pt)

    // Tech badges
    #grid(
      columns: (auto, auto, auto, auto),
      gutter: 8pt,
      [
        #rect(
          stroke: 1pt + rgb("#e4e4e7"),
          radius: 6pt,
          fill: rgb("#ffffff"),
          inset: (x: 10pt, y: 6pt),
          text(size: 10.5pt, font: ("Menlo", "Courier New"), weight: "medium", fill: rgb("#27272a"))[PyTorch & YOLO]
        )
      ],
      [
        #rect(
          stroke: 1pt + rgb("#e4e4e7"),
          radius: 6pt,
          fill: rgb("#ffffff"),
          inset: (x: 10pt, y: 6pt),
          text(size: 10.5pt, font: ("Menlo", "Courier New"), weight: "medium", fill: rgb("#27272a"))[Computer Vision]
        )
      ],
      [
        #rect(
          stroke: 1pt + rgb("#e4e4e7"),
          radius: 6pt,
          fill: rgb("#ffffff"),
          inset: (x: 10pt, y: 6pt),
          text(size: 10.5pt, font: ("Menlo", "Courier New"), weight: "medium", fill: rgb("#27272a"))[CLASSINFY Platform]
        )
      ],
      [
        #rect(
          stroke: 1pt + rgb("#e4e4e7"),
          radius: 6pt,
          fill: rgb("#ffffff"),
          inset: (x: 10pt, y: 6pt),
          text(size: 10.5pt, font: ("Menlo", "Courier New"), weight: "medium", fill: rgb("#27272a"))[n8n Automation]
        )
      ]
    )

    #v(20pt)

    // Stats bar
    #line(length: 100%, stroke: 0.5pt + rgb("#e4e4e7"))
    #v(10pt)
    #grid(
      columns: (1fr, 1fr, 1.2fr),
      gutter: 14pt,
      [
        #text(size: 19pt, weight: "bold", fill: rgb("#09090b"))[2+] \
        #text(size: 9.5pt, font: ("Menlo", "Courier New"), fill: rgb("#71717a"))[YEARS FOCUS]
      ],
      [
        #text(size: 19pt, weight: "bold", fill: rgb("#09090b"))[3] \
        #text(size: 9.5pt, font: ("Menlo", "Courier New"), fill: rgb("#71717a"))[SINTA PUBS]
      ],
      [
        #text(size: 19pt, weight: "bold", fill: rgb("#09090b"))[4+] \
        #text(size: 9.5pt, font: ("Menlo", "Courier New"), fill: rgb("#71717a"))[MAJOR SYSTEMS]
      ]
    )
  ]
]

// Right: Photo Card (White aesthetic matching Hero)
#place(top + right, dx: -70pt, dy: 55pt)[
  #rect(
    width: 360pt,
    height: 520pt,
    stroke: 1.5pt + rgb("#e4e4e7"),
    radius: 20pt,
    fill: rgb("#ffffff"),
    inset: 16pt,
    [
      #grid(
        columns: 1fr,
        rows: (1fr, auto),
        gutter: 12pt,
        align: (center, center),
        [
          #block(
            width: 100%,
            height: 100%,
            radius: 14pt,
            fill: rgb("#f4f4f5"),
            stroke: 0.5pt + rgb("#e4e4e7"),
            clip: true,
            [
              #image("../public/images/foto_fathan.png", width: 100%, height: 100%, fit: "cover")
            ]
          )
        ],
        [
          #grid(
            columns: (1fr, auto),
            align: horizon,
            [
              #text(size: 9.5pt, font: ("Menlo", "Courier New"), weight: "bold", fill: rgb("#71717a"), tracking: 1.5pt)[
                FIG. 01 / AI.TRAINER
              ]
            ],
            [
              #rect(
                fill: rgb("#09090b"),
                radius: 4pt,
                inset: (x: 8pt, y: 3pt),
                text(size: 8.5pt, font: ("Menlo", "Courier New"), weight: "bold", fill: white)[
                  FORVALA
                ]
              )
            ]
          )
        ]
      )
    ]
  )
]

// Bottom domain watermark
#place(bottom + left, dx: 70pt, dy: -20pt)[
  #text(size: 10pt, font: ("Menlo", "Courier New"), fill: rgb("#a1a1aa"), tracking: 2pt)[
    FORVALA.ME
  ]
]
