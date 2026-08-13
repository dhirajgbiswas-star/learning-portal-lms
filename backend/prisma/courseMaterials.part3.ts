import type { CourseCatalogEntry } from "./courseMaterials";

function L(
  overview: string,
  objectives: string[],
  reading: string,
  exercises: string[],
  keyTerms?: string[],
) {
  return { overview, objectives, reading, exercises, keyTerms };
}

export const COURSE_CATALOG_PART3: CourseCatalogEntry[] = [
  // ── 6. UI/UX Design Principles ─────────────────────────────────────────────
  {
    title: "UI/UX Design Principles",
    description:
      "Design intuitive, accessible interfaces and prototype them with modern tools.",
    price: 3900,
    references: [
      { label: "UI vs UX — design fundamentals overview", url: "https://www.youtube.com/watch?v=9B43Y-f8oM0" },
      { label: "Figma for beginners (tool reference)", url: "https://www.youtube.com/watch?v=c9Wg9_CZHUk" },
    ],
    weeks: [
      {
        topic: "Design Thinking",
        lessons: [
          {
            title: "Empathizing with users",
            material: L(
              "Research user needs through interviews, observation, and empathy maps.",
              [
                "Conduct a short user interview with open questions",
                "Build an empathy map (says, thinks, does, feels)",
                "Avoid leading questions and assumptions",
              ],
              `Empathy is the foundation of UX. Talk to real users — 5 interviews often reveal most major themes.

Ask "tell me about the last time you..." not "would you use feature X?". Observe behavior; people don't always do what they say.

Empathy map quadrants capture qualitative insights before jumping to solutions.`,
              [
                "Interview one person about a frustrating app experience; note 5 quotes",
                "Fill an empathy map for a student using an LMS",
              ],
              ["Empathy map: snapshot of user perspective", "Leading question: biases the answer"],
            ),
          },
          {
            title: "Defining the problem",
            material: L(
              "Synthesize research into a clear problem statement and point of view.",
              [
                "Write a POV statement: [User] needs [need] because [insight]",
                "Prioritize problems with impact vs effort",
                "Create 2–3 How Might We questions",
              ],
              `Problem definition prevents solving the wrong thing. POV: "Busy parents need quick progress summaries because they check the app between meetings."

How Might We: "HMW show weekly progress in under 10 seconds?"

Affinity diagram: cluster interview notes into themes before defining problem.`,
              [
                "Write a POV for a course enrollment flow pain point",
                "Generate 5 HMW questions from your POV",
              ],
              ["POV: point-of-view problem statement", "HMW: How Might We — ideation prompt"],
            ),
          },
        ],
      },
      {
        topic: "Visual Fundamentals",
        lessons: [
          {
            title: "Color, type & spacing",
            material: L(
              "Apply typography, color theory, and spacing scales for readable interfaces.",
              [
                "Choose a type scale (e.g. 12/14/16/20/24/32)",
                "Build a limited color palette with primary, neutral, semantic colors",
                "Use consistent spacing units (4px or 8px grid)",
              ],
              `Limit fonts: one for UI, optional display face. Line height ~1.4–1.6 for body text.

Color: 60-30-10 rule (dominant, secondary, accent). Ensure contrast ≥ 4.5:1 for body text (WCAG AA).

8px spacing grid: padding/margins in multiples of 8 for visual rhythm.`,
              [
                "Define a 6-color palette with hex codes and usage rules",
                "Set a type scale and apply to a sample card component",
              ],
              ["Type scale: harmonious font size steps", "Contrast ratio: difference between text and background"],
            ),
          },
          {
            title: "Layout & hierarchy",
            material: L(
              "Guide attention with visual hierarchy, alignment, and grouping.",
              [
                "Use size, weight, and color to show importance",
                "Apply Gestalt principles: proximity, similarity, closure",
                "Align elements to a grid",
              ],
              `Primary action should be most prominent (size, color). Secondary actions quieter.

Proximity: related items grouped together. Similarity: same style = same function.

Grid: 12-column common for web. Consistent alignment creates calm, professional layouts.`,
              [
                "Redesign a cluttered screen: one primary CTA, clear grouping",
                "Annotate a screenshot with hierarchy levels (1–3)",
              ],
              ["Visual hierarchy: order of importance", "Gestalt: how humans perceive grouped patterns"],
            ),
          },
        ],
      },
      {
        topic: "Interaction Design",
        lessons: [
          {
            title: "Affordances & feedback",
            material: L(
              "Design controls that communicate how they work and respond to user actions.",
              [
                "Make buttons look clickable; links distinguishable",
                "Provide immediate feedback on tap, submit, error",
                "Use loading and success states",
              ],
              `Affordance: button looks pressable (elevation, label). Signifiers: icons, underlines for links.

Feedback: hover (desktop), pressed state, spinner during save, toast on success, inline error on failure.

Disabled state should explain why (tooltip) when possible.`,
              [
                "Design 4 states for a submit button: default, hover, loading, success",
                "List 3 places your current UI lacks feedback",
              ],
              ["Affordance: perceived possibility of action", "Microinteraction: small animated feedback"],
            ),
          },
          {
            title: "Designing flows",
            material: L(
              "Map user flows and reduce steps to complete key tasks.",
              [
                "Draw a user flow diagram for a core task",
                "Minimize steps and decision points",
                "Handle edge cases (empty, error, offline)",
              ],
              `User flow: entry → steps → success. Enrollment flow: browse → detail → pay → confirm.

Each extra step loses users. Show progress for multi-step wizards.

Document alternate paths: returning user, payment failure, session timeout.`,
              [
                "Draw a flowchart for student assignment submission",
                "Identify one step to remove or combine",
              ],
              ["User flow: path through UI to complete a goal", "Edge case: uncommon but important scenario"],
            ),
          },
        ],
      },
      {
        topic: "Accessibility",
        lessons: [
          {
            title: "Contrast & readability",
            material: L(
              "Meet WCAG contrast requirements and support readable typography.",
              [
                "Check contrast with a tool (WebAIM, Figma plugin)",
                "Use relative font sizes and avoid tiny text",
                "Support zoom up to 200% without breaking layout",
              ],
              `WCAG AA: 4.5:1 normal text, 3:1 large text. AAA stricter.

Don't rely on color alone for status (add icon + label). Minimum 16px body on mobile often better.

Test with browser zoom and OS large text settings.`,
              [
                "Audit 5 text/background pairs; fix any failing contrast",
                "Redesign a red/green status indicator to include icons",
              ],
              ["WCAG: Web Content Accessibility Guidelines", "Color-only cue: inaccessible for colorblind users"],
            ),
          },
          {
            title: "Designing for everyone",
            material: L(
              "Include keyboard navigation, screen reader labels, and inclusive patterns.",
              [
                "Design visible focus states",
                "Plan heading structure and alt text",
                "Consider motor, vision, and cognitive diversity",
              ],
              `Focus ring: never remove without replacement. Tab order follows visual logic.

Form fields need visible labels (not placeholder-only). Images: meaningful alt text.

Cognitive: plain language, consistent navigation, forgiving undo.`,
              [
                "Add focus styles to a wireframe link and button",
                "Write alt text for 3 images (decorative vs informative)",
              ],
              ["Focus indicator: shows keyboard-selected element", "Screen reader: assistive tech reading UI aloud"],
            ),
          },
        ],
      },
      {
        topic: "Prototyping",
        lessons: [
          {
            title: "Wireframes to mockups",
            material: L(
              "Progress from low-fidelity wireframes to high-fidelity mockups.",
              [
                "Sketch wireframes without color first",
                "Apply design system to high-fidelity screens",
                "Use auto-layout / constraints for responsive frames",
              ],
              `Lo-fi: boxes and labels, fast iteration. Hi-fi: real typography, colors, icons — closer to final.

Figma: frames, components, variants. Reuse buttons/inputs as components for consistency.

Mobile and desktop frames side by side early.`,
              [
                "Create lo-fi wireframes for 3 screens of a course detail view",
                "Promote one screen to hi-fi using your color and type system",
              ],
              ["Wireframe: structural layout without visual polish", "Component: reusable UI building block"],
            ),
          },
          {
            title: "Clickable prototypes",
            material: L(
              "Link screens into interactive prototypes for usability testing.",
              [
                "Connect hotspots with transitions",
                "Prototype happy path and one error path",
                "Share link for stakeholder review",
              ],
              `Figma prototype mode: click frame → navigate to target. Use overlays for modals.

Keep interactions simple for tests — focus on flow, not animation polish.

Share view-only link; collect comments before development.`,
              [
                "Build a 5-screen clickable prototype of enrollment flow",
                "Add one overlay modal and a back navigation",
              ],
              ["Hotspot: tappable area triggering navigation", "Happy path: ideal successful user journey"],
            ),
          },
        ],
      },
      {
        topic: "Usability Testing",
        lessons: [
          {
            title: "Running a test session",
            material: L(
              "Plan and facilitate a moderated usability test with tasks and observation.",
              [
                "Write 3–5 task scenarios (not leading)",
                "Recruit 5 representative users",
                "Think-aloud protocol: user narrates while you observe",
              ],
              `Tasks: "Enroll in a free course" not "Click the blue button." Measure success, time, errors.

Moderator stays neutral — don't help unless stuck badly. Note quotes and where users hesitate.

Record (with consent) for team review.`,
              [
                "Write a test plan with 4 tasks for an LMS dashboard",
                "Create a consent + intro script for participants",
              ],
              ["Think-aloud: user verbalizes thoughts during task", "Task scenario: realistic goal-based instruction"],
            ),
          },
          {
            title: "Iterating on feedback",
            material: L(
              "Prioritize findings and update designs before development.",
              [
                "Severity-rate issues (critical, major, minor)",
                "Distinguish one-user opinion vs repeated pattern",
                "Document changes in a iteration log",
              ],
              `Severity × frequency matrix prioritizes fixes. 3/5 users failing login = critical.

Don't implement every suggestion — solve underlying needs. "Move button" might mean "couldn't find it."

Re-test critical fixes with 2–3 users when possible.`,
              [
                "Turn 10 test notes into 3 themed issues with severity",
                "Sketch v2 of one screen addressing the top issue",
              ],
              ["Severity: impact of a usability problem", "Iteration log: record of design versions and why"],
            ),
          },
        ],
      },
    ],
  },

  // ── 7. Cloud Computing with AWS ───────────────────────────────────────────
  {
    title: "Cloud Computing with AWS",
    description:
      "Get hands-on with the core AWS services for compute, storage, networking, and deployment.",
    price: 7900,
    references: [
      { label: "AWS overview for beginners", url: "https://www.youtube.com/watch?v=ulprqHHWlng" },
      { label: "Cloud computing concepts explained", url: "https://www.youtube.com/watch?v=Z3SYDTTW3H0" },
    ],
    weeks: [
      {
        topic: "Cloud Foundations",
        lessons: [
          {
            title: "What is the cloud?",
            material: L(
              "Understand IaaS, PaaS, SaaS and the benefits of cloud computing.",
              [
                "Differentiate on-prem vs cloud deployment",
                "Explain pay-as-you-go and elasticity",
                "List AWS shared responsibility model basics",
              ],
              `Cloud providers offer compute, storage, and services over the internet. You rent capacity instead of buying servers.

IaaS (EC2): you manage OS and apps. PaaS (Elastic Beanstalk): platform manages runtime. SaaS (Gmail): fully managed app.

AWS shares security: they secure the cloud; you secure what you put in it (data, IAM, configs).`,
              [
                "Classify 5 products as IaaS/PaaS/SaaS",
                "List 3 advantages and 2 risks of moving an LMS to cloud",
              ],
              ["Elasticity: scale resources up/down on demand", "Shared responsibility: security split AWS vs customer"],
            ),
          },
          {
            title: "AWS global infrastructure",
            material: L(
              "Navigate regions, availability zones, and edge locations.",
              [
                "Choose a region based on latency and compliance",
                "Explain AZ redundancy for high availability",
                "Locate services in the AWS Management Console",
              ],
              `Region: geographic area (e.g. ap-southeast-2 Sydney). AZ: isolated data centers within region.

Deploy multi-AZ for fault tolerance. CloudFront edge caches content closer to users.

Free tier covers limited usage for learning — set billing alerts!`,
              [
                "Pick a region for Australian users and justify choice",
                "Diagram an app spanning two AZs in one region",
              ],
              ["Availability Zone: isolated DC within a region", "Region: geographic AWS deployment area"],
            ),
          },
        ],
      },
      {
        topic: "Compute",
        lessons: [
          {
            title: "EC2 instances",
            material: L(
              "Launch and connect to virtual servers on Amazon EC2.",
              [
                "Choose instance type and AMI",
                "Connect via SSH (Linux) or RDP (Windows)",
                "Attach security groups for firewall rules",
              ],
              `EC2 = virtual machine. Instance types: t3.micro (free tier), compute-optimized, memory-optimized.

AMI: template image (Amazon Linux, Ubuntu). Key pair for SSH auth.

Security group: inbound rules (e.g. allow 22 from your IP only, 80/443 from world).`,
              [
                "Launch a t3.micro with Amazon Linux; SSH and run uname -a",
                "Restrict SSH to your IP in security group",
              ],
              ["AMI: Amazon Machine Image — server template", "Security group: virtual firewall for instances"],
            ),
          },
          {
            title: "Serverless with Lambda",
            material: L(
              "Run code without managing servers using AWS Lambda.",
              [
                "Create a Lambda function triggered by HTTP (API Gateway)",
                "Understand cold starts and timeout limits",
                "Compare Lambda vs EC2 for a given workload",
              ],
              `Lambda: upload function, AWS runs on event. Pay per invocation and duration.

Good for: APIs, cron jobs, event processing. Bad for: long-running, always-on heavy compute.

API Gateway exposes HTTP endpoint → invokes Lambda → returns JSON.`,
              [
                "Deploy a hello-world Lambda behind API Gateway",
                "List one LMS feature suitable for Lambda vs one for EC2",
              ],
              ["Cold start: latency when function wakes from idle", "Event-driven: code runs in response to triggers"],
            ),
          },
        ],
      },
      {
        topic: "Storage",
        lessons: [
          {
            title: "S3 buckets & objects",
            material: L(
              "Store files in S3 with buckets, keys, and access policies.",
              [
                "Create a bucket with block public access default",
                "Upload/download objects via console and CLI",
                "Generate presigned URLs for temporary access",
              ],
              `S3: object storage. Bucket name globally unique. Objects: key path like courses/video1.mp4.

Storage classes: Standard, Infrequent Access, Glacier (archive).

Never make buckets public unless intentional. Use IAM policies and presigned URLs for controlled access.`,
              [
                "Create a private bucket; upload a file; download via CLI",
                "Explain when you'd use a presigned URL for student assignment uploads",
              ],
              ["Object key: path/name of file in bucket", "Presigned URL: time-limited authenticated access"],
            ),
          },
          {
            title: "EBS & lifecycle policies",
            material: L(
              "Attach block storage to EC2 and automate S3 lifecycle transitions.",
              [
                "Attach EBS volume to EC2 for persistent disk",
                "Snapshot EBS for backup",
                "Configure S3 lifecycle to move old objects to cheaper tiers",
              ],
              `EBS: network disk for EC2 (like a hard drive). survives stop/start if attached.

Snapshots: point-in-time backup to S3. Lifecycle rules: transition to IA/Glacier after N days — save cost.

Instance store is ephemeral — data lost on stop.`,
              [
                "Document backup strategy: EBS snapshots weekly for a DB server",
                "Write an S3 lifecycle rule moving logs to Glacier after 90 days",
              ],
              ["EBS: Elastic Block Store — persistent volumes", "Lifecycle policy: automated storage class transitions"],
            ),
          },
        ],
      },
      {
        topic: "Networking",
        lessons: [
          {
            title: "VPCs & subnets",
            material: L(
              "Design a Virtual Private Cloud with public and private subnets.",
              [
                "Create VPC with CIDR block",
                "Place web servers in public subnet, DB in private",
                "Configure route tables and internet gateway",
              ],
              `VPC: your isolated network in AWS. Subnets split IP ranges across AZs.

Public subnet: route to Internet Gateway. Private subnet: no direct inbound internet; use NAT for outbound.

Pattern: ALB in public → app in private → RDS in private.`,
              [
                "Sketch VPC diagram: 2 public + 2 private subnets across 2 AZs",
                "Explain why databases should not be in a public subnet",
              ],
              ["CIDR: IP address range notation", "Internet Gateway: VPC connection to public internet"],
            ),
          },
          {
            title: "Security groups & IAM",
            material: L(
              "Control network access and AWS API permissions.",
              [
                "Write least-privilege IAM policy for S3 read",
                "Attach IAM role to EC2/Lambda (no long-lived keys)",
                "Layer security groups for defense in depth",
              ],
              `IAM user/role/policy: who can call AWS APIs. Role for services: EC2 assumes role, gets temp credentials.

Least privilege: grant only s3:GetObject on one bucket, not s3:*.

Security groups stateful; NACLs stateless (advanced). Combine both for layers.`,
              [
                "Create IAM policy allowing read-only to one S3 bucket prefix",
                "List three differences between security group and IAM",
              ],
              ["IAM role: identity for AWS services", "Least privilege: minimum permissions needed"],
            ),
          },
        ],
      },
      {
        topic: "Databases",
        lessons: [
          {
            title: "RDS basics",
            material: L(
              "Run managed relational databases with Amazon RDS.",
              [
                "Launch RDS PostgreSQL/MySQL in private subnet",
              "Enable automated backups and Multi-AZ",
                "Connect from app using endpoint hostname",
              ],
              `RDS manages patching, backups, failover. Choose engine: PostgreSQL, MySQL, etc.

Multi-AZ: standby replica for failover — not read scaling (that's read replicas).

Store credentials in Secrets Manager; never commit to git.`,
              [
                "Document connection string pattern for RDS from a Lambda in same VPC",
                "Compare self-hosted Postgres on EC2 vs RDS (3 pros/cons)",
              ],
              ["Multi-AZ: synchronous standby for failover", "RDS endpoint: DNS hostname for DB connection"],
            ),
          },
          {
            title: "DynamoDB intro",
            material: L(
              "Model data for DynamoDB's key-value and document access patterns.",
              [
                "Design partition key and optional sort key",
                "Understand on-demand vs provisioned capacity",
                "Know when NoSQL fits vs RDS",
              ],
              `DynamoDB: serverless NoSQL, single-digit ms at scale. Access by primary key — design queries first.

Partition key: userId. Composite: userId + courseId. GSIs for alternate query patterns.

Good for: session store, chat messages at scale. Relational reports often better on RDS.`,
              [
                "Design DynamoDB table for course chat messages (keys + one GSI)",
                "List one LMS entity for RDS and one for DynamoDB",
              ],
              ["Partition key: hash key distributing data", "GSI: Global Secondary Index for alternate queries"],
            ),
          },
        ],
      },
      {
        topic: "Deploying Apps",
        lessons: [
          {
            title: "CI/CD on AWS",
            material: L(
              "Automate build and deploy with CodePipeline, GitHub Actions, or Amplify.",
              [
                "Outline pipeline: source → build → deploy",
                "Deploy static site to S3 + CloudFront",
                "Deploy container or Lambda from pipeline",
              ],
              `CI/CD: every merge runs tests and deploys to staging/production.

Static LMS marketing site: S3 bucket + CloudFront CDN. App with API: Elastic Beanstalk, ECS, or Lambda.

Use separate dev/staging/prod accounts or environments.`,
              [
                "Draw CI/CD diagram for Next.js app deploying to Vercel vs AWS",
                "List pipeline stages you'd require before production deploy",
              ],
              ["CI/CD: continuous integration and deployment", "CloudFront: AWS CDN caching at edge"],
            ),
          },
          {
            title: "Monitoring with CloudWatch",
            material: L(
              "Monitor metrics, logs, and alarms for production workloads.",
              [
                "View EC2/Lambda metrics in CloudWatch",
                "Ship application logs to CloudWatch Logs",
                "Create alarm on error rate or CPU threshold",
              ],
              `CloudWatch metrics: CPU, requests, errors. Logs: centralized app logs with retention.

Alarms → SNS notification (email, Slack via webhook). Dashboards for ops visibility.

Set billing alarm early in learning accounts.`,
              [
                "Define one metric alarm for Lambda errors > 5 in 5 minutes",
                "Write a runbook: what to check when alarm fires",
              ],
              ["CloudWatch alarm: automated alert on metric threshold", "Runbook: steps for on-call response"],
            ),
          },
        ],
      },
    ],
  },

  // ── 8. Cybersecurity Essentials ───────────────────────────────────────────
  {
    title: "Cybersecurity Essentials",
    description:
      "Learn the principles of securing systems, networks, and applications against modern threats.",
    price: 5900,
    references: [
      { label: "Cybersecurity fundamentals overview", url: "https://www.youtube.com/watch?v=inWWhr5tnEA" },
      { label: "Network security introduction", url: "https://www.youtube.com/watch?v=U_P23SqJaDc" },
    ],
    weeks: [
      {
        topic: "Security Mindset",
        lessons: [
          {
            title: "The CIA triad",
            material: L(
              "Apply Confidentiality, Integrity, and Availability to real systems.",
              [
                "Give examples of each CIA principle",
                "Identify tradeoffs between CIA goals",
                "Map LMS features to CIA requirements",
              ],
              `Confidentiality: only authorized users read data (grades, messages). Integrity: data not tampered (assignment submissions). Availability: system up when students need it.

Attackers target any leg of the triad. DDoS hits availability; breach hits confidentiality.

Security is risk management — perfect security is impossible; prioritize assets.`,
              [
                "For an LMS, list one threat to each CIA pillar",
                "Rank three assets by sensitivity and justify",
              ],
              ["CIA triad: core security goals", "Asset: something valuable to protect"],
            ),
          },
          {
            title: "Threats & attack surfaces",
            material: L(
              "Enumerate threats and where attackers can enter your system.",
              [
                "Define threat actor types (script kiddie, insider, nation-state)",
                "Map attack surface: web app, APIs, employees, vendors",
                "Use STRIDE at a high level",
              ],
              `Attack surface: all entry points — login form, file upload, admin panel, phishing email to staff.

STRIDE: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.

Reduce surface: disable unused ports, remove default accounts, minimize exposed APIs.`,
              [
                "Draw attack surface diagram for this LMS architecture",
                "Pick one STRIDE category and give an LMS example",
              ],
              ["Attack surface: exposed points for exploitation", "Threat actor: who might attack and why"],
            ),
          },
        ],
      },
      {
        topic: "Cryptography",
        lessons: [
          {
            title: "Symmetric vs asymmetric",
            material: L(
              "Compare secret-key and public-key cryptography and when each is used.",
              [
                "Explain AES for encrypting data at rest",
                "Explain RSA/ECDH for key exchange and TLS",
                "Never roll your own crypto",
              ],
              `Symmetric: same key encrypts/decrypts — fast (AES). Problem: sharing key securely.

Asymmetric: public key encrypts, private key decrypts — TLS handshakes, JWT signing (private), verify (public).

HTTPS = TLS encrypts data in transit between browser and server.`,
              [
                "Explain why HTTPS protects passwords in transit",
                "Match use case to symmetric or asymmetric (disk encryption, TLS, JWT)",
              ],
              ["AES: common symmetric encryption standard", "TLS: protocol securing HTTP traffic"],
            ),
          },
          {
            title: "Hashing & digital signatures",
            material: L(
              "Use hashes for passwords and signatures for integrity/authentication.",
              [
                "Differentiate hashing from encryption (one-way)",
                "Explain bcrypt/argon2 for password storage",
                "Describe how digital signatures verify authenticity",
              ],
              `Hash: fixed-length fingerprint — not reversible. Passwords: hash + salt with slow algorithm (bcrypt).

SHA-256 for file integrity check. Signatures: private key signs, public key verifies document wasn't altered.

Never store plaintext passwords. This LMS uses bcrypt — good practice.`,
              [
                "Explain why rainbow tables defeat unsalted MD5 passwords",
                "Verify a file's SHA-256 checksum manually once",
              ],
              ["Salt: random data added before hashing passwords", "Digital signature: proves origin and integrity"],
            ),
          },
        ],
      },
      {
        topic: "Network Security",
        lessons: [
          {
            title: "Firewalls & VPNs",
            material: L(
              "Control traffic with firewalls and secure remote access with VPNs.",
              [
                "Explain stateful firewall rules",
                "Describe site-to-site vs remote-access VPN",
                "Place WAF in front of web apps",
              ],
              `Firewall: allow/deny by IP, port, protocol. Default deny inbound on servers.

VPN: encrypted tunnel — remote admin accesses private network safely.

WAF (Web Application Firewall): filters HTTP attacks (SQLi, XSS) at edge.`,
              [
                "Write 3 firewall rules for a web + SSH server",
                "When would staff use VPN to access internal admin tools?",
              ],
              ["WAF: firewall for HTTP-layer attacks", "VPN: encrypted tunnel over public network"],
            ),
          },
          {
            title: "Common network attacks",
            material: L(
              "Recognize MITM, DDoS, DNS spoofing, and phishing delivery.",
              [
                "Describe man-in-the-middle and certificate pinning mitigation",
                "Explain volumetric DDoS vs application-layer DDoS",
                "Identify phishing red flags",
              ],
              `MITM: attacker intercepts traffic — HTTPS with valid certs mitigates. DDoS: flood resources — use CDN/rate limits.

Phishing: trick users into revealing credentials — training + MFA critical.

DNS spoofing: fake DNS answers — DNSSEC, DoH help.`,
              [
                "List 5 phishing email indicators",
                "Map one mitigation each for DDoS and MITM",
              ],
              ["MITM: attacker relays traffic secretly", "DDoS: distributed denial of service flood"],
            ),
          },
        ],
      },
      {
        topic: "Application Security",
        lessons: [
          {
            title: "OWASP Top 10",
            material: L(
              "Study the most critical web application security risks.",
              [
                "Name injection, broken auth, XSS, SSRF from OWASP Top 10",
                "Map each risk to an LMS example",
                "Use OWASP ASVS as improvement checklist",
              ],
              `Injection: unsanitized input → SQL/shell. Broken auth: weak sessions, no MFA. XSS: script in page viewed by others.

IDOR: changing /api/user/123 to /124 accesses others' data — authorize every request.

Keep dependencies updated; vulnerabilities in libraries are common.`,
              [
                "Find one place parameterized queries prevent SQL injection",
                "Describe an IDOR scenario for student grades API",
              ],
              ["Injection: untrusted input interpreted as code", "XSS: cross-site scripting in browser"],
            ),
          },
          {
            title: "Secure coding practices",
            material: L(
              "Write defensively: validate input, encode output, fail securely.",
              [
                "Validate with allowlists on server side",
                "Encode output in HTML context",
                "Use secrets manager; no keys in source",
              ],
              `Never trust client input — validate type, length, range server-side. Zod schemas in this LMS help.

Output encoding stops XSS. CSP headers add defense in depth.

Principle of least privilege in code: admin routes check role every time.`,
              [
                "Audit one API route for authZ check on every method",
                "Add one security header (CSP or X-Frame-Options) in Next config",
              ],
              ["Allowlist validation: only permit known-good values", "CSP: Content Security Policy header"],
            ),
          },
        ],
      },
      {
        topic: "Identity & Access",
        lessons: [
          {
            title: "Authentication & MFA",
            material: L(
              "Implement strong authentication and multi-factor options.",
              [
                "Compare passwords, OAuth, and passkeys",
                "Explain TOTP/WebAuthn MFA",
                "Secure session cookies (httpOnly, secure, sameSite)",
              ],
              `Passwords: slow hash + rate limit login. MFA: something you know + have/device.

OAuth/OIDC: "Login with Google" — delegate identity. Passkeys: phishing-resistant future.

Session cookies: httpOnly (no JS access), Secure (HTTPS), short expiry + rotation.`,
              [
                "List how this LMS secures sessions (JWT cookie flags)",
                "Design MFA rollout for admin accounts",
              ],
              ["MFA: multi-factor authentication", "OAuth: delegated authorization framework"],
            ),
          },
          {
            title: "Authorization models",
            material: L(
              "Enforce who can do what with RBAC, ABAC, and policy checks.",
              [
                "Implement role-based access (student/parent/admin)",
                "Check authorization on every sensitive action",
                "Avoid security by obscurity",
              ],
              `Authentication = who you are. Authorization = what you may do.

RBAC: roles map to permissions — this LMS uses STUDENT/PARENT/ADMIN.

Always verify resource ownership: parent sees only linked children; student only own submissions.`,
              [
                "Write permission matrix: 5 actions × 3 roles for LMS",
                "Find one API that must verify resource ownership — describe check",
              ],
              ["RBAC: role-based access control", "Authorization: permission enforcement"],
            ),
          },
        ],
      },
      {
        topic: "Defense & Response",
        lessons: [
          {
            title: "Incident response basics",
            material: L(
              "Follow incident response phases: prepare, detect, contain, eradicate, recover, learn.",
              [
                "Draft an incident response checklist",
                "Define roles: who declares incident",
                "Preserve logs for forensics",
              ],
              `Preparation: contacts, backups, runbooks. Detection: monitoring, user reports.

Containment: isolate affected systems, revoke tokens. Eradication: patch, remove malware.

Post-incident: blameless postmortem, improve controls.`,
              [
                "Write 6-step IR plan outline for LMS data breach",
                "List logs you'd preserve after suspected unauthorized access",
              ],
              ["Containment: limiting blast radius of incident", "Postmortem: retrospective after incident"],
            ),
          },
          {
            title: "Hardening checklists",
            material: L(
              "Apply baseline hardening for servers, apps, and accounts.",
              [
                "Use CIS benchmarks mindset",
                "Disable defaults; patch regularly",
                "Enable audit logging",
              ],
              `Checklist: remove default creds, firewall minimum ports, auto security updates, 2FA on admin, encrypt data at rest, backup tested restores.

App: dependency scanning (npm audit), SAST, secrets scanning in CI.

Review quarterly — attack surface changes with features.`,
              [
                "Complete a 10-item hardening checklist for production LMS",
                "Run npm audit and triage one finding",
              ],
              ["CIS benchmark: industry security configuration guide", "Patch management: applying security updates"],
            ),
          },
        ],
      },
    ],
  },

  // ── 9. Mobile App Development with Flutter ────────────────────────────────
  {
    title: "Mobile App Development with Flutter",
    description:
      "Build beautiful cross-platform mobile apps for iOS and Android with a single codebase.",
    price: 4900,
    references: [
      { label: "Flutter framework overview", url: "https://www.youtube.com/watch?v=VPvVD8t02U8" },
      { label: "Dart language quick intro", url: "https://www.youtube.com/watch?v=1ukSR1GRtMU" },
    ],
    weeks: [
      {
        topic: "Getting Started",
        lessons: [
          {
            title: "Installing Flutter & Dart",
            material: L(
              "Set up Flutter SDK, IDE plugins, and verify with flutter doctor.",
              [
                "Install Flutter SDK and add to PATH",
                "Run flutter doctor and resolve issues",
                "Create a new project with flutter create",
              ],
              `flutter.dev docs: download SDK, enable platform toolchains (Xcode for iOS, Android Studio for Android).

flutter doctor reports missing pieces. VS Code or Android Studio with Flutter/Dart plugins.

flutter create my_app generates lib/main.dart entry point.`,
              [
                "Run flutter doctor until all critical checks pass",
                "Create project and run on emulator or device",
              ],
              ["flutter doctor: environment diagnostic tool", "Dart: language used by Flutter"],
            ),
          },
          {
            title: "Your first app",
            material: L(
              "Understand main(), MaterialApp, Scaffold, and hot reload.",
              [
                "Edit lib/main.dart to change UI text",
                "Use hot reload during development",
                "Structure app with Scaffold appBar and body",
              ],
              `void main() => runApp(MyApp()); root widget builds MaterialApp with theme and home.

Scaffold: app bar, body, FAB layout shell. Hot reload: save file → UI updates in ~1s without full restart.

StatelessWidget for static UI; StatefulWidget when data changes.`,
              [
                "Change app title and home screen greeting",
                "Add a FloatingActionButton that increments a counter (StatefulWidget)",
              ],
              ["Hot reload: fast UI update without restart", "Widget: immutable UI description in Flutter"],
            ),
          },
        ],
      },
      {
        topic: "Widgets",
        lessons: [
          {
            title: "Stateless vs stateful widgets",
            material: L(
              "Choose the right widget type and manage local UI state.",
              [
                "Build StatelessWidget with final fields",
                "Update UI with setState in State class",
                "Extract reusable widgets",
              ],
              `StatelessWidget: build() depends only on constructor params — pure presentation.

StatefulWidget: State object holds mutable data; setState(() { count++; }) triggers rebuild.

Split large build methods into smaller widgets for readability and performance.`,
              [
                "Refactor counter app: CounterDisplay (stateless) + CounterPage (stateful)",
                "List when you'd pick each widget type",
              ],
              ["setState: marks state dirty and schedules rebuild", "build(): returns widget tree"],
            ),
          },
          {
            title: "Layout widgets",
            material: L(
              "Arrange UI with Row, Column, Expanded, Stack, and ListView.",
              [
                "Compose layouts with flex widgets",
                "Scroll long content with ListView.builder",
                "Apply padding and alignment",
              ],
              `Row/Column: horizontal/vertical children. Expanded/Flexible: flex sizing in flex containers.

Stack: overlapping children (badges on icons). ListView.builder: efficient long lists — builds visible items only.

Padding, SizedBox, Center for spacing — prefer theme constants.`,
              [
                "Build a course card: image, title, progress bar in a Row/Column layout",
                "Render 50 list items with ListView.builder",
              ],
              ["ListView.builder: lazy list for large data", "Expanded: child fills remaining flex space"],
            ),
          },
        ],
      },
      {
        topic: "Navigation",
        lessons: [
          {
            title: "Routes & navigation",
            material: L(
              "Navigate between screens with Navigator and named routes.",
              [
                "Push and pop routes on Navigator stack",
                "Define routes map in MaterialApp",
                "Use go_router for declarative routing (intro)",
              ],
              `Navigator.push(context, MaterialPageRoute(builder: (_) => DetailPage()));

Named routes: routes: { '/home': (c) => Home(), '/course': (c) => Course() }; Navigator.pushNamed(context, '/course').

go_router package: URL-like paths, deep linking — common in production apps.`,
              [
                "Add second screen and navigate from list tap",
                "Implement back button behavior with pop",
              ],
              ["Route: screen entry in navigation stack", "Navigator: stack-based navigation manager"],
            ),
          },
          {
            title: "Passing data between screens",
            material: L(
              "Pass arguments via constructors, settings.arguments, or state management.",
              [
                "Pass course id to detail screen",
                "Return result from screen with pop result",
                "Avoid global singletons for simple params",
              ],
              `Constructor: Navigator.push(context, MaterialPageRoute(builder: (_) => Detail(course: c))).

pop with result: Navigator.pop(context, selectedId); await push for return value.

For deep stacks, consider state management (Provider) instead of passing through many layers.`,
              [
                "Open course detail with id; display title on second screen",
                "Pop with 'enrolled' flag and show snackbar on home",
              ],
              ["Route arguments: data passed between screens", "SnackBar: brief bottom message"],
            ),
          },
        ],
      },
      {
        topic: "State Management",
        lessons: [
          {
            title: "setState & InheritedWidget",
            material: L(
              "Manage state locally and propagate theme/data with InheritedWidget.",
              [
                "Know limits of setState for large apps",
                "Use Theme.of(context) as InheritedWidget example",
                "Lift state up when siblings need same data",
              ],
              `setState fine for single-screen state. When many widgets need same data, lift state to common ancestor or use Provider.

InheritedWidget: efficient dependency injection down tree — Theme, MediaQuery use this pattern.

Provider package wraps InheritedWidget ergonomically.`,
              [
                "Lift counter state to parent shared by two child widgets",
                "Read ThemeData colors via Theme.of(context)",
              ],
              ["Lift state up: move shared state to ancestor", "InheritedWidget: propagate data down tree"],
            ),
          },
          {
            title: "Provider basics",
            material: L(
              "Share app state with the provider package.",
              [
                "Wrap app in ChangeNotifierProvider",
                "Call notifyListeners on data change",
                "Consume with Consumer or context.watch",
              ],
              `class Cart extends ChangeNotifier { void add() { ... notifyListeners(); } }

MultiProvider at root. context.watch<Cart>() rebuilds on change; read for one-off actions.

Separate models: AuthProvider, CourseListProvider.`,
              [
                "Implement EnrolledCoursesProvider with add/remove/list",
                "Show course count in AppBar via Consumer",
              ],
              ["ChangeNotifier: observable state object", "notifyListeners: signal UI rebuild"],
            ),
          },
        ],
      },
      {
        topic: "Data & APIs",
        lessons: [
          {
            title: "Calling REST APIs",
            material: L(
              "Fetch JSON from HTTP APIs with http package and handle loading/error UI.",
              [
                "GET /api/courses with http.get",
                "Parse JSON with dart:convert",
                "Show CircularProgressIndicator while loading",
              ],
              `final res = await http.get(Uri.parse('$base/courses')); if (res.statusCode == 200) jsonDecode(res.body).

Model classes with fromJson factory. FutureBuilder displays loading/error/data states.

Store API base URL in config — not hardcoded secrets.`,
              [
                "Fetch course list from LMS API and show in ListView",
                "Handle 401 with login redirect message",
              ],
              ["FutureBuilder: widget built from async snapshot", "fromJson: deserialize JSON to Dart object"],
            ),
          },
          {
            title: "Local storage",
            material: L(
              "Persist tokens and preferences with shared_preferences or secure_storage.",
              [
                "Save auth token securely",
                "Cache last-viewed course id",
                "Choose shared_preferences vs flutter_secure_storage",
              ],
              `shared_preferences: simple key-value (theme, last tab). flutter_secure_storage: Keychain/Keystore for tokens.

On logout: clear secure storage. On launch: read token → auto-login or show login.

Hive/SQLite for offline cached course content (advanced).`,
              [
                "Persist login token and restore session on app start",
                "Clear storage on logout button",
              ],
              ["Secure storage: encrypted device storage for secrets", "Cache: local copy of remote data"],
            ),
          },
        ],
      },
      {
        topic: "Publishing",
        lessons: [
          {
            title: "Theming & polish",
            material: L(
              "Apply consistent ThemeData, icons, and responsive layouts.",
              [
                "Define light/dark ThemeData",
                "Use const constructors where possible",
                "Test on multiple screen sizes",
              ],
              `ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo)) — Material 3.

const widgets where values don't change — reduces rebuild work.

LayoutBuilder or MediaQuery for tablet vs phone layouts.`,
              [
                "Add dark mode toggle persisting to shared_preferences",
                "Audit app for hardcoded colors — move to theme",
              ],
              ["ThemeData: global visual configuration", "Material 3: latest Material Design system"],
            ),
          },
          {
            title: "Building for the stores",
            material: L(
              "Prepare release builds for Google Play and Apple App Store.",
              [
                "Set version in pubspec.yaml",
                "Build appbundle (Android) and ipa (iOS)",
                "Complete store listing and privacy policy",
              ],
              `Android: flutter build appbundle; signing key required — back up keystore!

iOS: Apple Developer account, certificates, flutter build ipa, TestFlight beta.

Store requirements: screenshots, description, privacy policy URL, content rating.`,
              [
                "Document release checklist for Android internal testing track",
                "List metadata needed for App Store Connect",
              ],
              ["App bundle: Android release format (.aab)", "TestFlight: iOS beta distribution"],
            ),
          },
        ],
      },
    ],
  },

  // ── 10. Database Design with SQL ──────────────────────────────────────────
  {
    title: "Database Design with SQL",
    description:
      "Model data, write powerful queries, and design performant relational databases.",
    price: 0,
    references: [
      { label: "SQL tutorial — full beginner reference", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY" },
      { label: "Database design concepts overview", url: "https://www.youtube.com/watch?v=7S_tz1z_5bA" },
    ],
    weeks: [
      {
        topic: "Relational Basics",
        lessons: [
          {
            title: "Tables, rows & keys",
            material: L(
              "Model entities as tables with primary and foreign keys.",
              [
                "Define primary key uniqueness",
                "Link tables with foreign keys",
                "Draw ER diagram for a simple LMS schema",
              ],
              `Table = relation. Row = record. Column = attribute.

Primary key (PK) uniquely identifies row — often surrogate id (UUID, serial).

Foreign key (FK) references PK in another table — enforces referential integrity (can't enroll student that doesn't exist).`,
              [
                "Draw ER diagram: User, Course, Enrollment for this LMS",
                "Write CREATE TABLE with PK and one FK",
              ],
              ["Primary key: unique row identifier", "Foreign key: reference to another table's key"],
            ),
          },
          {
            title: "Data types & constraints",
            material: L(
              "Choose appropriate SQL types and enforce rules with constraints.",
              [
                "Use INT, VARCHAR, TEXT, TIMESTAMP, BOOLEAN",
                "Apply NOT NULL, UNIQUE, CHECK, DEFAULT",
                "Understand ON DELETE CASCADE vs SET NULL",
              ],
              `Postgres types: TEXT for strings, TIMESTAMPTZ for moments, NUMERIC for money (not float).

CHECK (price >= 0). UNIQUE(email). DEFAULT now() on created_at.

ON DELETE CASCADE: delete child rows when parent deleted — Enrollment when User deleted.`,
              [
                "Add CHECK constraint: role IN ('STUDENT','PARENT','ADMIN')",
                "Compare CASCADE vs SET NULL for parent delete on StudentProfile",
              ],
              ["CHECK constraint: validates row data", "CASCADE: automatic delete of dependent rows"],
            ),
          },
        ],
      },
      {
        topic: "Querying",
        lessons: [
          {
            title: "SELECT, WHERE & ORDER BY",
            material: L(
              "Retrieve filtered, sorted data from one table.",
              [
                "Write SELECT with column list or *",
                "Filter with WHERE and AND/OR",
                "Sort with ORDER BY asc/desc",
              ],
              `SELECT name, email FROM "User" WHERE role = 'STUDENT' ORDER BY name;

LIKE '%@lms.test' for pattern match. LIMIT 20 for pagination.

Quote mixed-case identifiers in Postgres: "User" not user.`,
              [
                "List all published courses ordered by title",
                "Find parents whose email contains 'parent'",
              ],
              ["WHERE: row filter clause", "ORDER BY: sort result set"],
            ),
          },
          {
            title: "Aggregations & GROUP BY",
            material: L(
              "Summarize data with COUNT, SUM, AVG, and grouped aggregates.",
              [
                "Use COUNT(*) and COUNT(DISTINCT col)",
                "Group by column with GROUP BY",
                "Filter groups with HAVING",
              ],
              `SELECT course_id, COUNT(*) FROM "Enrollment" GROUP BY course_id;

HAVING COUNT(*) > 10 — filter after aggregation (WHERE filters rows before).

AVG(completion) per course from Progress table.`,
              [
                "Count enrollments per course; show courses with 5+ students",
                "Average progress per student for one course",
              ],
              ["Aggregate function: computes summary over rows", "HAVING: filter on grouped results"],
            ),
          },
        ],
      },
      {
        topic: "Joins",
        lessons: [
          {
            title: "Inner & outer joins",
            material: L(
              "Combine tables with INNER, LEFT, RIGHT, and FULL joins.",
              [
                "Join User to Enrollment on student id",
                "Use table aliases for readability",
                "Understand when rows are excluded",
              ],
              `INNER JOIN: only matching rows. LEFT JOIN: all left rows, nulls if no match on right.

SELECT u.name, c.title FROM "User" u
JOIN "Enrollment" e ON e.student_id = u.id
JOIN "Course" c ON c.id = e.course_id;

LEFT JOIN finds students with zero enrollments.`,
              [
                "List student names with enrolled course titles (inner join)",
                "List all students and course count including zero enrollments",
              ],
              ["INNER JOIN: intersection of matching keys", "LEFT JOIN: preserve all left table rows"],
            ),
          },
          {
            title: "Subqueries & CTEs",
            material: L(
              "Write readable complex queries with subqueries and WITH clauses.",
              [
                "Use subquery in WHERE and FROM",
                "Refactor to CTE (WITH) for clarity",
                "Know correlated subquery concept",
              ],
              `WITH enrolled AS (
  SELECT student_id, COUNT(*) AS n FROM "Enrollment" GROUP BY student_id
)
SELECT * FROM enrolled WHERE n >= 3;

CTEs improve readability vs nested subqueries. Recursive CTEs for hierarchies (advanced).`,
              [
                "Rewrite a subquery filter as a CTE",
                "Find courses with above-average enrollment count",
              ],
              ["CTE: Common Table Expression (WITH clause)", "Correlated subquery: references outer query"],
            ),
          },
        ],
      },
      {
        topic: "Data Modeling",
        lessons: [
          {
            title: "Normalization",
            material: L(
              "Apply 1NF, 2NF, 3NF to reduce redundancy and update anomalies.",
              [
                "Identify repeating groups and partial dependencies",
                "Split tables to eliminate redundancy",
                "Balance normalization vs pragmatic denormalization",
              ],
              `1NF: atomic columns, no repeating groups. 2NF: no partial dependency on composite key. 3NF: no transitive dependency (col depends on non-key col).

Example: don't store instructor email on every enrollment row — link to User.

Denormalize read-heavy reporting tables intentionally with sync jobs.`,
              [
                "Normalize a denormalized grade spreadsheet into 3 tables",
                "Give one LMS example where denormalization might be OK",
              ],
              ["Normalization: organizing columns to reduce redundancy", "Update anomaly: inconsistent data after partial update"],
            ),
          },
          {
            title: "Designing relationships",
            material: L(
              "Model one-to-one, one-to-many, and many-to-many relationships.",
              [
                "Use junction table for many-to-many",
                "Choose optional vs mandatory relationships",
                "Document cardinality in ER diagrams",
              ],
              `1:N — Course to Modules (course_id on Module). M:N — Students and Courses via Enrollment junction with extra columns (enrolled_at).

1:1 — User to StudentProfile (user_id unique on profile).

Optional FK nullable: parentId on StudentProfile for students without linked parent.`,
              [
                "Design junction table for Course-Tag many-to-many",
                "Explain Enrollment as junction with metadata columns",
              ],
              ["Junction table: resolves many-to-many", "Cardinality: numeric relationship between entities"],
            ),
          },
        ],
      },
      {
        topic: "Performance",
        lessons: [
          {
            title: "Indexes & query plans",
            material: L(
              "Speed up queries with indexes and read EXPLAIN plans.",
              [
                "Create index on frequently filtered/joined columns",
                "Run EXPLAIN ANALYZE on slow query",
                "Understand sequential scan vs index scan",
              ],
              `CREATE INDEX idx_enrollment_course ON "Enrollment"(course_id);

B-tree default — good for =, <, >. Composite index (student_id, course_id) for pair lookups.

EXPLAIN ANALYZE SELECT ... shows planner choice — Seq Scan on huge table = consider index.`,
              [
                "EXPLAIN a join query before and after adding index",
                "List columns worth indexing on LMS schema",
              ],
              ["Index: structure speeding lookups", "Seq Scan: reading entire table row by row"],
            ),
          },
          {
            title: "Avoiding common pitfalls",
            material: L(
              "Spot N+1 queries, SELECT *, and missing constraints causing bugs.",
              [
                "Batch queries instead of per-row loops in app code",
                "Select only needed columns",
                "Use transactions for multi-step consistency",
              ],
              `N+1: load 100 courses then 100 queries for instructor — fix with JOIN or include in ORM.

SELECT * wastes I/O — name columns. Missing index on FK columns hurts joins.

Prisma include/select helps avoid N+1 in this LMS stack.`,
              [
                "Identify N+1 scenario in pseudo-code and fix with one query",
                "Write transaction: transfer enrollment only if seat available",
              ],
              ["N+1 query problem: 1 + N queries instead of 1", "Transaction: atomic group of SQL statements"],
            ),
          },
        ],
      },
      {
        topic: "Transactions",
        lessons: [
          {
            title: "ACID & isolation levels",
            material: L(
              "Understand transactional guarantees and isolation tradeoffs.",
              [
                "Define Atomicity, Consistency, Isolation, Durability",
                "Compare READ COMMITTED vs REPEATABLE READ",
                "Recognize dirty read, non-repeatable read, phantom",
              ],
              `BEGIN; UPDATE ...; INSERT ...; COMMIT; — all succeed or all rollback on error.

Postgres default READ COMMITTED — each statement sees committed data. SERIALIZABLE strictest, slower.

Choose isolation based on concurrency needs — most apps OK with default.`,
              [
                "Write SQL transaction enrolling student and creating progress row",
                "Describe phantom read in plain language",
              ],
              ["ACID: transactional reliability properties", "Isolation level: how concurrent transactions interact"],
            ),
          },
          {
            title: "Locks & concurrency",
            material: L(
              "Handle concurrent updates with row locks and optimistic patterns.",
              [
                "Use SELECT FOR UPDATE for pessimistic locking",
                "Compare optimistic locking with version column",
                "Avoid deadlocks with consistent lock order",
              ],
              `SELECT ... FOR UPDATE locks rows until transaction ends — use for seat booking.

Optimistic: version column incremented on update; UPDATE ... WHERE id=? AND version=? fails if someone else updated first.

Deadlock: two transactions wait on each other — DB kills one; retry logic in app.`,
              [
                "Sketch optimistic locking for assignment submission update",
                "List two ways to prevent lost updates on progress percentage",
              ],
              ["Pessimistic lock: lock row before update", "Deadlock: circular wait between transactions"],
            ),
          },
        ],
      },
    ],
  },
];
