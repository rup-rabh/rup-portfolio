import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Ruprabh Kumar Behera — Engineer(Game Dev) & Web Developer",
  author: "Ruprabh Kumar Behera",
  description:
    "Software Engineer based in Kharagpur, WB. I specialize in Engineering, web application development and game development.",
  lang: "en",
  siteLogo: "/ruprabh-big.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "Twitter", href: "https://x.com/RUPR4BH" },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/ruprabhkumar/" },
    { text: "Github", href: "https://github.com/rup-rabh" },
    { text: "Youtube", href: "https://youtu.be/dQw4w9WgXcQ?list=RDdQw4w9WgXcQ" },
    { text: "Dribbble", href: "https://github.com/rup-rabh" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Ruprabh Kumar Behera",
    specialty: "Game & Web Developer",
    summary:
      "Software Engineer based in Kharagpur, WB. I specialize in Engineering, web application development and game development.",
    email: "ruprabh@gmail.com",
  },
  experience: [
    {
      company: "Kuberanix",
      position: "Full-Stack Intern",
      startDate: "Feb 2025",
      endDate: "July 2025",
      summary: [
        "Implemented key backend features, including user authentication, content upload (ImageKit CDN), secure sharing, Redis- caching system",
        "Configured a search-optimized Elasticsearch serviceusing OpenAI ada-embeddings, streamlining similar contentdata retrieval and indexing",
        "Deployed MVP &Elasticsearch host in GCP and vercelconfiguring nginx in custom domain for both web application and chrome extension",
      ],
      // summary: [
      //   "Implemented advanced memory management and code optimization techniques, resulting in a reduction in application load time by 40% and a decrease in crashes by 25%. This significantly improved user experience and increased user retention by 20%.",
      //   "I led a team of developers in building and integrating new features using Jetpack Android components such as LiveData and ViewModel. This enabled us to build scalable and maintainable applications, reducing the crash rate by 20% and speeding up the time to delivery of new features by 15%.",
      //   "Integrated Google Pay for in-app purchases, resulting in a 35% increase in mobile transaction revenue. Additionally, implemented Firebase Analytics to gain insights into user behavior, enabling data-driven optimizations and a 30% increase in user retention.",
      // ],
    },
    {
      company: "Sequetrics Ltd",
      position: "Research And Development Intern",
      startDate: "Feb 2017",
      endDate: "May 2018",
      summary: [
        "Developed interactive prototype with Google Earth Engine, analyzing Sentinel-2 and Landsat-9 satellite bands for vegetation near runways",
        "Integrated IATA database with dynamic buffer radius and vegetation thresholds (NDVI, EVI, MNDWI) for precise grassland risk monitoring",
        "Annotated and augmented 150+ runway images from Google Earth Pro with polygon masks for variety of cracks on runway using Roboflow",
      ],
      // summary: [
      //   "I designed and developed a mobile application using Flutter, allowing it to be deployed on both Android and iOS with a single codebase. This reduced development time by 50% and maintenance costs by 30%, facilitating a consistent user experience on both platforms.",
      //   "I integrated biometric authentication and data encryption, significantly improving the security of user data. This implementation resulted in a 40% increase in user trust and a 25% reduction in unauthorized access attempts.",
      // ],
    },
    // {
    //   company: "Driveer",
    //   position: "Frontend Developer",
    //   startDate: "Jun 2015",
    //   endDate: "Oct 2016",
    //   summary:
    //     "Developed and integrated a real-time vehicle tracking system using WebSockets, improving accuracy and data update in the application. This functionality increased user satisfaction by 30% and reduced customer service inquiries by 25%.",
    // },
  ],
  projects: [
    {
      name: "Traffic-Aware Vehicle Routing Problem",
      summary: "Developed a traffic-aware vehicle routing solution using HERE maps technologies for optimal VRP using realtime congestion information",
      linkPreview: "https://colab.research.google.com/drive/1BsIPbtlsE1aHnW6f2HAGAbuDONRnVQ5Y?usp=sharing",
      linkSource: "https://colab.research.google.com/drive/1BsIPbtlsE1aHnW6f2HAGAbuDONRnVQ5Y?usp=sharing",
      image: "/traffic_aware_routing.png",
    },
    {
      name: "Alumni Connect Platform",
      summary: "Built a mentor-mentee matching system using Node.js and NeonDB, enabling domain-based pairing and industrial experience &mentorship",
      linkPreview: "https://github.com/rup-rabh/alum-connect",
      linkSource: "https://github.com/rup-rabh/alum-connect",
      image: "/alum_connect.png",
    },
    {
      name: "Condition Monitoring of Induction Motor",
      summary: "Classified Time Series sensor data for closely spaced unbalance level in an Induction motor for real time condition monitoring using DAQ",
      linkPreview: "https://colab.research.google.com/drive/1QbLzo9waSqkUzSIPHypWYcm0m7h_oVt-?usp=sharing",
      linkSource: "https://colab.research.google.com/drive/1QbLzo9waSqkUzSIPHypWYcm0m7h_oVt-?usp=sharing",
      image: "/condition_mon.png",
    },
    {
      name: "Online Microservices for Project Kuberanix",
      summary: "Built Local News-Aggregator using Hono-JS, ReactJS deploying on Cloudflare handling content submission, censoring and live feed update",
      linkPreview: "https://8a7c6e9b.newsapp-frontend.pages.dev/",
      linkSource: "https://github.com/rup-rabh/newsApp",
      image: "/microservice_inshorts.png",
    },
  ],
  // projects: [
  //   {
  //     name: "Spotifu Music",
  //     summary: "A music streaming app that emulates Spotify's core features.",
  //     linkPreview: "/",
  //     linkSource: "https://github.com/immois/astro-zen",
  //     image: "/spotifu.png",
  //   },
  //   {
  //     name: "Shopp App",
  //     summary: "An e-commerce platform that replicates Shopify's key features.",
  //     linkPreview: "/",
  //     linkSource: "https://github.com/immois/astro-zen",
  //     image: "/shopify-clon.png",
  //   },
  //   {
  //     name: "ClonTagram",
  //     summary: "A social network that replicates the features of Instagram",
  //     linkPreview: "/",
  //     linkSource: "https://github.com/immois/astro-zen",
  //     image: "/clone-ig.png",
  //   },
  //   {
  //     name: "VRPprojects",
  //     summary: "for traffic aware routing problem",
  //     linkPreview: "/",
  //     linkSource: "https://github.com/immois/astro-zen",
  //     image: "/clone-ig.png",
  //   },
  // ],
  about: {
    description: `
      Hi, I’m Ruprabh an undergrad at IIT Kharagpur, Dual Degree, a passionate Web and Game Developer with a knack for crafting seamless digital experiences. I have gained decent background in in backend technologies, as well as front-end web technologies, I thrive in the intersection where creativity meets technology.

      Over the years, I’ve honed my skills in building robust, user-friendly applications that not only meet the needs of users but also push the boundaries of what’s possible. My projects range from innovative  applications to responsive web designs, all with a focus on performance, security, and scalability.

      On an another note , please do not check my youtube channel provided in this site , it isn't of much use tbh, since I am not a youtuber tbh.
    `,
    image: "/ruprabh-big.jpg",
  },
};

// #5755ff
