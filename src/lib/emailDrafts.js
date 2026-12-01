import { CONTACT_EMAIL } from './site.js'
import { getLastEmail } from './waitlist.js'

const PLAN_OPTIONS = 'Free audit / Recovery Sprint ($600/mo) / Recovery OS ($800/mo) / Not sure yet'
const TIMELINE_OPTIONS = 'ASAP / This quarter / Next quarter / Exploring'

const QUESTIONS = [
  '1. Which recovery engine fits us best — lead recovery, dormant customer reactivation, buying-committee intelligence or churn prevention?',
  '2. What recoverable-revenue range would you expect from our own pipeline?',
  '3. Free audit vs Recovery Sprint ($600/mo) vs Recovery OS ($800/mo): what is included, and how does the performance fee work?',
  '4. What access do you need, how does approval work, and how is recovered revenue measured?',
  '5. What would a 90-day rollout look like, and what do you need from us first?',
].join('\n')

const toMailto = (subject, body) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

const clean = (value, fallback = '') => {
  const text = value == null ? '' : String(value).trim()
  return text || fallback
}

/**
 * A ready-to-send audit-request draft for the `team@kreateyo.com` links.
 * The sender's last known email is prefilled when available; the rest is a
 * short questionnaire so the first reply is useful, not "tell us more".
 */
export const buildDirectMailto = (email = getLastEmail()) => {
  const savedEmail = clean(email, '[your work email]')
  const body = `Hi Kreateyo team,

I'd like a free revenue recovery audit.

Name: [your name]
Work email: ${savedEmail}
Company: [company]
Revenue / pipeline: [what you can share]
CRM / stack: [e.g. HubSpot, Salesforce, Pipedrive]
Approx. dormant leads / trials / accounts: [number]
Where the pipeline is hiding: [trials / proposals / no-reply threads / churn]
Current follow-up process: [what happens today]

What I'd like to cover:
${QUESTIONS}

Plan interest: ${PLAN_OPTIONS}
Timeline: ${TIMELINE_OPTIONS}

If it is easier, I can book a call: https://calendly.com/kreateyo

Thanks,
[your name]
[company]
[work email]`

  return toMailto('Recovery audit request — 90-day pipeline review', body)
}

/**
 * The fallback used after a form submission when the form providers fail.
 * It includes every submitted field, a readable summary and the same
 * questionnaire so the email is still a qualified audit request.
 */
export const buildLeadMailto = ({ fields = {}, subject, template = 'audit' } = {}) => {
  const name = clean(fields.name, 'Website visitor')
  const email = clean(fields.email, 'Not provided')
  const company = clean(fields.company, 'Not provided')
  const revenue = clean(fields.revenue, 'Not provided')
  const source = clean(fields.source, 'Website form')
  const page = clean(fields.page)
  const plan = clean(fields.plan, PLAN_OPTIONS)
  const timeline = clean(fields.timeline, TIMELINE_OPTIONS)
  const isWaitlist = template === 'waitlist' || /waitlist/i.test(`${subject || ''} ${source}`)
  const rawMessage = clean(
    fields.message,
    isWaitlist
      ? 'I would like a free audit when a slot opens.'
      : 'Not sure yet — please help me identify the biggest leaks.',
  )
  const message = rawMessage.length > 650 ? `${rawMessage.slice(0, 650).trim()}…` : rawMessage
  const subjectLine = clean(
    subject,
    `Recovery audit request — ${company !== 'Not provided' ? company : name} — ${revenue}`,
  )
  const known = new Set([
    'name',
    'email',
    'company',
    'revenue',
    'plan',
    'timeline',
    'message',
    'source',
    'page',
    'subject',
  ])
  const extras = Object.entries(fields)
    .filter(([key, value]) => !known.has(key) && value != null && String(value).trim() !== '')
    .map(([key, value]) => `${key.replace(/_/g, ' ')}: ${value}`)
    .join('\n')

  const body = `Hi Kreateyo team,

${isWaitlist ? 'I’d like to join the recovery waitlist. Details from my signup:' : 'I’d like a free revenue recovery audit. Details from my request:'}

Name: ${name}
Work email: ${email}
Company: ${company}
Revenue / pipeline: ${revenue}
Source: ${source}${page ? `\nPage: ${page}` : ''}

Where the pipeline is hiding:
${message}

What I’d like to cover:
${QUESTIONS}

Plan interest: ${plan}
Timeline: ${timeline}${extras ? `\n\nRequest metadata:\n${extras}` : ''}

If it is easier, I can book a call: https://calendly.com/kreateyo

Thanks,
${name}
${company}
${email}`

  return toMailto(subjectLine, body)
}
