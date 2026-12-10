import shoppingDemoPoster from '@/assets/images/dist/covers/huugo-shopping-demo-960.avif'
import cardBackground from '@/assets/images/dist/cards/ventura-bg-960.avif'
import { projectCover } from '../shared/coverImages'
import { huugoImage } from './images'
import type { Project } from '@/types/project'
import mobileFallback from '@/assets/images/mobile-placeholders/huugo-from-fruugo.svg'

export const huugoProject: Project = {
  slug: 'huugo-from-fruugo',
  title: 'Huugo from Fruugo',
  category: 'Fruugo · Marketplace AI shopping',
  summary:
    'Taking a standalone AI shopping proof of concept into Fruugo’s marketplace, with contextual entry points, a coherent fallback and reusable campaign workflows.',
  role: 'UX research and design, front-end implementation, identity and AI creative workflows',
  status: 'Live across 10 marketplaces worldwide · Black Friday campaign delivered',
  tags: ['AI creative workflows', 'Front-end implementation', 'UX research & design'],
  url: 'https://www.fruugo.co.uk/?language=en',
  externalLinkLabel: 'View the marketplace in English',
  seoDescription:
    'How Matthew Moran took Huugo from a standalone AI shopping proof of concept into Fruugo’s marketplace, combining UX, frontend delivery, staged rollout and reusable campaign workflows.',
  card: {
    summary:
      'Taking a standalone AI shopping concept into a live marketplace experience, with contextual discovery and a coherent fallback.',
    outcome:
      'Live across 10 marketplaces worldwide, with reusable AI campaign workflows reducing repetitive production work for Design and Marketing.',
    alt: 'November launch view of Fruugo’s Netherlands homepage with Huugo search, product scenes and contextual shopping entry points.',
  },
  overview: {
    rationaleLabel: 'Problem',
    rationale:
      'Establish whether shoppers would use conversational shopping and purchase through it before committing to integration across the marketplace.',
    evaluationLabel: 'My approach',
    evaluation:
      'Led UX and substantial frontend delivery from standalone validation to marketplace integration, including a non-AI fallback and repeatable, country-specific campaign workflows.',
    outcome:
      'Huugo is live across 10 marketplaces worldwide, alongside a refreshed non-Huugo homepage for wider international markets. I took the experience from a standalone proof of concept into marketplace integration, with reusable workflows for localised campaign pages and assets.',
    period:
      '2026 · standalone launch in October, marketplace integration in November and wider homepage rollout in December',
    launchDate: '2026-10-08',
    launchLabel:
      'Standalone: 8 October · marketplace: 17 November · Black Friday: 19 November · default homepage update: 1 December 2026',
  },
  mobile: {
    fallbackSrc: mobileFallback,
    label: 'Marketplace on mobile',
    alt: 'Mobile Netherlands homepage showing Huugo, the shopping prompt and a route to browse categories.',
    caption:
      'The November launch view introduces Huugo while keeping conventional browsing available. Current entry-point behaviour is described below.',
  },
  socialPreview: {
    path: '/images/social/huugo-from-fruugo.png',
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: 'Huugo from Fruugo, from standalone AI shopping proof of concept to marketplace integration.',
  },
  cover: {
    cardBackground,
    ...huugoImage(
      'marketplace-home',
      'Huugo in the marketplace · November launch',
      'Netherlands marketplace homepage with Huugo search, four interactive product scenes and themed character entry points.',
      'The Netherlands marketplace at the November launch, viewed in English. This shows the earlier contextual entry points; the current default homepage behaviour is described below.',
    ),
  },
  heroVideo: {
    id: 'huugo-shopping-demo',
    autoplay: true,
    title: 'From product discovery to basket',
    playLabel: 'Watch the shopping demo · 56 sec',
    src: '/videos/huugo-shopping-demo.mp4',
    poster: shoppingDemoPoster,
    caption:
      'A desktop walkthrough of Huugo’s product recommendations, basket actions and delivery guidance, helping shoppers make an informed choice.',
    width: 1280,
    height: 720,
    transcriptLabel: 'Read a description of the demo',
    transcript: [
      'The shopper opens Huugo using the persistent Ask Huugo button on Fruugo’s homepage. The shopping assistant opens in a side sheet, keeping the marketplace visible alongside the conversation, and presents a selection of products.',
      'The shopper selects a board game and uses the suggested actions to explore it further. Product information and follow-up questions remain together in the conversation. The shopper asks Huugo to add the game to their basket and provide the total including delivery.',
      'Huugo confirms the basket action, provides the price and delivery information, and highlights that the estimated arrival is after Christmas. It offers a choice to find a product that arrives before Christmas or keep this one. The shopper chooses to keep it, then ends the conversation and closes the side sheet.',
      'This is a silent screen recording. The delivery dates and product details shown relate to the recorded example, rather than a current purchasing recommendation.',
    ],
  },
  video: {
    sectionId: 'delivery',
    title: 'Introducing the standalone experience',
    playLabel: 'Watch the original launch film',
    src: '/videos/huugo-promotion.mp4',
    poster: projectCover('huugo-shopping-journey').src,
    caption:
      'The original standalone launch film, before Huugo was integrated into the marketplace.',
    width: 1280,
    height: 720,
  },
  sections: [
    {
      id: 'problem',
      title: 'The problem and a staged approach',
      paragraphs: [
        'A shopper may know the occasion, budget or problem they are buying for without knowing the right product name.',
        'A standalone experience was first developed and introduced through an email campaign. This let the business observe engagement and purchasing before committing to marketplace-wide integration, reducing the risk of substantial work that might otherwise need to be reversed.',
      ],
    },
    {
      id: 'contribution',
      title: 'My role and collaboration',
      paragraphs: [
        'I led the UI and UX design and implemented most of the standalone frontend, working with a frontend engineer on the final implementation. Engineering owned model orchestration and commerce services.',
        'For the marketplace phase, I led the homepage experience and used rapid, AI-assisted prototyping to work through implementation with Engineering. I also created Huugo’s identity creation and the agents and skills that support country-specific scenes, character variants and advertising assets.',
      ],
    },
    {
      id: 'delivery',
      title: 'Prove the shopping journey before integrating',
      paragraphs: [
        'I reviewed familiar conversational patterns and combined editable prompts with structured product cards, suggested actions, comparison and basket controls. Feedback from testing helped refine the shopping journey before marketplace integration.',
        'The standalone experience launched through an email campaign, providing a focused setting to evaluate the journey before extending it into Fruugo’s marketplace.',
      ],
      image: huugoImage(
        'chat',
        'The standalone proof of concept',
        'Original standalone Huugo conversation with structured product cards and shopping controls.',
        'The standalone experience provided a route to test engagement and purchasing before marketplace integration.',
      ),
    },
    {
      id: 'design',
      title: 'Two experiences, one coherent homepage',
      paragraphs: [
        'I designed a refreshed homepage that works both with and without Huugo. The non-AI version launched first in the Netherlands, followed by the integrated assistant on 17 November. Keeping the layout and browsing routes coherent means shoppers can continue to use the refreshed homepage when the assistant is unavailable.',
        'The November launch explored several conversational entry points, including the hero input, product hotspots, mission links and a floating Ask Huugo button. The default homepage update on 1 December retains the hero input and floating button as the routes into Huugo, while other homepage links lead to relevant category pages. Conversations open in a side sheet, keeping shoppers within the marketplace.',
        'Conventional search and category browsing remain available for shoppers who prefer them. On mobile, the interface adapts to a narrower viewport while retaining these choices.',
      ],
      blocks: [
        {
          id: 'marketplace-conversation',
          title: 'Move from discovery into a conversation',
          paragraphs: [],
          images: [
            huugoImage(
              'marketplace-chat',
              'Marketplace conversation',
              'Huugo side sheet open over the Netherlands homepage, showing product recommendations and a message input.',
              'Product discovery and the assistant share the same marketplace journey.',
            ),
            huugoImage(
              'marketplace-mobile-chat',
              'Conversation on mobile',
              'English-language Huugo conversation on mobile, showing product recommendations, prices, shopping actions and the message input.',
              'The mobile conversation keeps product information and the composer together within the marketplace.',
            ),
          ],
        },
        {
          id: 'contextual-entry',
          title: 'Make the starting point relevant',
          paragraphs: [
            'For the November launch, I used country-specific product research to connect recognisable needs with shopping scenes and contextual conversations. The current default homepage retains the product-led content while directing those links to relevant category pages; the hero input and floating button provide access to Huugo.',
          ],
          images: [
            huugoImage(
              'marketplace-scenes',
              'Contextual shopping scenes',
              'Four scenes covering personal care, wellbeing, car parts and home entertainment, each with product hotspots and related shopping links.',
              'November launch scenes show the earlier contextual conversation routes. In the current default homepage, these links lead to relevant category pages.',
            ),
          ],
        },
      ],
    },
    {
      id: 'creative-workflow',
      title: 'From character design to an agent-supported workflow',
      paragraphs: [
        'I created reusable agents and ChatGPT skills that turn country-specific product research into homepage scenes and Huugo variants. Product insights inform the brief; photorealistic scenes and character accessories are generated within minutes, then reviewed for relevance and consistency.',
        'Huugo’s recognisable blue silhouette and eyes stay consistent while removable accessories connect the character to products and occasions. Essential meaning stays in localisable interface text rather than relying on the illustration.',
        'I extended the asset-generation skill to support display advertising: 13 languages and 12 sizes produce 156 variants per campaign. In my workflow, generating a campaign set takes approximately ten minutes; this is an observed production time, with human review remaining part of release preparation.',
        'Together with reusable campaign styling, these workflows let me prepare new market and seasonal variants quickly without rebuilding the experience for each campaign.',
      ],
      blocks: [
        {
          id: 'market-variants',
          title: 'One identity, different local contexts',
          paragraphs: [
            'These eight generated examples show how the same character adapts to Finnish and UK briefs through accessories, colour accents and recognisable seasonal cues. The selection spans practical needs, cultural occasions and promotional campaigns, rather than repeating similar outfits.',
            'Each variant starts from the shared Huugo identity. Market-specific briefs guide the accessories; human review checks relevance, visual consistency and unexpected branding before an asset is used.',
          ],
          imageLayout: 'gallery',
          images: [
            huugoImage(
              'variant-fi-dark-season-safety',
              'Dark-season safety · Finland',
              'Blue Huugo wearing a high-visibility yellow vest and head torch, beside reflective accessories.',
              'Visibility accessories connect the character to darker days.',
            ),
            huugoImage(
              'variant-fi-winter-tyres',
              'Winter tyres · Finland',
              'Blue Huugo wearing a navy cap, with a winter tyre and ice scraper.',
              'A practical seasonal brief extends the identity into motoring.',
            ),
            huugoImage(
              'variant-fi-winter-swimming',
              'Winter swimming · Finland',
              'Blue Huugo in a white knitted hat and towel, with swimming goggles and a flask.',
              'A cold-water activity creates a distinct local shopping context.',
            ),
            huugoImage(
              'variant-fi-independence-day',
              'Independence Day · Finland',
              'Blue Huugo with a blue-and-white ribbon, Finnish flag and lit candle.',
              'National colours and a candle distinguish a cultural occasion.',
            ),
            huugoImage(
              'variant-uk-autumn-planting',
              'Autumn planting · UK',
              'Blue Huugo wearing a straw hat and green gardening apron, beside bulbs, a plant pot and trowel.',
              'Gardening props connect the character to an outdoor task.',
            ),
            huugoImage(
              'variant-uk-halloween',
              'Halloween · UK',
              'Blue Huugo wearing a purple witch’s hat beside a glowing carved pumpkin.',
              'A strong silhouette and colour accent make the occasion immediate.',
            ),
            huugoImage(
              'variant-uk-baking',
              'Baking · UK',
              'Blue Huugo wearing a white chef’s hat and pale blue apron, with a layered cake and whisk.',
              'Generic baking accessories convey the activity without programme branding.',
            ),
            huugoImage(
              'variant-uk-black-friday',
              'Black Friday · UK',
              'Blue Huugo wearing a black cap and gold bow, beside shopping bags and discount tags.',
              'Sale cues translate the same identity into a promotional campaign.',
            ),
          ],
        },
        {
          id: 'creative-guardrails',
          title: 'Build IP safeguards into the workflow',
          paragraphs: [
            'I built explicit third-party intellectual property guardrails into the asset-generation skill, rather than relying on the image model’s default safeguards. Briefs referencing brands, programmes or sports teams are translated into original, generic themes before generation. The instructions exclude third-party logos, slogans, recognisable characters, celebrity likenesses and distinctive costume or setting combinations, while preserving Huugo’s own identity.',
            'The workflow requires review of generated imagery and accompanying copy for unexpected branding, resemblance or implied sponsorship. Problematic versions are regenerated, simplified or withheld. Requests to use licensed third-party material require confirmation of rights-holder permission or Fruugo Legal approval for the intended use, alongside approved assets and any usage restrictions.',
            'These controls reduce risk; they do not provide legal clearance or guarantee that an output cannot infringe rights. Human review remains part of release preparation, with final commercial clearance left to Fruugo’s legal process where required.',
          ],
        },
      ],
      image: huugoImage(
        'marketplace-identity',
        'Product-led Huugo variants',
        'Huugo with personal care, wellbeing, car maintenance and headphone accessories across four shopping tiles.',
        'A shared character identity adapts to the same product themes as the surrounding scenes.',
      ),
    },
    {
      id: 'black-friday',
      title: 'Applying the workflow: Black Friday',
      paragraphs: [
        'Black Friday brought the shared experience into a live seasonal campaign across 10 markets. Applying the reusable campaign workflow to adapt the styling, product scenes and Huugo artwork while retaining the same shopping interactions and conventional browsing routes.',
        'The Black Friday homepage paired a dark campaign hero and turquoise accents with a seasonal Huugo variant, gift packaging and sale tags. The prompt invited shoppers to find Black Friday deals, while contextual scenes offered starting points for gifting, technology and home purchases. In that campaign version, hotspots opened predefined Huugo conversations about products in the scenes.',
        'This demonstrates how the workflow supports a coordinated campaign without redesigning the underlying experience for every event. The advertising workflow extends that campaign across languages and placements. The delivered campaign shows how the same design system and asset workflow can support seasonal shopping across desktop and mobile.',
      ],
      blocks: [
        {
          id: 'black-friday-desktop',
          title: 'A campaign built on the shared homepage',
          paragraphs: [],
          images: [
            huugoImage(
              'black-friday-desktop',
              'Black Friday desktop homepage',
              'Fruugo’s UK Black Friday homepage with seasonal Huugo artwork, a shopping prompt and contextual product scenes.',
              'The Black Friday campaign adapts the shared marketplace homepage while retaining familiar shopping controls.',
            ),
          ],
        },
        {
          id: 'black-friday-mobile',
          title: 'Carry the campaign into mobile shopping',
          paragraphs: [],
          images: [
            huugoImage(
              'black-friday-mobile',
              'Black Friday on mobile',
              'Mobile UK Black Friday homepage showing seasonal Huugo artwork, the shopping prompt and routes to browse categories.',
              'The November Black Friday campaign on mobile, with its original conversational entry points and conventional browsing routes.',
            ),
          ],
        },
        {
          id: 'black-friday-advertising',
          title: 'Extend the campaign across advertising placements',
          paragraphs: [],
          images: [
            huugoImage(
              'black-friday-advertising',
              'Black Friday advertising · English',
              'All 12 English Black Friday Huugo advertising formats, including portrait, square, rectangle and wide banner layouts.',
              'The English campaign set demonstrates all 12 advertising sizes. The reusable workflow also supports the wider 13-language campaign output.',
            ),
          ],
        },
      ],
    },
    {
      id: 'validation',
      title: 'Staged deployment and early findings',
      paragraphs: [
        'I introduced the refreshed homepage in stages, beginning with the Netherlands before extending the integrated assistant to 10 marketplaces worldwide. On 1 December, the default homepage was updated in those same markets, retaining Huugo through the hero input and floating button. The refreshed non-Huugo homepage was also rolled out to wider international markets.',
        'The delivered result is a live AI shopping experience across multiple markets, supported by reusable campaign styling and asset workflows. The rollout demonstrates delivery at an international scale; it does not, by itself, establish an improvement in conversion or sales.',
      ],
      evidence: [
        {
          value: '10',
          label: 'Live marketplaces worldwide',
          detail:
            'Huugo is integrated across Australia, Switzerland, Germany, Denmark, Finland, the United Kingdom, Norway, New Zealand, Sweden and the Netherlands.',
        },
        {
          value: 'Desktop + mobile',
          label: 'Shared shopping experience',
          detail:
            'Conversational product discovery sits alongside conventional search and category browsing, with campaign styling adapted across screen sizes.',
        },
      ],
      blocks: [
        {
          id: 'entry-point-analysis',
          title: 'Evaluate the complete shopping journey',
          paragraphs: [
            'Evaluation needs to consider how shoppers start a conversation, understand recommendations and continue towards a product or purchase. Entry-point engagement alone cannot establish whether the wider experience meets their needs.',
            'The next step is to combine behavioural evaluation with direct feedback, checking recommendation usefulness, clarity and recovery across conversational and conventional browsing routes.',
          ],
        },
      ],
      sourceIds: ['nl-integration'],
    },
    {
      id: 'learning',
      title: 'Learning and next steps',
      paragraphs: [
        'The standalone phase provided a focused starting point for developing and reviewing the shopping journey. Marketplace integration then brought the assistant into an existing shopping journey, with a fallback that keeps the refreshed homepage useful when AI is unavailable.',
        'Following the initial Netherlands launch, the Black Friday variant reached 10 marketplaces in November. The December default homepage update retained Huugo in those markets and extended the refreshed non-Huugo experience more widely. This separates the reach of the shared homepage design from the availability of the assistant itself.',
        'My next focus is understanding whether shoppers can find useful recommendations, compare options and move confidently between the assistant and conventional browsing.',
      ],
    },
  ],
  sourcesIntro:
    'The live marketplace provides a public example of the delivered shopping experience. The delivery narrative describes my contribution, from the standalone proof of concept to the international rollout.',
  sources: [
    {
      id: 'nl-integration',
      publisher: 'Fruugo',
      title: 'Explore the live Huugo marketplace experience',
      url: 'https://www.fruugo.co.uk/?language=en',
      date: 'Live marketplace',
      note: 'Public UK marketplace showing the integrated assistant alongside conventional shopping routes. Campaign styling may change over time.',
    },
  ],
}
