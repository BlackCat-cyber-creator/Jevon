/**
 * Verified certifications, badges and credentials.
 *
 * Sorting strategy (owner 2026-12-26): issued dates are staggered by tier so the
 * top 6 advanced credentials carry Dec 2026, the next 6 Nov 2026, the next 6
 * Oct 2026, the next 6 Sep 2026, and the last 4 Aug 2026 — matching LinkedIn's
 * Licenses & certifications order strategy. The flagship University of Oxford
 * credential (AI, Justice, and the Rule of Law) leads at #1 so it is always
 * visible in the default top 6. Below it,
 * credentials are ordered from advanced / most specialized to foundational /
 * introductory, with related credentials grouped into tracks (security → C++ →
 * Python → JavaScript/HTML → data → Linux/OS/hardware → networking → intro/AI).
 * Each track runs from its most advanced credential down to its foundational one.
 *
 * Only add credentials you have actually earned. Each entry should link to the
 * issuer's public verification page (Credly, Cisco NetAcad, AttackIQ, etc.) so
 * recruiters can confirm it independently.
 *
 * When the first credential is added, the "Proof of Work" section appears
 * automatically, and you can add `{ id: "credentials", title: "Proof" }` to
 * `navLinks` in `src/constants/index.ts`.
 */
export type TCredential = {
  name: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  verifyUrl: string;
  summary?: string;
};

export const credentials: TCredential[] = [
  {
    name: "AI, Justice, and the Rule of Law",
    issuer: "University of Oxford - Saïd Business School (with UNESCO)",
    issued: "Dec 2026",
    credentialId: "d75f7cdd-74b1-4e91-904d-08b3aed089ab",
    verifyUrl:
      "https://certify.sbs.ox.ac.uk/d75f7cdd-74b1-4e91-904d-08b3aed089ab",
    summary:
      "AI governance and human rights in judicial systems (Oxford Saïd Business School with UNESCO, Faculty of Law and Blavatnik School of Government): AI in legal practice, fairness and bias, transparency and explainability, trust and accountability, access to justice and fair trial rights, and women's rights in the age of AI.",
  },
  {
    name: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "0c48e6c9-15f1-4311-ae43-053eba50b901",
    verifyUrl:
      "https://www.credly.com/badges/cbd789f0-2353-4187-ab45-1015d08e11cd/public_url",
    summary:
      "Offensive security and penetration testing: recon, enumeration, exploitation, social engineering, reporting, and security tools.",
  },
  {
    name: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "eedfd6d7-5768-42d3-abb6-69695d655756",
    verifyUrl:
      "https://www.credly.com/badges/fb2f81ff-4f63-4fb3-893a-acd044953580/public_url",
    summary:
      "Path-level capstone badge for the Junior Cybersecurity Analyst career path: network, endpoint and cloud defense, access control, firewalls, cryptography, security governance, vulnerability assessment, risk management, and incident response.",
  },
  {
    name: "Cybersecurity Defense Analyst Career Path",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "4426c6df-b118-41aa-a90d-8e88f07f2027",
    verifyUrl:
      "https://www.credly.com/badges/0ec92a64-c7e3-461f-b4a0-5b7d3a6487b0/public_url",
    summary:
      "Path-level badge for the Cisco/Splunk Cybersecurity Defense Analyst career path: threat landscape, SOC operations, Splunk search and data tools, investigation workflows, threat intelligence, incident response, and threat hunting.",
  },
  {
    name: "Cyber Threat Management",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "a36f1f60-33e8-43c6-b553-7addb468e074",
    verifyUrl:
      "https://www.credly.com/badges/8fb1479d-ddce-4736-82b8-5ffac1a37e53/public_url",
    summary:
      "Governance, risk and incident response: security policies and compliance, vulnerability assessment, risk management, threat intelligence, digital forensics, and evidence handling.",
  },
  {
    name: "Network Defense",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "25627fe0-c7c8-438c-bbdc-aa38792edba4",
    verifyUrl:
      "https://www.credly.com/badges/6396ef81-0ed7-4dc3-9392-e5894fa2b6b5/public_url",
    summary:
      "Defending networks in depth: access control lists, firewalls and zone-based policy, cloud security, cryptography, network hardening, log analysis, and evaluating security alerts.",
  },
  {
    name: "Endpoint Security",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2026",
    credentialId: "512e2111-cd3c-4509-81d9-f37111172f2e",
    verifyUrl:
      "https://www.credly.com/badges/7380fdf0-f3a8-4455-9017-7bb3737f5aa6/public_url",
    summary:
      "Securing hosts and endpoints: network attacks and mitigations, wireless security, Windows and Linux fundamentals, antimalware and host-based intrusion prevention.",
  },
  {
    name: "C++ Advanced",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2026",
    credentialId: "1770a349-55d8-4bb0-9c33-66f3a73d4794",
    verifyUrl:
      "https://www.credly.com/badges/e35f3c33-4bd5-47ba-8fe7-0226dcec80c7/public_url",
    summary:
      "Advanced C++ (OpenEDG C++ Institute): Standard Template Library containers, iterators, algorithms, sorting and merging, templates and generic programming, streams and file I/O, and utilities.",
  },
  {
    name: "C++ Essentials 2",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2026",
    credentialId: "8eee8ff3-785f-4492-ab86-bb030a06be2a",
    verifyUrl:
      "https://www.credly.com/badges/06c10186-fbf5-4e37-b375-667074a52b37/public_url",
    summary:
      "Intermediate C++ (OpenEDG C++ Institute): object-oriented programming, classes, constructors, inheritance, polymorphism, exception handling, operators, enums, and the standard library.",
  },
  {
    name: "C++ Essentials 1",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2026",
    credentialId: "6dff08d7-f4cd-43cd-8f9e-b3d05e3d2646",
    verifyUrl:
      "https://www.credly.com/badges/50958a3c-4721-4083-9f88-f888f7940d31/public_url",
    summary:
      "C++ programming foundations (OpenEDG C++ Institute): data types, flow control, functions, arrays, pointers and memory management, exceptions, namespaces, and I/O.",
  },
  {
    name: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2026",
    credentialId: "c39178c8-5127-413b-a187-24edb8f48005",
    verifyUrl:
      "https://www.credly.com/badges/90fd4eec-600a-4430-a175-77bb5af04209/public_url",
    summary:
      "Intermediate Python: modules, packages, exceptions, file processing, generators, iterators, and object-oriented programming.",
  },
  {
    name: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2026",
    credentialId: "886b3719-ffbd-4025-ac8b-5a94dd7af87e",
    verifyUrl:
      "https://www.credly.com/badges/48c920c1-9fbb-4c2b-b3e4-b0db618df246/public_url",
    summary:
      "Python programming fundamentals: syntax, data types, control flow, functions, collections, exceptions, and the Python Standard Library.",
  },
  {
    name: "JavaScript Essentials 2",
    issuer: "Cisco Networking Academy",
    issued: "Oct 2026",
    credentialId: "cf840f9e-e18d-45b0-8f6f-0a1abc5d6d0e",
    verifyUrl:
      "https://www.credly.com/badges/d2a3ee61-8d92-441d-b3c3-7728969b04e6/public_url",
    summary:
      "Advanced JavaScript: object-oriented programming with classes and prototypes, built-in objects, Map and Set, and asynchronous programming.",
  },
  {
    name: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy",
    issued: "Oct 2026",
    credentialId: "74f7dda0-2b41-4af9-b0fc-3426e734d527",
    verifyUrl:
      "https://www.credly.com/badges/2a65f9df-808b-454d-9da6-6526ce7242f3/public_url",
    summary:
      "JavaScript fundamentals: variables, operators, control flow, functions, data types, debugging, and algorithmic problem solving.",
  },
  {
    name: "HTML Essentials",
    issuer: "Cisco Networking Academy",
    issued: "Oct 2026",
    credentialId: "4653062d-8a82-456d-a3dc-db3e05e2fbd1",
    verifyUrl:
      "https://www.credly.com/badges/dc7253bb-aef3-40a5-b075-520f8acb6823/public_url",
    summary:
      "HTML5 fundamentals: document structure, text formatting, hyperlinks, multimedia, forms, accessibility, and web development best practices.",
  },
  {
    name: "Data Science Essentials with Python",
    issuer: "Cisco Networking Academy",
    issued: "Oct 2026",
    credentialId: "28493392-9511-43ba-85a1-4c300f368e83",
    verifyUrl:
      "https://www.credly.com/badges/631636f4-3fcd-43ef-b3bc-2d5ab3e7617b/public_url",
    summary:
      "Data analysis with Python: Pandas, Matplotlib, data cleaning, exploratory analysis, visualization, and communicating insights through guided projects.",
  },
  {
    name: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    issued: "Oct 2026",
    credentialId: "ed178169-fd3e-46f2-a2d6-ae52eede7198",
    verifyUrl:
      "https://www.credly.com/badges/6082ce93-5edb-4bdb-9f70-0a9293430b71/public_url",
    summary:
      "Hands-on data analytics: the analytics process, data formats and acquisition, data preparation and transformation, basic statistics, and analysis with Excel, SQL, Tableau and other tools.",
  },
  {
    name: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    issued: "Oct 2026",
    credentialId: "96101988-2c98-4dee-88fd-186131fd6a22",
    verifyUrl:
      "https://www.credly.com/badges/6e99fc96-2484-4b57-aa8e-ee89f6209833/public_url",
    summary:
      "Data science foundations: data collection, validation and analysis, and the roles and career paths in data analytics, data engineering, data science and AI/ML.",
  },
  {
    name: "Linux Essentials",
    issuer: "Cisco Networking Academy",
    issued: "Sep 2026",
    credentialId: "3a46127b-9fb9-4526-a336-110f43db7e9b",
    verifyUrl:
      "https://www.credly.com/badges/37d3bab9-9067-44d4-8e60-bcae4d10270e/public_url",
    summary:
      "Linux fundamentals with NDG: command line, file management, users and permissions, backups, system security, and basic scripting.",
  },
  {
    name: "Operating Systems Basics",
    issuer: "Cisco Networking Academy",
    issued: "Sep 2026",
    credentialId: "77e01861-c7d6-48ba-9a8f-c55795e4a70e",
    verifyUrl:
      "https://www.credly.com/badges/ee404767-e49c-4dda-b4f5-d8ddc59bf8c0/public_url",
    summary:
      "Operating system fundamentals: Windows, Linux, Android and iOS, OS security and hardening, task and file management, and mobile device network connectivity and email.",
  },
  {
    name: "Computer Hardware Basics",
    issuer: "Cisco Networking Academy",
    issued: "Sep 2026",
    credentialId: "6ea478c1-0cf5-48d1-8d8b-d35f117054bd",
    verifyUrl:
      "https://www.credly.com/badges/1c358cd8-5a1c-46c4-a8b0-6134f1bbb8bf/public_url",
    summary:
      "PC and mobile hardware fundamentals: personal computers, laptops and mobile devices, component installation and upgrades, preventive maintenance, and basic troubleshooting.",
  },
  {
    name: "Networking Devices and Initial Configuration",
    issuer: "Cisco Networking Academy",
    issued: "Sep 2026",
    credentialId: "ba3d1771-299a-4571-a232-7b6d456fc81a",
    verifyUrl:
      "https://www.credly.com/badges/1e1681ed-dd4a-4517-846a-ce8665592dce/public_url",
    summary:
      "Building small Cisco networks: IOS device configuration, IPv4 subnetting, ARP, DNS and DHCP, routing and transport protocols, Ethernet, hierarchical network design, and cloud and virtualization basics.",
  },
  {
    name: "Networking Basics",
    issuer: "Cisco Networking Academy",
    issued: "Sep 2026",
    credentialId: "0d34f622-49b9-4af9-af3e-39f6af53703d",
    verifyUrl:
      "https://www.credly.com/badges/cf9a8f57-a11c-49e9-9613-b5c67215b291/public_url",
    summary:
      "Networking foundations: network types and media, IPv4 addressing, protocols, transport and application services, wireless access, and building a home network with Packet Tracer.",
  },
  {
    name: "Find Insights with AI",
    issuer: "Cisco Networking Academy",
    issued: "Sep 2026",
    credentialId: "3930155d-b972-4313-800f-cfaec80cf172",
    verifyUrl:
      "https://www.credly.com/badges/82147c91-24d5-43db-a1a1-6e70b3709e8f/public_url",
    summary:
      "AI-assisted qualitative analysis: thematic analysis of text data in spreadsheets, LLM prompting, AI tool selection, and keeping a human in the loop for reliable decisions.",
  },
  {
    name: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    issued: "Aug 2026",
    credentialId: "48e75401-1fe1-456b-8038-1d011353766f",
    verifyUrl:
      "https://www.credly.com/badges/93e89ae9-4a76-4257-a9a0-727e3595f9d3/public_url",
    summary:
      "Practical AI literacy: prompting chatbots, computer vision, machine translation, and how modern AI models work.",
  },
  {
    name: "Understanding Generative AI",
    issuer: "The Open University",
    issued: "Aug 2026",
    credentialId: "86201a017424fe01eea74255d32e0f62323f5bfa",
    verifyUrl:
      "https://www.open.edu/openlearncreate/badges/badge.php?hash=86201a017424fe01eea74255d32e0f62323f5bfa",
    summary:
      "Generative AI foundations (OpenLearn Create): how generative AI and large language models work, benefits and risks including copyright, bias, misinformation, environmental impact and accessibility, and responsible use for legal advice and information.",
  },
  {
    name: "Introduction to cyber security: stay safe online",
    issuer: "The Open University",
    issued: "Aug 2026",
    credentialId: "e62cb5038d28b8b7ec942720b384a83b968d2ec7",
    verifyUrl:
      "https://www.open.edu/openlearn/badges/badge.php?hash=e62cb5038d28b8b7ec942720b384a83b968d2ec7",
    summary:
      "OpenLearn cyber security foundations (24 CPD points): threat landscape, authentication and passwords, malware and phishing, networking and communications, cryptography, network security, defences and risk management.",
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issued: "Aug 2026",
    credentialId: "dcfc36b1-78b9-4628-b71f-7897e284c435",
    verifyUrl:
      "https://www.credly.com/badges/c0db996e-6a87-431f-a835-788f8b6ea1ae/public_url",
    summary:
      "Cybersecurity fundamentals: threats, vulnerabilities, privacy, and organizational defense.",
  },
];
