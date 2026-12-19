/* ==========================================================
   HOW TO EDIT THIS FILE (this is the only file you change)
   1. Each link is one line like this:
      {title:"Name students will see", url:"file-name.html", note:"Short description"},
   2. Every line must end with a comma. Keep the quote marks.
   3. url can be:
      - a test file in this repository:  "test-2.html"
      - a PDF or worksheet you uploaded:  "grammar-booklet.pdf"
      - another website:                  "https://example.com/page"
   4. To add a new menu, copy one whole {name:"...", ...} block
      and change the name.
   Name your files in lowercase with hyphens and no spaces.
   ========================================================== */

const SITE={
  title:"English Practice Hub",
  subtitle:"Mrs. Banitsiotou",
  welcome:"Choose a menu to find practice tests, reading practice, and grammar exercises."
};

const SECTIONS=[
  {name:"Practice Tests", intro:"Full-length practice. Your score and the explanations appear after you submit.", items:[
    {title:"SAT Reading and Writing Practice Test 1", url:"practice-test-1.html", note:"27 questions across all four skill areas."},
    // {title:"SAT Practice Test 2: Boundaries and Transitions", url:"test-2.html", note:"27 questions."},
  ]},
  {name:"Reading Practice", intro:"Reading texts with questions.", items:[
    // {title:"Article title", url:"https://example.com/article", note:"Read the text, then answer the questions."},
  ]},
  {name:"Grammar", intro:"Exercises on sentence structure, punctuation, and agreement.", items:[
    // {title:"Fragments, run-ons, and comma splices", url:"grammar-booklet.pdf", note:"Worksheet."},
  ]},
  {name:"More", intro:"", items:[
  ]},
  {name:"Vocabulary practice", intro:"", items:[
  ]}
];
