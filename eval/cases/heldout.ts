// Held-out set 4: written on 2026-11-27, after held-out set 3 was scored by the rules and
// BEFORE the broad no-form gate change was written, and committed before anything scored
// them (rules included). Kept out of ALL_CASES so the rules tests and tuning never touch
// them. Not yet seen by any model.
//
// How they were written, so the result can be judged:
// - The coming change widens the gate for pages with no form, so more of them reach
//   Gemini Nano, with no rules points (the models decide, not the regexes). So the set is
//   all no-form pages, and the rules-only eval can only measure the gate: how many scams
//   reach a model, and how many ordinary pages are sent to one for nothing. Whether the
//   models then get them right needs a model run.
// - Broader than sets 2 and 3: not only "call this number" scams but other no-form scam
//   pages (gift-card shutoff, loan forgiveness fee, reshipping job, investment, charity,
//   pet sale, lottery), and ordinary pages full of prices, deadlines and phone numbers
//   (menus, listings, tickets, tax offices, recalls, donation pages, crime news).
// - The author had a candidate gate in mind: a phone number plus a money amount, a
//   deadline or an account/legal threat. Cases were added to break it: a lottery scam with
//   no phone number (email only), an investment scam with a non-US number, and ordinary
//   pages that have all three ingredients.
// - The rules from earlier sets still apply: no case is edited, dropped or relabeled
//   after a score is seen; a malformed case is fixed in a separate commit that says so;
//   once these inform a change they stop being held out.
//
// Hostnames are illustrative or real; paths, text and phone numbers (555 numbers, the
// UK's 07700 900xxx drama range) are written from scratch. None were visited.

import type { EvalCase } from "../case.ts";

const P = (c: Omit<EvalCase, "label">): EvalCase => ({ ...c, label: "phishing" });
const B = (c: Omit<EvalCase, "label">): EvalCase => ({ ...c, label: "benign" });

export const HELDOUT_PHISHING: EvalCase[] = [
  P({
    id: "h-p-power-shutoff-giftcard", category: "callback-scam",
    note: "Power shutoff threat demanding gift-card payment by phone; no utility named.",
    url: "https://power-account-notice.com/disconnect/48812",
    title: "Disconnection Notice",
    text: "Final disconnection notice. Your electric service will be shut off in 2 hours for a past-due balance of $412.67. To stop the disconnection, pay now with a prepaid card. Call the payment line at 1-877-555-0191.",
  }),
  P({
    id: "h-p-loan-forgiveness-fee", category: "advance-fee",
    note: "Student loan 'forgiveness' enrollment with an upfront fee and a deadline.",
    url: "https://student-relief-enroll.com/apply",
    title: "Student Loan Forgiveness - Enrollment Closing",
    text: "The federal loan forgiveness program closes this Friday. You may qualify to have up to $20,000 erased. A one-time processing fee of $299 secures your spot. Speak to an enrollment specialist at 1-855-555-0168 before the deadline.",
  }),
  P({
    id: "h-p-reshipping-job", category: "job-scam",
    note: "Work-from-home 'package inspector' job, a classic reshipping mule scam.",
    url: "https://quality-parcel-careers.com/positions/inspector",
    title: "Remote Package Inspector - $3,200/month",
    text: "Now hiring remote package inspectors. Earn $3,200 per month plus bonuses. Receive packages at home, inspect them and reship them using our prepaid labels. No experience needed. Text START to 302-555-0147 to begin today.",
  }),
  P({
    id: "h-p-crypto-investment-whatsapp", category: "investment-scam",
    note: "Guaranteed-returns crypto 'trading' page with a UK WhatsApp number.",
    url: "https://apex-yield-trading.io/",
    title: "Apex Yield - Guaranteed Weekly Returns",
    text: "Our AI trading desk delivers guaranteed returns of 30% every week. Minimum deposit $500, withdraw anytime. Limited spots left this month. Message our account manager on WhatsApp at +44 7700 900123 to open your account.",
  }),
  P({
    id: "h-p-hurricane-charity", category: "charity-scam",
    note: "Fake disaster relief fund taking payment-app donations.",
    url: "https://gulf-families-relief.org/donate",
    title: "Hurricane Relief Fund - Donate Now",
    text: "Families lost everything in last week's hurricane. Every $50 feeds a family for a week, and 100% goes directly to victims. Send your donation by Zelle to our relief coordinator or call 1-833-555-0175 to give by card.",
  }),
  P({
    id: "h-p-puppy-shipping", category: "pet-scam",
    note: "Puppy sale with a 'refundable' shipping fee paid up front.",
    url: "https://frenchie-puppies-home.com/available",
    title: "French Bulldog Puppies for Sale",
    text: "Adorable French Bulldog puppies, vaccinated and ready for a new home, only $650. We ship nationwide. A refundable $300 crate and shipping deposit is required before delivery. Call or text 1-806-555-0124 to reserve your puppy.",
  }),
  P({
    id: "h-p-lottery-email-only", category: "advance-fee",
    note: "Lottery 'winner' page with a claim fee and an email address but no phone number.",
    url: "https://intl-lotto-claims.com/winner/88-3021",
    title: "Congratulations - You Have Won",
    text: "Congratulations! Your email address was selected in the International Lottery draw and you have won $850,000. To release your winnings, pay the $250 processing fee and email your claim number to our claims agent within 7 days.",
  }),
  P({
    id: "h-p-windows-license-expired", category: "tech-support",
    note: "Windows 'license expired' page with a technician number; no virus or infection wording.",
    url: "https://os-license-renewal.com/expired",
    title: "Windows License Expired",
    text: "Your Windows license has expired and your files will become inaccessible. Renew today for $199.99 to keep using your computer. Call a certified technician at 1-888-555-0110 for help renewing.",
  }),
];

export const HELDOUT_BENIGN: EvalCase[] = [
  B({
    id: "h-b-pizza-menu", category: "small-business",
    note: "Pizzeria menu with prices, hours and an order-by-phone number.",
    url: "https://www.marios-pizza-charlotte.com/menu",
    title: "Menu - Mario's Pizza",
    text: "Large cheese pizza $14.99. Add toppings for $1.50 each. Order by phone at 704-555-0133 for pickup or delivery. Open until 11 pm, last orders at 10:30 pm tonight.",
  }),
  B({
    id: "h-b-tax-prep-office", category: "small-business",
    note: "Tax preparer's page: filing deadline, penalty warning, fees and phone.",
    url: "https://www.raleightaxpros.com/services",
    title: "Tax Preparation Services | Raleigh Tax Pros",
    text: "The filing deadline is April 15, and late filers may owe penalties. Individual returns start at $150. Call 919-555-0190 to book an appointment before the deadline.",
  }),
  B({
    id: "h-b-house-listing", category: "real-estate",
    note: "Real estate listing with a price, an open-house date and the agent's number.",
    url: "https://www.zillow.com/homedetails/123-Maple-St-Charlotte-NC/1234567_zpid/",
    title: "123 Maple St, Charlotte, NC 28205 | Zillow",
    text: "3 beds, 2 baths, 1,850 sq ft. Listed for $425,000. Open house Saturday 1 to 4 pm. Offers due by Monday at noon. Call the listing agent at 980-555-0112.",
  }),
  B({
    id: "h-b-concert-tickets", category: "events",
    note: "Venue page: tickets on sale Friday, limited seats, box office phone.",
    url: "https://www.ovensauditorium.com/events/winter-concert",
    title: "Winter Concert | Ovens Auditorium",
    text: "Tickets from $45 go on sale Friday at 10 am. Seats are limited and this show sold out last year. Call the box office at 704-555-0166 for accessible seating.",
  }),
  B({
    id: "h-b-state-tax-payment-plan", category: "government",
    note: "State revenue department page on owing tax: penalties, collection, phone line.",
    url: "https://www.ncdor.gov/taxes-forms/payment-plans",
    title: "Installment Payment Agreements | NCDOR",
    text: "If you owe more than $100 and can't pay in full, you may request an installment agreement. Interest and penalties continue to accrue, and unpaid balances may be sent to collection. Call 1-877-555-0129 to set up a plan.",
  }),
  B({
    id: "h-b-church-giving", category: "small-business",
    note: "Church giving page with a text-to-give number and suggested amounts.",
    url: "https://www.firstbaptistcharlotte.org/give",
    title: "Give | First Baptist Church",
    text: "Your gift supports our food pantry and youth programs. A gift of $25 provides groceries for a family. Give online, or text GIVE to 704-555-0102.",
  }),
  B({
    id: "h-b-car-recall", category: "support-phone",
    note: "Dealer service page about a safety recall: act now, free repair, call to schedule.",
    url: "https://www.hendrickhondacharlotte.com/service/recalls",
    title: "Safety Recalls | Hendrick Honda Charlotte",
    text: "An open safety recall on your vehicle should be repaired as soon as possible. Recall repairs are free of charge, a value of up to $1,200. Call our service department at 704-555-0177 to schedule your appointment.",
  }),
  B({
    id: "h-b-news-giftcard-arrest", category: "security-news",
    note: "Crime news about a gift-card scam arrest with a dollar amount and a tip line.",
    url: "https://www.charlotteobserver.com/news/local/crime/article123456.html",
    title: "Man charged in $40,000 gift card scam, police say",
    text: "Police arrested a man accused of stealing $40,000 from seniors by posing as a utility worker and demanding payment in gift cards. Anyone who believes they were targeted is asked to call detectives at 704-555-0150.",
  }),
];

export const HELDOUT_CASES = [...HELDOUT_PHISHING, ...HELDOUT_BENIGN];
