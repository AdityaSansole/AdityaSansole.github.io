const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
	menuButton.addEventListener("click", () => {
		const isOpen = menuButton.getAttribute("aria-expanded") === "true";
		menuButton.setAttribute("aria-expanded", String(!isOpen));
		menuButton.textContent = isOpen ? "Menu" : "Close";
		navLinks.classList.toggle("is-open", !isOpen);
	});

	navLinks.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => {
			menuButton.setAttribute("aria-expanded", "false");
			menuButton.textContent = "Menu";
			navLinks.classList.remove("is-open");
		});
	});
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const contact = window.PORTFOLIO_CONTACT;
const contactMethods = document.querySelector("#contact-methods");
const contactSocials = document.querySelector("#contact-socials");
const copyStatus = document.querySelector("#copy-status");

const contactIcons = {
	email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
	phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6.6 3.8 9.4 3l2 4.7-2 1.5a15 15 0 0 0 5.4 5.4l1.5-2 4.7 2-.8 2.8a2 2 0 0 1-2.2 1.5A16.5 16.5 0 0 1 5.1 6a2 2 0 0 1 1.5-2.2Z"/></svg>',
	copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>',
	github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.2 3.26.92.1-.72.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>',
	linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.64h.05A3.95 3.95 0 0 1 16.7 8.7c3.9 0 4.62 2.57 4.62 5.91V21h-3.76v-5.67c0-1.35-.03-3.09-1.88-3.09-1.88 0-2.17 1.47-2.17 2.99V21H9.5V9Z"/></svg>',
	streamlit: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 10 5.75v2.5L12 16 2 10.25v-2.5L12 2Zm0 2.3L6 7.75l6 3.45 6-3.45-6-3.45ZM2 13.75v-2.5L12 17l10-5.75v2.5L12 19.5 2 13.75Zm0 4v-2.5L12 21l10-5.75v2.5L12 23 2 17.75Z"/></svg>',
};

function createContactLink({ label, href, icon, className = "contact-method", external = false }) {
	const link = document.createElement("a");
	link.className = className;
	link.href = href;
	link.setAttribute("aria-label", label);
	if (external) {
		link.target = "_blank";
		link.rel = "noopener noreferrer";
	}
	link.innerHTML = `${contactIcons[icon]}<span>${label}</span>`;
	return link;
}

function createCopyButton({ label, value, icon, successMessage }) {
	const button = document.createElement("button");
	button.type = "button";
	button.className = "contact-method copy-value";
	button.setAttribute("aria-label", `Copy ${label}`);
	button.innerHTML = `${contactIcons[icon]}<span>Copy ${label}</span>`;
	button.addEventListener("click", async () => {
		if (copyStatus) copyStatus.textContent = "";
		try {
			if (navigator.clipboard && window.isSecureContext) {
				await navigator.clipboard.writeText(value);
			} else {
				const temporaryInput = document.createElement("textarea");
				temporaryInput.value = value;
				temporaryInput.setAttribute("readonly", "");
				temporaryInput.style.position = "fixed";
				temporaryInput.style.opacity = "0";
				document.body.append(temporaryInput);
				temporaryInput.select();
				const copied = document.execCommand("copy");
				temporaryInput.remove();
				if (!copied) throw new Error("Clipboard copy was not permitted");
			}
			if (copyStatus) copyStatus.textContent = successMessage;
		} catch {
			if (copyStatus) copyStatus.textContent = `Couldn’t copy ${label.toLowerCase()} automatically. Please select it and copy it.`;
		}
	});
	return button;
}

if (contact && contactMethods && contactSocials) {
	const emailHref = `mailto:${contact.email}?subject=${encodeURIComponent("Website Inquiry")}`;
	const heroEmail = document.querySelector("#hero-email-link");
	if (heroEmail) heroEmail.href = emailHref;

	contactMethods.append(
		createContactLink({ label: contact.email, href: emailHref, icon: "email" }),
		createContactLink({ label: `Call ${contact.phoneDisplay}`, href: `tel:${contact.phoneDial}`, icon: "phone" }),
		createCopyButton({ label: "email address", value: contact.email, icon: "copy", successMessage: "Email copied!" }),
		createCopyButton({ label: "phone number", value: contact.phoneDisplay, icon: "copy", successMessage: "Phone number copied!" }),
	);

	[
		{ label: "GitHub", href: contact.profiles.github, icon: "github" },
		{ label: "LinkedIn", href: contact.profiles.linkedin, icon: "linkedin" },
		{ label: "Streamlit", href: contact.profiles.streamlit, icon: "streamlit" },
	].forEach((profile) => {
		contactSocials.append(createContactLink({
			...profile,
			className: "social-link",
			external: true,
		}));
	});
}

const progressIndicator = document.querySelector("#scroll-progress");
const backToTopButton = document.querySelector("#back-to-top");
let scrollUpdateQueued = false;

function updateScrollFeedback() {
	const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
	const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
	if (progressIndicator) progressIndicator.style.transform = `scaleX(${progress})`;
	if (backToTopButton) backToTopButton.classList.toggle("is-visible", window.scrollY > 480);
	scrollUpdateQueued = false;
}

window.addEventListener("scroll", () => {
	if (scrollUpdateQueued) return;
	scrollUpdateQueued = true;
	window.requestAnimationFrame(updateScrollFeedback);
}, { passive: true });
updateScrollFeedback();

if (backToTopButton) {
	backToTopButton.addEventListener("click", () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	});
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll("main > .section, .hero-card, .contact-card");
if (!prefersReducedMotion && "IntersectionObserver" in window) {
	const revealObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;
			entry.target.classList.add("is-visible");
			observer.unobserve(entry.target);
		});
	}, { threshold: 0.08 });

	revealTargets.forEach((target) => {
		target.classList.add("reveal-on-scroll");
		revealObserver.observe(target);
	});
} else {
	revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const observedSections = sectionLinks
	.map((link) => document.querySelector(link.getAttribute("href")))
	.filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
	const activeSectionObserver = new IntersectionObserver((entries) => {
		const activeEntry = entries
			.filter((entry) => entry.isIntersecting)
			.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
		if (!activeEntry) return;

		sectionLinks.forEach((link) => {
			if (link.getAttribute("href") === `#${activeEntry.target.id}`) {
				link.setAttribute("aria-current", "location");
			} else {
				link.removeAttribute("aria-current");
			}
		});
	}, { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.15, 0.5] });

	observedSections.forEach((section) => activeSectionObserver.observe(section));
}

const askAiWidget = document.querySelector("#ask-ai");
const askAiToggle = document.querySelector("#ask-ai-toggle");
const askAiPanel = document.querySelector("#ask-ai-panel");
const askAiClose = document.querySelector("#ask-ai-close");
const setAskAiOpen = (isOpen) => {
	if (!askAiWidget || !askAiToggle || !askAiPanel) return;
	askAiWidget.classList.toggle("is-open", isOpen);
	askAiToggle.setAttribute("aria-expanded", String(isOpen));
	askAiPanel.setAttribute("aria-hidden", String(!isOpen));
	if (isOpen) document.querySelector("#ai-chat-input")?.focus();
	else askAiToggle.focus();
};
askAiToggle?.addEventListener("click", () => {
	setAskAiOpen(askAiToggle.getAttribute("aria-expanded") !== "true");
});
askAiClose?.addEventListener("click", () => setAskAiOpen(false));
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && askAiWidget?.classList.contains("is-open")) setAskAiOpen(false);
});

const knowledgeBaseElement = document.querySelector("#ai-knowledge-base");
const chatForm = document.querySelector("#ai-chat-form");
const chatInput = document.querySelector("#ai-chat-input");
const chatLog = document.querySelector("#ai-chat-log");
const starterQuestions = document.querySelectorAll(".starter-question");

if (knowledgeBaseElement && chatForm && chatInput && chatLog) {
	const stopWords = new Set([
		"a", "about", "an", "and", "are", "as", "at", "be", "by", "can", "do", "does", "for", "from", "how", "i", "in", "into", "is", "it", "me", "my", "of", "on", "or", "please", "tell", "that", "the", "to", "use", "what", "when", "where", "which", "who", "why", "with", "you", "your",
	]);
	const tokenize = (value) => (value.toLowerCase().match(/[a-z0-9+#.-]+/g) || [])
		.filter((token) => token.length > 1 && !stopWords.has(token));

	let knowledge = [];
	try {
		knowledge = JSON.parse(knowledgeBaseElement.textContent);
	} catch {
		knowledge = [];
	}

	const indexedKnowledge = knowledge.map((entry) => ({
		...entry,
		tokens: tokenize(`${entry.title} ${(entry.keywords || []).join(" ")} ${entry.answer}`),
	}));
	const documentFrequency = new Map();
	indexedKnowledge.forEach(({ tokens }) => {
		new Set(tokens).forEach((token) => documentFrequency.set(token, (documentFrequency.get(token) || 0) + 1));
	});

	const vectorize = (tokens) => {
		const counts = new Map();
		tokens.forEach((token) => counts.set(token, (counts.get(token) || 0) + 1));
		const weights = new Map();
		counts.forEach((count, token) => {
			const frequency = documentFrequency.get(token) || 0;
			const inverseDocumentFrequency = Math.log(1 + (indexedKnowledge.length + 1) / (frequency + 1)) + 1;
			weights.set(token, (1 + Math.log(count)) * inverseDocumentFrequency);
		});
		const magnitude = Math.sqrt([...weights.values()].reduce((sum, weight) => sum + weight * weight, 0)) || 1;
		weights.forEach((weight, token) => weights.set(token, weight / magnitude));
		return weights;
	};

	const knowledgeVectors = indexedKnowledge.map((entry) => ({ entry, vector: vectorize(entry.tokens) }));
	const appendChatMessage = (role, label, content) => {
		const message = document.createElement("div");
		message.className = "chat-message";
		message.dataset.role = role;
		const messageLabel = document.createElement("span");
		messageLabel.className = "chat-message-label";
		messageLabel.textContent = label;
		const messageContent = document.createElement("p");
		messageContent.textContent = content;
		message.append(messageLabel, messageContent);
		chatLog.append(message);
		chatLog.scrollTop = chatLog.scrollHeight;
	};

	const answerQuestion = (question) => {
		const queryVector = vectorize(tokenize(question));
		const matches = knowledgeVectors.map(({ entry, vector }) => {
			let similarity = 0;
			queryVector.forEach((weight, token) => {
				similarity += weight * (vector.get(token) || 0);
			});
			return { entry, similarity };
		}).sort((first, second) => second.similarity - first.similarity);

		if (!matches.length || matches[0].similarity < 0.08) {
			return "I couldn't find that detail in the portfolio information I have. Try asking about a project, RAG, backend skills, an internship, research, or credentials.";
		}
		return `${matches[0].entry.answer}\n\nPortfolio topic: ${matches[0].entry.title}`;
	};

	const submitQuestion = (question) => {
		const normalizedQuestion = question.trim();
		if (!normalizedQuestion) return;
		appendChatMessage("user", "You", normalizedQuestion);
		appendChatMessage("assistant", "Portfolio assistant · local match", answerQuestion(normalizedQuestion));
		chatInput.value = "";
		chatInput.focus();
	};

	chatForm.addEventListener("submit", (event) => {
		event.preventDefault();
		submitQuestion(chatInput.value);
	});
	starterQuestions.forEach((button) => {
		button.addEventListener("click", () => submitQuestion(button.dataset.question || button.textContent));
	});
}