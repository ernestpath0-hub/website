
import type { CurriculumLesson, LearningLesson } from '@/types/academy';

export const curriculumLesson: CurriculumLesson = {
  slug: 'html-document-structure',
  title: 'HTML Document Structure',
  duration: '45 min',
  level: 'Beginner',
  status: 'available',
  objective:
    'Build a valid HTML5 document and understand the purpose of the doctype, html, head, body, metadata, character encoding, viewport and page title.',
};

export const learningLesson: LearningLesson = {
  slug: 'html-document-structure',
  title: 'HTML Document Structure',
  module: 'HTML Foundations',
  duration: '45 min',
  level: 'Beginner',
  objective:
    'Build a valid HTML5 document and understand how browsers interpret the document declaration, root element, head, body and metadata.',

  sections: [
    {
      id: 'why-document-structure',
      title: 'Why does an HTML document need a structure?',
      body: `Imagine opening the homepage of an online training institute. You see a logo, navigation menu, course information, student testimonials and a contact section.

A browser needs to understand how this information is organized. It needs to know which content describes the document, which information belongs in the browser tab, and which content should be displayed on the webpage.

HTML document structure provides this organization.

An HTML document is a text file written using HyperText Markup Language (HTML). The browser reads, or parses, this document and builds a Document Object Model (DOM), which represents the page as a tree of objects.

Think of an HTML document like a building:
- The document declaration tells the browser which HTML standard to use.
- The html element is the outer structure of the document.
- The head contains document information and resource references.
- The body contains the page content presented to visitors.

A well-structured HTML document makes your website easier to understand, maintain, debug and extend.`,
      example: `An online course website may contain:

Document information:
- Page title: MERN Stack Course | ErnestPath
- Character encoding: UTF-8
- Mobile viewport configuration
- Description for search engines
- Stylesheet reference

Visible webpage content:
- Header and logo
- Navigation links
- Course introduction
- Course modules
- Enquiry form
- Footer`,
    },
    {
      id: 'html5-doctype',
      title: 'DOCTYPE: tell the browser to use modern HTML',
      body: `DOCTYPE stands for Document Type Declaration.

The declaration <!DOCTYPE html> appears at the beginning of a modern HTML document. It tells the browser to use standards mode, so the page is interpreted using modern web standards rather than legacy quirks mode.

Important distinction: DOCTYPE is not an HTML element. It is a declaration.

HTML5 uses a deliberately simple declaration:

<!DOCTYPE html>

Place it before the html element. It is not case-sensitive, but writing it in uppercase is the conventional style.

What is quirks mode?

Quirks mode is a legacy browser rendering mode retained for compatibility with older websites. It can cause some layout and CSS behaviour to differ from modern standards.

For new websites, always begin with <!DOCTYPE html>.`,
      example: `Correct:

<!DOCTYPE html>
<html lang="en">
  ...
</html>

Incorrect order:

<html lang="en">
  <!DOCTYPE html>
  ...
</html>

The declaration belongs before the root html element.`,
    },
    {
      id: 'html-root-element',
      title: 'The html element: the root of your document',
      body: `The <html> element is called the root element because all other HTML elements belong inside it, except for the document type declaration.

A typical document begins with <html> and ends with </html>.

The lang attribute identifies the primary language of the document. For example:
- lang="en" means English.
- lang="te" means Telugu.
- lang="hi" means Hindi.

Why is the lang attribute important?

1. Accessibility: screen readers can use the declared language to choose appropriate pronunciation.
2. Search engines: language information can help systems understand the page.
3. Browser features: translation and language processing tools can use this information.
4. Maintainability: developers can understand the intended language of the document.

Use a language tag that reflects the actual primary language of the page. A multilingual page can also identify language changes on individual elements later in your HTML journey.`,
      example: `English website:

<html lang="en">

Telugu website:

<html lang="te">

Hindi website:

<html lang="hi">

For an English course website that contains a Telugu quotation, the document can use lang="en" while the quotation itself can later be marked lang="te".`,
    },
    {
      id: 'head-vs-body',
      title: 'The head and body: information versus visible content',
      body: `The two most important sections inside the html element are <head> and <body>.

The head element contains metadata and references that describe or help configure the document. Metadata means information about the webpage rather than the main content visitors read.

Common head content includes:
- The page title.
- Character encoding.
- Viewport settings.
- Search description metadata.
- Links to CSS stylesheets.
- References to certain scripts and icons.

The body element contains the actual document content that forms the webpage.

Examples of body content:
- Headings and paragraphs.
- Images and links.
- Navigation and course cards.
- Tables and forms.
- Buttons and other interactive content.

A useful rule:

HEAD = information about the document.
BODY = content of the document.

Not every element inside head is visible on the page. The title, for example, normally appears in the browser tab rather than as a heading inside the webpage.`,
      example: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Our Courses</title>
    <meta charset="UTF-8">
  </head>

  <body>
    <h1>Explore Our Courses</h1>
    <p>Learn practical development skills.</p>
  </body>
</html>

The browser tab displays "Our Courses".
The webpage displays "Explore Our Courses" and the paragraph.`,
    },
    {
      id: 'metadata-charset',
      title: 'Metadata and UTF-8 character encoding',
      body: `Metadata is information that describes a document or provides instructions about how it should be processed.

One of the most important metadata declarations is:

<meta charset="UTF-8">

Character encoding is the system used to represent text as bytes that computers can store and process.

UTF-8 is a Unicode character encoding capable of representing characters from many writing systems, including English, Telugu, Hindi and many other languages, as well as symbols and emoji.

Why use UTF-8?

Imagine your institute website contains:
- English: Welcome to our institute.
- Telugu: మా సంస్థకు స్వాగతం.
- Hindi: हमारे संस्थान में आपका स्वागत है।
- Symbol: ₹

Without the correct character encoding, some text may display incorrectly.

Place the charset declaration near the beginning of the head section so the browser can identify the encoding early.

The charset declaration does not translate text. It tells the browser how the document's characters are encoded.`,
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Multilingual Institute</title>
</head>
<body>
  <h1>Welcome!</h1>
  <p>మా సంస్థకు స్వాగతం.</p>
  <p>₹ 15,000</p>
</body>
</html>`,
    },
    {
      id: 'viewport-responsive',
      title: 'Viewport metadata: prepare your page for mobile devices',
      body: `The viewport is the visible area of a webpage inside a browser window.

A desktop monitor and a mobile phone have very different screen dimensions. A webpage should adapt to the available screen rather than behave as if every visitor is using a desktop.

This common metadata declaration helps browsers use the device's layout width as the page's viewport width:

<meta name="viewport" content="width=device-width, initial-scale=1.0">

Understand each part:

name="viewport"
Identifies the metadata as viewport configuration.

width=device-width
Sets the layout viewport width to the device's CSS pixel width.

initial-scale=1.0
Sets the initial zoom level to 1, or the default scale.

This declaration is an important foundation for responsive web design. However, it does not automatically make a website responsive. You will later use CSS media queries, flexible layouts, relative units and responsive images to make content adapt to different screens.

Avoid disabling user zoom. Visitors should be able to enlarge content when they need to.`,
      example: `Mobile-friendly document head:

<head>
  <meta charset="UTF-8">
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >
  <title>ErnestPath Academy</title>
</head>

Without appropriate viewport configuration, a mobile browser may use a wider layout viewport and scale the page down, making text appear very small.`,
    },
    {
      id: 'title-and-description',
      title: 'Page title and meta description',
      body: `The <title> element defines the document title. Browsers commonly display it in the browser tab, bookmarks and browsing history.

For example:

<title>MERN Stack Course | ErnestPath Academy</title>

A good title should describe the specific page. Avoid using the same vague title on every page.

The meta description provides a short summary of the page:

<meta name="description" content="Learn HTML, CSS, JavaScript, React and Node.js through practical projects.">

Search engines may use this description as a search-result snippet, but they can choose different text depending on the search query.

Important difference:
- title: the document's title.
- meta description: a summary of the document.
- h1: a heading that belongs to the visible page content.

These three are related, but they are not interchangeable.

SEO (Search Engine Optimization) is the practice of improving a website's visibility in organic search results. Clear page titles and useful descriptions are part of good on-page SEO, but they do not guarantee a particular search ranking.`,
      example: `For a course details page:

<title>Full Stack Web Development Course | ErnestPath</title>

<meta
  name="description"
  content="Explore our practical full stack web development course covering HTML, CSS, JavaScript, React and Node.js."
>

Visible page heading:

<h1>Full Stack Web Development Course</h1>

Each element has a different job.`,
    },
    {
      id: 'complete-html5-document',
      title: 'Put everything together: a complete HTML5 boilerplate',
      body: `A boilerplate is a reusable starting structure for a new file or project.

Professional developers do not need to reinvent the basic document structure every time they create a page. They begin with a reliable HTML5 boilerplate and then add the page-specific content.

Let's build the foundation of an online training institute website.

Read the example from top to bottom:
1. DOCTYPE activates standards mode.
2. html identifies the root document and its language.
3. head contains metadata and the page title.
4. body contains the content visitors see.

The indentation is for readability. Browsers can parse valid HTML even if whitespace and indentation differ, but consistent indentation makes nested elements easier to inspect and debug.

The starter code below is a complete document. You can save it as index.html and open it directly in a browser.`,
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >
  <meta
    name="description"
    content="Learn practical web development at ErnestPath Academy."
  >
  <title>ErnestPath Academy | Learn Web Development</title>
</head>
<body>
  <header>
    <h1>ErnestPath Academy</h1>
    <p>Build skills through practical learning.</p>
  </header>

  <main>
    <h2>Explore Our Courses</h2>
    <p>Start learning HTML, CSS and JavaScript.</p>
  </main>

  <footer>
    <p>© 2026 ErnestPath Academy</p>
  </footer>
</body>
</html>`,
    },
    {
      id: 'common-document-mistakes',
      title: 'Common mistakes and how to debug them',
      body: `Beginners often make a few predictable mistakes when creating an HTML document.

Mistake 1: Forgetting the DOCTYPE.
The browser may enter quirks mode. Start the document with <!DOCTYPE html>.

Mistake 2: Putting visible page content inside head.
Place content such as headings, paragraphs and images inside body.

Mistake 3: Forgetting the viewport metadata.
The page may not use the expected mobile layout viewport.

Mistake 4: Forgetting the title.
The browser tab may show an unhelpful default title or the file name.

Mistake 5: Using the wrong character encoding.
Special characters and text from different languages may display incorrectly.

Mistake 6: Incorrect nesting.
Keep the document hierarchy clear: head and body belong inside html.

How can you inspect your work?

- Open the file in a browser to see the rendered page.
- Right-click and choose View Page Source to inspect the original HTML source.
- Open Developer Tools and use the Elements panel to inspect the browser's DOM.
- Use the Console to notice parsing or other browser errors.
- Use an HTML validator to identify markup problems.

Remember: View Page Source shows the original document response, while the Elements panel shows the browser's current DOM. JavaScript can change the DOM after the original HTML has loaded.`,
      example: `Original source:

<body>
  <h1>Welcome</h1>
</body>

A script could later add another paragraph to the DOM.

The Elements panel may show the updated DOM, even though that paragraph was not present in the original source response.`,
    },
  ],

  starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >
  <meta
    name="description"
    content="Learn practical web development at ErnestPath Academy."
  >
  <title>ErnestPath Academy | Learn Web Development</title>
</head>
<body>
  <header>
    <h1>Welcome to ErnestPath Academy</h1>
    <p>Learn web development through practical projects.</p>
  </header>

  <main>
    <h2>Our Learning Path</h2>
    <p>Start with HTML, CSS and JavaScript.</p>
  </main>

  <footer>
    <p>© 2026 ErnestPath Academy</p>
  </footer>
</body>
</html>`,

  learningLoop: {
    explore: {
      scenario:
        'You are creating the first page of an online training institute. Your page must display a heading and course information, show a meaningful title in the browser tab, support Telugu and English text, and work properly on mobile screens. A beginner places everything inside one large head section because they think head means the top of the page.',
      question:
        'Which document structure is the best starting point for this website?',
      options: [
        'Put the title, headings, paragraphs and images inside head because it appears first.',
        'Use DOCTYPE, an html root element, a head for metadata and a body for visible page content.',
        'Use only body because modern browsers do not need head or DOCTYPE.',
        'Put the metadata inside body and the visible content outside html.',
      ],
      bestOption: 1,
      feedback: [
        'Not quite. The head contains document information and resource references, not the main visible page content.',
        'Correct. This is the standard HTML5 document structure. It separates document metadata from the content visitors see.',
        'Incorrect. Modern HTML documents should include a doctype and a clear head/body structure.',
        'Incorrect. The document content belongs inside the html root element, with metadata in head and visible content in body.',
      ],
    },

    reason: {
      why:
        'A predictable HTML document structure gives the browser the information it needs to interpret the page correctly. It also helps developers, accessibility tools and search engines understand the document. A reliable boilerplate reduces repeated setup mistakes and gives every future page a consistent foundation.',
      whenToUse: [
        'Whenever you create a new HTML page or index.html file.',
        'When building a website with multiple pages, such as Home, About, Courses and Contact.',
        'When a page title is missing or incorrect in the browser tab.',
        'When multilingual text displays incorrectly.',
        'When a website looks unexpectedly zoomed out on a mobile device.',
        'When preparing a page for search engines and accessibility tools.',
        'When debugging the difference between original HTML source and the browser DOM.',
      ],
      tradeoffs: [
        'A meta description can help describe a page in search results, but search engines may generate their own snippet.',
        'Viewport metadata is necessary for the expected mobile layout viewport, but responsive CSS is still required.',
        'The lang attribute identifies the primary language; it does not automatically translate the page.',
        'A boilerplate provides a starting point, not a guarantee that the entire document is valid, accessible or SEO-friendly.',
      ],
    },

    notice: {
      input: [
        '<!DOCTYPE html>',
        '<html lang="en">',
        '<head>',
        '<meta charset="UTF-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
        '<title>ErnestPath Academy</title>',
        '</head>',
        '<body>',
        '<h1>Learn Web Development</h1>',
        '</body>',
        '</html>',
      ],
      output: [
        'The browser uses standards mode because of the doctype.',
        'The html element is the root of the document and identifies English as the primary language.',
        'The head supplies character encoding, viewport configuration and document title.',
        'The browser tab displays ErnestPath Academy.',
        'The visible page contains the heading Learn Web Development.',
      ],
      explanation:
        'Observe the separation of responsibilities. The title belongs to the document metadata, while the h1 belongs to the visible body content. The charset declaration controls text decoding, and viewport metadata configures the mobile layout viewport. The browser parses the HTML and constructs a DOM tree from the document structure.',
    },

    experiment: {
      instruction:
        'Create a file named index.html using the starter code. Open it in your browser. Perform each experiment separately, save your file and reload the page. Before each change, predict what you think will happen. Then compare your prediction with the browser result.',
      tasks: [
        'Change the text inside <title> to "My First HTML Website". Save and reload. Observe the browser tab. Does the title appear as a visible heading inside the page?',
        'Change the h1 text inside body. Reload the page. Compare the visible result with the browser tab title.',
        'Change lang="en" to lang="te". Inspect the html element in Developer Tools. Remember that changing lang does not translate the text.',
        'Add a paragraph containing Telugu text: <p>మా సంస్థకు స్వాగతం.</p>. Confirm that it displays correctly with UTF-8 encoding.',
        `Temporarily remove the viewport meta element. Compare the mobile layout using your browser's device toolbar, then restore the element.`,
        'Move the h1 into head temporarily. Observe what happens, then move it back into body. Explain why the head and body have different responsibilities.',
        'Right-click the page and open View Page Source. Then open Developer Tools → Elements. Compare the original HTML with the current DOM.',
        'Add a meta description for your own imaginary course website. Keep the description specific to the page rather than repeating the title.',
      ],
    },

    strengthen: {
      recallPrompt:
        'Close the lesson. From memory, write the correct order of the main HTML5 document structure. Explain the purpose of DOCTYPE, html, head and body in one sentence each.',
      retrievalPrompt:
        'Without looking at the example, write a complete HTML5 boilerplate that includes UTF-8, viewport metadata, a useful title, a meta description and one visible heading. Then explain why the title and heading are not the same thing.',
    },

    transfer: {
      scenario:
        'A real training institute asks you to create the document foundation for its new website. The website will have English and Telugu content, should display correctly on mobile phones, and needs a meaningful browser tab title and search description. The developer has provided only the institute name and course information.',
      requirements: [
        'Create a complete HTML5 document using the correct document declaration and root element.',
        'Declare the primary document language.',
        'Add UTF-8 character encoding and mobile viewport metadata.',
        'Write a descriptive page title and a useful meta description.',
        'Add a visible header with the institute name, a main section with at least two course details, and a footer.',
        'Include at least one Telugu sentence and verify that it renders correctly.',
        'Keep metadata inside head and visible page content inside body.',
      ],
      successCriteria: [
        'The document begins with <!DOCTYPE html> and has one clear html root element.',
        'The head contains charset, viewport, title and description metadata.',
        'The body contains the visible header, main content and footer.',
        'The browser tab shows the title while the page displays the visible heading.',
        'English and Telugu text render correctly.',
        'The developer can explain the purpose of each major part of the document without referring to the lesson.',
      ],
      hint:
        'Start with the boilerplate and fill in the head first. Then build the visible page inside body. Check the browser tab, page content and mobile preview separately.',
      starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta
    name="description"
    content="Discover practical technology courses at Your Institute."
  >
  <title>Your Institute | Technology Courses</title>
</head>
<body>
  <header>
    <h1>Your Institute</h1>
    <p>మా సంస్థకు స్వాగతం.</p>
  </header>

  <main>
    <h2>Our Courses</h2>
    <section>
      <h3>Web Development</h3>
      <p>Learn HTML, CSS, JavaScript and React.</p>
    </section>
    <section>
      <h3>Backend Development</h3>
      <p>Learn Node.js, Express and MongoDB.</p>
    </section>
  </main>

  <footer>
    <p>Contact our admissions team.</p>
  </footer>
</body>
</html>`,
    },
  },

  challenge: {
    prompt:
      'A developer creates a course website. The browser tab shows "index.html", Telugu characters display incorrectly, and the page looks zoomed out on mobile. The visible h1 is correct. Which change best addresses the document-level problems?',
    options: [
      'Move the h1 into head and add a CSS background color.',
      'Add UTF-8 charset metadata, viewport metadata and a meaningful title inside head.',
      'Replace the html element with body and add more paragraphs.',
      'Use JavaScript to change the browser tab and translate all text.',
    ],
    answer: 1,
    explanation:
      'The symptoms point to missing or incorrect document metadata. UTF-8 helps the browser decode multilingual text, viewport metadata configures the mobile layout viewport, and title defines the browser tab title. The visible h1 is already correct and belongs in body. These changes address the document structure without using unrelated CSS or JavaScript.',
  },
};
