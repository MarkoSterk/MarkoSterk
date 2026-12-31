// The projects shown on the page, in this order.
//
// To add one, copy a block from { to }, paste it where you want it and change the text.
//   name   title of the project
//   about  short line under the title, such as the language (optional)
//   text   one to three sentences
//   links  "label": "address", as many as you like

const PROJECTS = [
  {
    name: "Institute of Physiology website",
    about: "Built with Patera, my own framework",
    text: "I built the website of the Institute of Physiology at the University of Maribor, in English and Slovenian. It presents the lab, its team, publications, news and research projects.",
    links: {
      "Visit physio-mb.si": "https://physio-mb.si",
    },
  },
  {
    name: "Patera",
    about: "Python, beta",
    text: "An async-first web framework with class-based controllers, dependency injection and typed configuration. Optional packages add databases, authentication, scheduled tasks, an admin dashboard and desktop windows.",
    links: {
      "Patera docs": "https://patera.markosterk.com",
      "Patera code": "https://github.com/MarkoSterk/patera",
    },
  },
  {
    name: "JoltUI",
    about: "TypeScript",
    text: "A small framework for single-page applications built on the browser's own custom elements. It has decorators, routing and reactive partial updates, and needs no virtual DOM.",
    links: {
      "JoltUI docs": "https://joltui.markosterk.com",
      "JoltUI code": "https://github.com/MarkoSterk/joltui",
    },
  },
  {
    name: "Plumbline",
    about: "Python, built with Patera",
    text: "A desktop workbench for testing HTTP APIs, with collections, environments and a runner. Everything you save stays on your computer.",
    links: {
      "Plumbline docs": "https://plumbline.markosterk.com",
      "Plumbline code": "https://github.com/MarkoSterk/plumbline",
    },
  },
];
