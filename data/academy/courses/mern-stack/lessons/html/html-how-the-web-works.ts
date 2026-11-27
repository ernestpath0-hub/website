import type { CurriculumLesson, LearningLesson } from '@/types/academy';

export const curriculumLesson: CurriculumLesson = {
  slug: 'html-how-the-web-works',
  title: 'How the Web Works',
  duration: '40 min',
  level: 'Beginner',
  status: 'available',
  objective:
    'Trace how a browser uses a URL, DNS and HTTP to request resources from a server and render a web page.',
};

export const learningLesson: LearningLesson = {
  slug: 'html-how-the-web-works',
  title: 'How the Web Works',
  module: 'HTML Foundations',
  duration: '40 min',
  level: 'Beginner',
  objective:
    'Trace how a browser uses a URL, DNS and HTTP to request resources from a server and render a web page.',
  sections: [
    {
      id: 'the-browser-problem',
      title: 'Start with what happens when you visit a website',
      body:
        'You type a website address into the browser and press Enter. A moment later, the page appears. That feels like one action, but several systems cooperate: the browser interprets the address, finds the server, sends a request, receives files and turns them into the page you see.',
    },
    {
      id: 'client-and-server',
      title: 'Client and server: the two main participants',
      body:
        'The browser is usually the client: it asks for a resource. A web server is a computer or software service that receives requests and sends responses. The client and server communicate over a network using agreed protocols. A server may return HTML, CSS, JavaScript, images, JSON or an error response.',
      example:
        'Client (browser)  ->  HTTP request  ->  Server\nClient (browser)  <-  HTTP response <-  Server',
    },
    {
      id: 'url-and-dns',
      title: 'A URL tells the browser where to go',
      body:
        'A URL can contain a scheme, hostname, port, path, query string and fragment. The hostname is human-friendly; networks route traffic using IP addresses. DNS (Domain Name System) helps resolve a hostname such as example.com to an IP address. Results can be cached, so a DNS lookup does not necessarily happen for every visit.',
      example:
        'https://example.com:443/courses?level=beginner#html\n\nhttps       scheme\nexample.com hostname\n443         port\n/courses    path\n?level=...  query string\n#html       fragment',
    },
    {
      id: 'http-request-response',
      title: 'HTTP is the request-and-response conversation',
      body:
        'HTTP defines how a client asks for a resource and how a server responds. A request includes a method (such as GET), a path, headers and sometimes a body. A response includes a status code, headers and often a body containing the requested resource. HTTPS is HTTP protected by TLS encryption and authentication.',
      example:
        'GET /about HTTP/1.1\nHost: example.com\n\nHTTP/1.1 200 OK\nContent-Type: text/html\n\n<!doctype html>...',
    },
    {
      id: 'html-css-js',
      title: 'Where HTML, CSS and JavaScript fit',
      body:
        'HTML describes the structure and meaning of page content. CSS controls presentation and layout. JavaScript adds behaviour and can update the page. The browser parses HTML into a Document Object Model (DOM), processes CSS and executes JavaScript as it loads the resources. A page may request additional files such as stylesheets, scripts, fonts and images.',
    },
    {
      id: 'put-the-flow-together',
      title: 'The complete simplified journey',
      body:
        'You enter a URL; the browser interprets it; DNS may resolve the hostname; the browser establishes a connection; it sends an HTTP request; the server returns a response; the browser processes HTML and requests referenced resources; then it renders the page. Real browsers may reuse connections, use caches, perform requests in parallel and follow redirects, so the exact sequence can be more involved.',
    },
  ],
  starterCode:
    '<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>My First Web Page</title>\n  </head>\n  <body>\n    <h1>Hello, web!</h1>\n    <p>This HTML is a resource a browser can render.</p>\n  </body>\n</html>',
  learningLoop: {
    explore: {
      scenario:
        'A student types https://learn.example/courses into a browser. The page appears with a heading, a styled navigation bar and a logo. The student asks what had to happen before the page could appear.',
      question:
        'Which explanation best describes the browser getting that page?',
      options: [
        'The browser creates the website itself from the URL.',
        'The browser locates the server, sends a request, receives resources and processes them to display the page.',
        'DNS downloads the complete HTML, CSS and JavaScript files.',
        'HTML sends a request to the browser and tells it which server to contact.',
      ],
      bestOption: 1,
      feedback: [
        'Not quite. A URL identifies a resource; it does not contain the complete website.',
        'Correct. The browser acts as a client and coordinates requests, responses and rendering.',
        'DNS resolves hostnames to network addresses; it does not download the website files.',
        'The browser requests resources. HTML is one of the resources the browser may receive.',
      ],
    },
    reason: {
      why:
        'Understanding the web request cycle gives you a mental model for every frontend and backend task. When a page fails, you can investigate whether the problem is the URL, DNS, connection, HTTP response, resource loading or browser rendering instead of guessing.',
      whenToUse: [
        'When a website does not open or loads only partially.',
        'When an image, stylesheet or JavaScript file fails to load.',
        'When you inspect requests in the browser Network panel.',
        'When you later build APIs with Node.js and Express and need to understand clients, servers, methods and status codes.',
      ],
      tradeoffs: [
        'This is a simplified model. Modern browsers reuse connections, cache resources, make parallel requests and may use service workers.',
        'DNS caching improves speed but can mean a recent DNS change is not reflected immediately everywhere.',
        'HTTPS protects data in transit, but it does not guarantee that a website or its content is trustworthy.',
      ],
    },
    notice: {
      input: [
        'Browser address: https://example.com/products',
        'DNS resolution: example.com → an IP address (illustrative)',
        'Request: GET /products',
        'Response: 200 OK with Content-Type: text/html',
      ],
      output: [
        'The browser receives an HTML document.',
        'It parses the document and discovers referenced resources.',
        'It requests CSS, JavaScript, images and other resources as needed.',
        'It builds and renders the visible page.',
      ],
      explanation:
        'Notice that DNS resolution, HTTP communication and HTML rendering are different jobs. DNS helps find the server; HTTP carries the request and response; HTML gives the browser document structure. A successful HTML response does not guarantee that every referenced image or stylesheet also loaded successfully.',
    },
    experiment: {
      instruction:
        'Use your browser and a small local HTML file to observe the difference between an address, a request, a response and the document the browser renders. Do not change several things at once; observe one result after each task.',
      tasks: [
        'Open a website and identify its scheme (http or https), hostname and path in the address bar.',
        'Open Developer Tools → Network, reload the page and select the main document request. Find its request method and status code.',
        'Select an image or stylesheet request in Network. Compare its URL, status and response type with the main document.',
        'Create a file named index.html using the starter code. Open it in a browser and change the h1 text. Save and reload.',
        'Temporarily change the image URL or stylesheet path if you add one. Observe the failed request in Network and the visible effect.',
        'Explain in your own words why a page can return 200 OK while one image still fails to load.',
      ],
    },
    strengthen: {
      recallPrompt:
        'Without looking back, name the four main stages between entering a website address and seeing a rendered page.',
      retrievalPrompt:
        'Explain the separate jobs of DNS, HTTP and HTML. Then explain what the browser does with a CSS file after it receives it.',
    },
    transfer: {
      scenario:
        'You are helping debug a training institute website. The homepage opens, but the logo is missing and the layout looks unstyled. The main document request shows 200 OK.',
      requirements: [
        'Use the browser Network panel to inspect the main HTML document, logo and stylesheet requests.',
        'Identify which request failed or returned an unexpected response.',
        'Explain why the main document status alone cannot prove that every page resource loaded.',
        'Suggest the next practical check based on the failed resource.',
      ],
      successCriteria: [
        'You distinguish the main document request from its dependent resource requests.',
        'You use the request URL, status and response information as evidence.',
        'You correctly connect a missing logo to its image request and an unstyled page to its stylesheet request.',
        'Your explanation separates DNS, HTTP and browser rendering responsibilities.',
      ],
      hint:
        'Do not start by rewriting the HTML. First inspect the individual image and stylesheet requests and check their paths and status codes.',
      starterCode:
        '<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Institute Home</title>\n    <link rel="stylesheet" href="./styles.css" />\n  </head>\n  <body>\n    <header>\n      <img src="./images/logo.png" alt="Institute logo" />\n      <h1>Welcome to our institute</h1>\n    </header>\n  </body>\n</html>',
    },
  },
  challenge: {
    prompt:
      'The browser shows that the main HTML document returned 200 OK, but the page has no styling and its logo is missing. What is the best next step?',
    options: [
      'Assume the server is fully working because the main document returned 200.',
      'Inspect the stylesheet and image requests in the Network panel for incorrect paths or failed responses.',
      'Change the DNS provider immediately.',
      'Replace HTML with JavaScript because JavaScript controls all page resources.',
    ],
    answer: 1,
    explanation:
      'The 200 status applies to the main document request only. The stylesheet and image are separate resources and can fail independently. Inspect their individual requests, URLs and response statuses before changing unrelated parts of the system.',
  },
};
