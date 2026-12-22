# Thu Zar Myint — Portfolio

Personal portfolio showcasing my experience as a Senior Web Developer, selected business platforms, and CV.

## About Me

I’m a Senior Web Developer specializing in PHP, Laravel, REST APIs, MySQL, PostgreSQL, JavaScript, Vue.js, and modern web technologies. I build and maintain business-focused web applications, from backend services and databases to responsive user experiences and cloud deployments.

I also have experience configuring and integrating ElevenLabs AI agents for web and WhatsApp experiences.

I am also expanding my skills in:

- Python
- FastAPI
- LangChain
- Retrieval-Augmented Generation (RAG)
- AI agents
- Optical Character Recognition (OCR)
- Docker
- AI application development

## Skills

- PHP and Laravel
- JavaScript, Vue.js, and React
- MySQL and PostgreSQL
- REST API development and integration
- Docker and AWS
- CI/CD and GitHub Actions
- ElevenLabs AI agent configuration and integration
- Web and WhatsApp integrations

## Featured Projects

- **Durian Doctor** — Regional grower-advisory platform with pest and disease diagnosis, knowledge resources, product catalogues, and an integrated AI agent.
- **Dandaragan Estate Wholesale** — B2B olive-oil ordering portal with business accounts, order fulfilment tracking, and purchase history.
- **Zagro Australia** — Animal-health online shop and corporate digital experience.
- **Zagro Sales Record Management** — Internal sales-record application (authorized users only).
- **Zagro Corporate** — Corporate website supporting Zagro's international agrisolutions business.

The live websites provide context about each product. Project summaries describe the work and capabilities shown in my CV.

## CV

The portfolio's CV section provides a summary of my profile, core strengths, and recent experience. It does not include a CV download or preview.

Visit the portfolio to explore the projects and their live links.

## Run Locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Vite will print the local development URL in the terminal, usually `http://localhost:5173/`.

## Build for Production

```bash
npm run build
npm run preview
```

The production build is generated in the `dist` directory. Deploy that directory to a static hosting provider such as Cloudflare Pages or Netlify.

## Contact

- GitHub: [@ThuzarMyint10](https://github.com/ThuzarMyint10)
- LinkedIn: [Thu Zar Myint](https://www.linkedin.com/in/thuzar-myint-a2a706258)
- Email: [thuzarmyint795@gmail.com](mailto:thuzarmyint795@gmail.com)

The contact form sends messages through EmailJS. Configure `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, and `VITE_EMAILJS_TEMPLATE_ID` in `.env.local`. The EmailJS template can use `name` or `from_name` for the sender's name, `email` or `reply_to` for their email, plus `company`, `phone`, and `message`. Set the template's Reply-To field to `{{reply_to}}`. The EmailJS private key is not needed in this browser app and must not be added to `VITE_` variables.
