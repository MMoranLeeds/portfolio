import type { Project, ProjectContentBlock } from "@/types/project";
import cardBackground from "@/assets/images/dist/cards/big-sur-bg-960.webp";
import mobileFallback from "@/assets/images/mobile-placeholders/fruugo-cookie-consent.svg";
import { consentImage, type ConsentImageName } from "./images";

function evidenceImages(
  names: ConsentImageName[],
  title: string,
  description: string,
): Pick<ProjectContentBlock, "images" | "placeholder"> {
  const descriptions: Record<string, [string, string, string]> = {
    "desktop-before": [
      "Before · Desktop consent",
      "Legacy Fruugo desktop cookie consent modal with competing action styles.",
      "The original desktop consent modal, with three filled action buttons and the earlier privacy wording.",
    ],
    "desktop-after": [
      "After · Desktop production",
      "Updated Fruugo desktop cookie consent modal with one filled primary action and visible outlined optional-cookie rejection.",
      "The redesigned desktop consent panel, with clearer wording, outlined alternatives and a blue Accept all cookies action.",
    ],
    "mobile-before": [
      "Before · Mobile consent",
      "Legacy Fruugo mobile consent modal with Accept all, Manage and Decline all buttons.",
      "The original mobile consent modal, with stacked Accept all, Manage and Decline all actions.",
    ],
    "mobile-after": [
      "After · Mobile production",
      "Updated Fruugo mobile consent modal explaining necessary and optional cookies, with visible accept, customise and reject actions.",
      "The current production mobile panel keeps all consent actions visible, including one-click rejection of optional cookies.",
    ],
  };
  const images = names.flatMap((name) => {
    const details = descriptions[name]!;
    const image = consentImage(name, ...details);
    return image ? [image] : [];
  });
  return {
    images: images.length ? images : undefined,
    placeholder:
      images.length < names.length ? { title, description } : undefined,
  };
}

export const cookieConsentProject: Project = {
  slug: "fruugo-cookie-consent",
  title: "Cookie consent at Fruugo",
  category: "Fruugo · Optimising cookie consent",
  summary:
    "Redesigning a high-traffic consent touchpoint through clearer wording, visible choices and staged production evaluation before worldwide rollout.",
  role: "UX discovery, interaction design, UI copy, design rationale and Legal liaison",
  status: "Live worldwide",
  tags: ["A/B testing", "Behavioural analysis", "Cross-team influence"],
  seoDescription:
    "How Matthew Moran led Fruugo’s cookie consent redesign, combining clearer choices, cross-functional review and staged production evaluation before worldwide rollout.",
  card: {
    summary:
      "Making cookie choices clearer through revised wording and visual hierarchy.",
    outcome:
      "Delivered clearer consent choices across the marketplace through revised wording, visible alternatives and staged evaluation.",
  },
  overview: {
    rationale:
      "Improve optional-cookie opt-in on a high-traffic consent touchpoint, while keeping rejection visible and straightforward.",
    evaluation:
      "Compared the existing and redesigned experiences across separate production environments, alongside broader evaluation with Product and Data Science. The comparison was not randomised at individual-user level.",
    outcome:
      "Delivered a redesigned consent experience across Fruugo’s global marketplace, with clearer wording, a stronger visual hierarchy and visible access to acceptance, rejection and detailed preferences. The release combined cross-functional review with staged production evaluation.",
    period: "Completed project · Live worldwide",
  },
  cover: {
    cardBackground,
    ...consentImage(
      "overview",
      "",
      "Current Fruugo desktop cookie consent panel with Reject optional cookies, Customise preferences and Accept all cookies visible.",
      "The redesigned desktop consent panel, with accept, customise and reject actions.",
    )!,
    previewAspectRatio: "12 / 5",
  },
  mobile: {
    fallbackSrc: mobileFallback,
    label: "Mobile consent modal",
    alt: "Updated Fruugo cookie consent modal on mobile.",
    caption:
      "The mobile consent experience, with visible accept, customise and reject actions.",
  },
  socialPreview: {
    path: "/images/social/fruugo-cookie-consent.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "Cookie consent at Fruugo, a case study by Matthew Moran. Clearer choices, staged evaluation and worldwide delivery.",
  },
  sections: [
    {
      id: "problem",
      title: "The problem and goal",
      paragraphs: [
        "Fruugo's consent modal was a frequent first interaction with the marketplace, but its presentation felt disconnected from the shopping experience. Dense, company-first copy sat above three equally prominent filled buttons. The orange Decline all action competed with Accept all, while its wording implied that even necessary cookies could be disabled.",
        "The business wanted more shoppers to opt into optional cookies, supporting measurement, advertising and experimentation. I approached this as a design problem with a clear constraint: improve the explanation and hierarchy while keeping rejection visible and straightforward. Acceptance alone would not establish the commercial outcome, so downstream effects also needed Data Science review.",
      ],
    },
    {
      id: "contribution",
      title: "My role and collaboration",
      paragraphs: [
        "I led the UX work, owning discovery, the desktop and mobile designs, UI copy and the rationale behind the changes. I collaborated with Legal to review the wording and presentation of consent choices, keeping optional-cookie rejection visible and straightforward.",
        "Frontend engineers built the modal and QA tested it. Product coordinated delivery and evaluation with Data Science. My responsibility was to connect the shopper experience with business and delivery requirements.",
      ],
    },
    {
      id: "research",
      title: "What the behavioural evidence showed",
      paragraphs: [
        "I reviewed how shoppers used the existing consent controls to inform the hierarchy of the initial choice and the route into detailed preferences.",
        "I considered policy access, terminology and keyboard interaction alongside the visual redesign, so the review covered how people understood and operated the controls.",
      ],
    },
    {
      id: "decisions",
      title: "Design decisions and trade-offs",
      paragraphs: [
        "The redesign needed to be easier to understand, recognisably part of Fruugo and commercially purposeful. I treated the prominence of the accept action as an explicit design choice to review and test, rather than assuming a cleaner interface would automatically improve outcomes.",
      ],
      blocks: [
        {
          id: "hierarchy",
          title: "Give the main decision a clearer hierarchy",
          paragraphs: [
            "I replaced the three competing filled buttons with one filled Fruugo-blue Accept all cookies action and outlined alternatives. On desktop, the primary action aligned with the controls on the right. Reject optional cookies remained visible alongside the other actions, with the same button height and a one-click choice, rather than being hidden behind a preferences screen.",
            "This gave acceptance more visual emphasis while keeping the alternative actions visible. I considered that hierarchy alongside clear wording and straightforward access to each choice.",
          ],
          ...evidenceImages(
            ["desktop-before", "desktop-after"],
            "Desktop comparison · Images to add",
            "The original and redesigned desktop consent modals, showing the wording and available actions.",
          ),
        },
        {
          id: "wording",
          title: "Explain the choice accurately",
          paragraphs: [
            "I changed Decline all to Reject optional cookies and separated necessary cookies from optional uses in the copy. The revised content introduced the shopping context, explained how long the preference would be saved and retained access to the Cookie Policy. Customise preferences remained available for people wanting more control.",
            "I collaborated with Legal on the wording and presentation of consent choices, and retained access to detailed preferences and the Cookie Policy.",
          ],
          ...evidenceImages(
            ["mobile-before", "mobile-after"],
            "Mobile comparison · Images to add",
            "The original and redesigned mobile consent modals, showing the wording and available actions.",
          ),
        },
        {
          id: "localisation",
          title: "Account for language before and after build",
          paragraphs: [
            "I explored translated content in Figma to check text expansion. The evaluation reinforced the importance of verifying translated content in the implemented experience alongside reviewing the design.",
          ],
        },
      ],
    },
    {
      id: "validation",
      title: "Testing in production",
      paragraphs: [
        "The existing and redesigned experiences ran across separate production environments before a staged rollout. I worked with Product and Data Science to consider consent behaviour alongside wider commercial measures, rather than treating acceptance alone as the definition of success.",
        "The comparison was not randomised at individual-user level, which limited causal interpretation. Measurement consistency and implementation checks remained important when evaluating the experience.",
      ],
      steps: [
        {
          title: "Initial comparison",
          description:
            "Compare the existing and redesigned consent experiences across separate production environments.",
        },
        {
          title: "Staged expansion",
          description:
            "Expand the release in stages, with implementation and measurement checks alongside evaluation.",
        },
        {
          title: "Worldwide rollout",
          description:
            "Release the redesigned consent experience across the marketplace following the staged evaluation.",
        },
      ],
    },
    {
      id: "delivery",
      title: "Delivery and outcomes",
      paragraphs: [
        "Delivered a redesigned consent experience across Fruugo’s global marketplace, with clearer wording, a stronger visual hierarchy and visible access to acceptance, rejection and detailed preferences.",
        "The release combined cross-functional review with staged production evaluation. I worked with Product and Data Science to consider consent behaviour alongside wider commercial measures.",
      ],
      evidence: [
        {
          value: "Clearer choices",
          label: "Consent wording",
          detail: "Distinguished necessary cookies from optional uses.",
        },
        {
          value: "Staged evaluation",
          label: "Production comparison",
          detail: "Compared experiences before expanding the release.",
        },
        {
          value: "Worldwide delivery",
          label: "Marketplace rollout",
          detail:
            "Implemented the redesigned consent experience across the marketplace.",
        },
      ],
    },
    {
      id: "learning",
      title: "What I took forward",
      paragraphs: [
        "This work showed how a small, repeated interaction can connect UX quality with a wider business objective. Reviewing behaviour, collaborating across disciplines and evaluating the implemented experience provided a practical basis for delivery.",
        "I would evaluate wording and hierarchy separately in future work, alongside research into whether shoppers understand each choice. Consent behaviour alone does not demonstrate understanding.",
      ],
    },
  ],
};
