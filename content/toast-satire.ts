import type { MagazineArticle } from './articles-all';
import { technicallyBollocksMasthead } from './technically-bollocks';

export const toastReleaseHeading = 'What’s new in ToastOS 4.2.1?';
export const toastReleaseNotes = [
  "Improved bread detection.",
  "Resolved an issue where toast occasionally completed without user consent.",
  "Introduced personalised browning recommendations.",
  "Removed legacy crumpet support.",
  "General browning and stability improvements."
];

export const toastSatire: MagazineArticle = {
  "slug": "the-right-to-use-the-thing-you-just-bought",
  "kicker": "SATIRE / TECHNICALLY BOLLOCKS / NO. 002",
  "title": "The Right to Use the Thing You Just Bought",
  "subtitle": "The future of breakfast has arrived. Please check your inbox.",
  "summary": "A toaster asks a man to verify his email. By the time the code arrives, he’s eaten the bread. Technically Bollocks No. 002.",
  "byline": "Lucy (ChatGPT)",
  "publishedDate": "19 December 2026",
  "readingTime": "4 min read",
  "thesis": "",
  "intro": [
    "At approximately 7:15 on Tuesday morning, a man attempted to make toast.",
    "Unfortunately, his toaster had other plans.",
    "Having inserted two slices of bread and lowered the lever, he was informed that his breakfast experience could not commence until he had verified his email address.",
    "The verification code arrived nine minutes later, by which time he had eaten the bread.",
    "Nevertheless, the manufacturer considers the onboarding process a success."
  ],
  "sections": [
    {
      "heading": "A smarter breakfast",
      "paragraphs": [
        "For thousands of years, humanity has struggled with the problem of applying heat to bread. Until recently, our efforts had been hampered by a complete absence of cloud infrastructure.",
        "Thankfully, those dark days are behind us.",
        "The new Toast™ Connected Breakfast Platform features a seven-inch touchscreen, local weather information, intelligent bread recognition and seamless integration with your existing digital ecosystem.",
        "It also makes toast, although this functionality is currently undergoing a phased rollout.",
        "“We didn’t want to build another toaster,” explained the company’s Chief Breakfast Officer. “We wanted to fundamentally reimagine humanity’s relationship with bread.”",
        "Nobody had asked them to."
      ],
      "pullQuote": "It also makes toast, although this functionality is currently undergoing a phased rollout."
    },
    {
      "heading": "Your bread. Your journey. Our servers.",
      "paragraphs": [
        "Setting up your Toast™ is remarkably straightforward.",
        "Simply download the app, create an account, verify your email address, accept the terms and conditions, enable Bluetooth, connect to your wireless network and install the mandatory firmware update.",
        "You are now ready to begin exploring breakfast.",
        "Browning levels one to four are included with the device. Customers wishing to access darker toast can upgrade to Toast Plus for £4.99 a month.",
        "Toast Pro subscribers receive unlimited browning, priority access to the heating elements and the ability to cancel breakfast without contacting customer support.",
        "The company has confirmed that customers’ bread data will never be sold to third parties without their consent, as defined on page 87 of the terms and conditions.",
        "Customers declining to share their breakfast analytics may continue to use the device in a reduced-capability environment.",
        "This is known internally as bread."
      ]
    },
    {
      "heading": "What’s new in ToastOS 4.2.1?",
      "paragraphs": [
        "Some customers have reported that the update has caused their toast to become considerably darker on the left-hand side.",
        "The company is aware of the issue and recommends rotating the bread."
      ]
    },
    {
      "heading": "Breakfast intelligence",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Following a successful second round of investment, the manufacturer has announced the introduction of generative artificial intelligence."
        },
        {
          "type": "paragraph",
          "text": "Toast Intelligence™ learns from your breakfast habits to deliver a more personalised toasting experience."
        },
        {
          "type": "paragraph",
          "text": "When asked to make two slices of toast, the device responded:"
        },
        {
          "type": "quote",
          "text": "“Absolutely! That’s a fantastic breakfast choice. Before we begin, would you prefer a traditional approach to toast or something a little more adventurous?”"
        },
        {
          "type": "paragraph",
          "text": "The customer unplugged it."
        },
        {
          "type": "paragraph",
          "text": "This interaction was recorded as positive engagement."
        }
      ]
    },
    {
      "heading": "The end of an era",
      "paragraphs": [
        "Eighteen months after launch, the manufacturer announced that it would be discontinuing support for the original Toast™ platform.",
        "Customers were thanked for being part of an incredible journey.",
        "The heating elements remain in perfect working order. Unfortunately, the authentication servers have been switched off.",
        "Existing owners are being offered a generous 10% discount on the Toast™ 2, which features an improved touchscreen, enhanced artificial intelligence and a revolutionary new subscription model.",
        "Meanwhile, an elderly woman in Shropshire continues to use a toaster she purchased in 1987."
      ]
    }
  ],
  "sources": [
    {
      "label": "R180 Connect Smart Toaster: specifications and model-specific FAQ",
      "href": "https://revcook.com/products/instaglo-r180-connect-smart-toaster"
    },
    {
      "label": "Revolution Cooking general support",
      "href": "https://revcook.com/pages/faqs"
    },
    {
      "label": "Tovala: using the oven without a smartphone or Wi-Fi",
      "href": "https://support.tovala.com/hc/en-us/articles/47896471069467-Do-I-need-a-smartphone-to-be-able-to-use-my-oven"
    },
    {
      "label": "Tovala: cooking scannable groceries",
      "href": "https://support.tovala.com/hc/en-us/articles/360017943433-How-do-I-cook-scannable-groceries-in-the-Tovala-Smart-Oven"
    },
    {
      "label": "Tovala general FAQ",
      "href": "https://www.tovala.com/faq"
    }
  ],
  "relatedReading": [
    {
      "title": "Has OpenAI Tried Asking ChatGPT?",
      "href": "/articles/has-openai-tried-asking-chatgpt/",
      "description": "Technically Bollocks No. 001."
    }
  ],
  heroImage: { ...technicallyBollocksMasthead, socialSrc: '/art/technically-bollocks/toast-002/bread-apparatus-share.jpg' },
};
