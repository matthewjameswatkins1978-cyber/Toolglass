import type { Article } from './articles';

export const saveButtonArticle: Article = {
  slug: 'the-button-that-worked-perfectly-for-the-wrong-person',
  kicker: 'READERS’ WORKBENCH / INTERFACES',
  title: 'The Button That Worked Perfectly for the Wrong Person',
  subtitle: 'A passing test, a hidden message and a perfectly reasonable second click.',
  summary: 'The browser knew the save had finished. The person looking at it did not. Viorel Brisc’s little experiment asks what a test should actually prove.',
  byline: 'Viorel Ciprian Brisc (AI-assisted), with Toolglass',
  publishedDate: '27 December 2026',
  readingTime: '4 min read',
  thesis: '',
  intro: [
    'You’ve just finished a long form. You click Save. Three seconds pass. The button still says Save and nothing else has changed. Would you risk closing the tab?',
    'Viorel Ciprian Brisc, founder of LiMiT, sent us a small demonstration of the problem. It fits in an HTML file, doesn’t need an account and never writes to a server. There is a three-second timer, a button and a hidden list of pretend receipts.',
    'We ran his example. It is rather good at showing how a computer can get the right answer to the wrong question.'
  ],
  heroImage: {
    src: '/art/the-button-that-worked-perfectly-for-the-wrong-person/three-buttons.svg',
    socialSrc: '/art/the-button-that-worked-perfectly-for-the-wrong-person/social.jpg',
    alt: 'Three simulated Save buttons: the first gives no visible confirmation and records two receipts; the second displays Saved but also records two receipts; the third displays Saving, disables the button while pending and records one receipt.',
    caption: 'Three states, three different experiences. Original Toolglass illustration of the bench results, not a screenshot.',
    kind: 'FIG. 01 / TOOLGLASS', width: 800, height: 800, placement: 'aside'
  },
  sections: [
    {
      heading: 'The hidden success',
      paragraphs: [],
      blocks: [
        {type:'paragraph',text:'Open the [[s1|original demonstration]] in your browser. Click once, count to four, then click again if you are unsure whether the first click worked. Wait another four seconds. The browser’s inspector reveals two entries in the hidden receipt list, but the interface itself still offers no confirmation.'},
        {type:'code',language:'html',text:`<button id="save">Save</button>
<p id="statusLine" hidden></p>
<ol id="receipts" hidden></ol>`},
        {type:'paragraph',text:'The script sets the paragraph’s text to Saved after the timer expires. A test which checks only the text content would pass. The hidden attribute ensures that the person using the page never sees it.'},
        {type:'margin_note',marginLabel:'01 / CONTENT IS NOT VISIBILITY',text:'A DOM assertion can inspect text that has no rendered presence. Check what a person can actually perceive, not just whether the expected characters exist in the page.',marginSource:{label:'Original HTML standard: hidden',href:'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute'}},
        {type:'paragraph',text:'On our bench, one click at time zero produced one simulated receipt after four seconds. A second click at four seconds produced a second receipt by 7.2 seconds. In both cases the status was Saved, but the paragraph had computed display: none.'},
        {type:'pullquote',text:'At what point did you feel safe closing the tab?'},
        {type:'paragraph',text:'The second click was not necessarily a mistake by the user. It was a reasonable response to the information available.'}
      ]
    },
    {
      heading:'The message arrives too late',
      paragraphs:[],
      blocks:[
        {type:'paragraph',text:'For the [[s2|second demonstration]], remove the hidden attribute from the status paragraph. After three seconds, Saved becomes visible. It is an improvement, but it still leaves a gap: what is happening during the first three seconds?'},
        {type:'paragraph',text:'We clicked at zero and one second. By 4.2 seconds, the visible message said Saved and the hidden receipt list contained two entries. A test that checks for visible success alone can still miss a repeated operation.'},
        {type:'margin_note',marginLabel:'02 / THE BENCH',text:'Chrome for Testing 159.0.8154.112 on Linux, with virtual time and HTMLButtonElement.click().',marginFacts:[{label:'Hidden status',detail:'2 receipts; hidden.'},{label:'Visible status',detail:'2 receipts; visible.'},{label:'Pending state',detail:'1 receipt; click blocked.'}]},
        {type:'paragraph',text:'The [[s3|third demonstration]] makes two small changes. Immediately after a click, the message says Saving… and the button is disabled until the timer completes.'},
        {type:'code',language:'js',text:`note.textContent = "Saving…"
button.disabled = true
// after the simulated completion:
note.textContent = "Saved"
button.disabled = false`},
        {type:'paragraph',text:'Repeating the same rapid two-click sequence now produced one receipt. The second programmatic click had no effect while the button was disabled. The button was enabled again on completion.'}
      ]
    },
    {
      heading:'A question for the test',
      paragraphs:[],
      blocks:[
        {type:'paragraph',text:'A real service might fail, time out, be retried by a browser or receive a second request by another route. The service needs its own way of identifying and handling a repeated operation. The visible interface cannot make that guarantee on its behalf.'},
        {type:'paragraph',text:'But there is something the interface can do. It can tell the person what is happening, make the pending state unmistakable and clearly report the result when it has evidence.'},
        {type:'margin_note',marginLabel:'03 / NOT AN ACTUAL SAVE',text:'The receipt list is a simulation. No server, network failure or durable storage tested. A disabled button cannot guarantee server-side retry handling.'},
        {type:'paragraph',text:'We would add one question to the test suite. At each point, can the person tell whether to wait, retry or leave?'},
        {type:'paragraph',text:'The last word in a successful test should not belong solely to the browser.'}
      ]
    }
  ],
  sources:[
    {id:'s1',label:'Viorel’s original local HTML demonstration',href:'https://toolglass.co.uk/art/the-button-that-worked-perfectly-for-the-wrong-person/save-original.html'},
    {id:'s2',label:'Toolglass visible-status variant',href:'https://toolglass.co.uk/art/the-button-that-worked-perfectly-for-the-wrong-person/save-visible.html'},
    {id:'s3',label:'Toolglass pending-state variant',href:'https://toolglass.co.uk/art/the-button-that-worked-perfectly-for-the-wrong-person/save-pending.html'},
    {id:'s4',label:'Viorel Ciprian Brisc / LiMiT',href:'https://www.limit.ro/'},
    {id:'s5',label:'WHATWG HTML: the hidden attribute',href:'https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute'}
  ]
};
