import type { Project, ProjectImage } from "./projects";

const source = "https://spice-book-586.notion.site/Stage-9d643d52770342f19b7d032a35b251d1";

function board(file: string, width: number, height: number, block: string, alt: string, caption: string): ProjectImage {
  return { file: `stage-${file}`, width, height, alt, caption, source: `${source}#${block}` };
}

const mobileDesign: ProjectImage = {
  file: "stage",
  width: 1216,
  height: 912,
  alt: "Stage’s video feed beside the product detail page for the same sportswear item.",
  caption: "The video shows the item in use; the detail page keeps the same name and price and adds product photos, creator information and brand details.",
  source: "https://dribbble.com/shots/16451456-Home-and-product-details-of-Stage-Social-Commerce",
  sourceLabel: "View on Dribbble",
};

export const stage = {
  slug: "stage",
  name: "Stage",
  area: "Social commerce",
  title: "Stage: From watching to shopping",
  description: "I led design for a video-first marketplace where shoppers could see products in use, then save or explore them without starting a separate search.",
  role: "Product design lead, working with a design team",
  scope: "Android shopping flows, marketplace website, Shopify plugin, admin dashboard and shared design system.",
  collaboration: "We split early wireframing across the design team and reviewed visual directions with the product team and product owner.",
  tags: ["Web & Mobile", "discovery"],
  cover: mobileDesign,
  introImage: mobileDesign,
  format: "Case study",
  finding: { text: "We chose Add to List over Buy in the featured feed design. Shoppers could keep the exact item for later, and merchants kept a route from a product demonstration to its listing.", label: "Compare the shopping actions", href: "#video-first" },
  draft: true,
  sections: [
    {
      id: "the-brief",
      label: "The brief",
      heading: "Show what a product is like before asking people to buy it",
      paragraphs: [
        "A listing could tell shoppers what an item cost and what it looked like in a photo, but not always how it looked or worked in use. Stage’s premise was that videos made by real people could give shoppers that missing context and give merchants another way to show their products.",
        "We reviewed TikTok, Likee and Etsy as references. Short-video feeds offered an easy way to discover something unexpected; marketplaces made it easier to search, compare and buy. Our design question was how to connect those behaviors without making shoppers start over when a video caught their interest.",
      ],
    },
    {
      id: "video-first",
      label: "01 · Discovery",
      heading: "Lead with video, but keep search and browsing available",
      paragraphs: [
        "We chose a full-screen video feed as the starting point rather than a product grid. That gave the item room to be seen in use, but it made scanning several products slower. We explored grids, categories and search as alternatives for shoppers who already knew what they wanted.",
        "In wireframes, we tried a direct Buy action on the video. Later visual concepts compared a mostly social feed with Add to cart and Add To List treatments. The featured design pairs the item name and price with Add To List, so someone can save an item before deciding whether to buy it.",
      ],
      images: [
        board("wireframes", 2048, 1376, "8a828831606d4ce2b0c83062c789b845",
          "Three low-fidelity mobile screens for a video with a Buy button, a browse grid and checkout.",
          "Early wireframes put a direct Buy action on the video and explored a separate grid for browsing."),
        board("feed-iterations", 2048, 1376, "59c72dc3f3f440ff8a6c0d76e72bedcd",
          "Three versions of the video feed comparing social controls, Add to cart and Add To List.",
          "Feed explorations compared how prominently to show the product, price and shopping action."),
        board("browse-iterations", 2048, 1376, "94a4e8d14479471298b685ff894cb8a1",
          "Mobile browse explorations showing a two-column grid, category tiles and curated products and shops.",
          "Search and browsing explorations offered ways to scan products and shops without watching the feed one video at a time."),
      ],
    },
    {
      id: "product-to-checkout",
      label: "02 · Shopping",
      heading: "Keep the product recognizable from video to checkout",
      paragraphs: [
        "The feed gives shoppers enough information to recognize and save an item without leaving the video. The detail page repeats its name and price, then adds a photo gallery and more information about the creator and brand. That lets the feed stay focused on the video while giving the shopper more to work with when it’s time to decide.",
        "We also designed the steps after discovery: reviewing items, providing payment and shipping details, and getting confirmation. The aim was to give shoppers a direct path from the video to the item, rather than asking them to find it again in a separate catalog.",
      ],
      images: [
        board("checkout", 2400, 951, "c572a7a6c6694e2d925f736e62dfd8a8",
          "A row of Stage mobile designs showing order history, an order list, payment information, order confirmation and checkout.",
          "Selected screens from the mobile design board show what happens beyond the feed: order review, payment, checkout and confirmation."),
      ],
      links: [{ label: "See the feed and product detail side by side", href: "#design-preview" }],
    },
    {
      id: "rewards",
      label: "03 · Rewards",
      heading: "Use cashback to encourage participation, not just more posts",
      paragraphs: [
        "Cashback was meant to give people a reason to participate in Stage as well as shop. The design goal was to make rewards easy to find and understand. The mobile web design shows a visible Wallet entry point; it doesn’t show the complete cashback flow.",
        "The trade-off was that rewards could encourage low-quality or spam content, undermining the trust the videos were meant to build. Moderation, ranking and sustainable reward amounts mattered as much as making rewards visible.",
      ],
      images: [
        board("mobile-web", 492, 599, "c5ec99ad66b045428b4fedae0b532811",
          "Two mobile web homepage designs with category shortcuts, a Wallet link and marketplace content.",
          "Stage Shop’s mobile homepage designs place Wallet beside customer support, above the marketplace content."),
      ],
    },
    {
      id: "merchant-platform",
      label: "04 · Merchants",
      heading: "Give merchants a way in through Shopify",
      paragraphs: [
        "We chose a Shopify plugin so merchants could join through a platform they already used. That gave them a way to use shopper-made videos to present products, but it also meant designing around Shopify’s constraints and coordinating the merchant experience with the app, web marketplace and admin dashboard.",
        "I worked on shared design patterns across those surfaces. The desktop landing page brings the app and Shopify entry points together. The style guide documents the visual foundations, from color and type to spacing and button styles.",
      ],
      images: [
        board("desktop", 1500, 1038, "4d94104591244c674c679d32d9904e6d020c1",
          "Stage’s desktop landing page with a photo collage and links to the Shopify App Store, Apple App Store and Google Play.",
          "The desktop landing page gives shoppers and Shopify merchants distinct routes into Stage."),
        board("style-guide", 1440, 2600, "b29450f85b6942baaec511885c00806",
          "An excerpt from the Stage style guide showing the violet and neutral palette, Inter typography, spacing, avatars and buttons.",
          "Style guide excerpt: shared visual rules gave the team a common starting point for new screens."),
      ],
      links: [{ label: "View the marketplace homepage on Dribbble", href: "https://dribbble.com/shots/16451496-Stage-website-design-Social-Commerce" }],
    },
    {
      id: "outcomes",
      label: "Outcomes",
      heading: "What the work showed—and what I’d test next",
      paragraphs: [
        "Stage drew early investor interest and was later discontinued after a change in business direction. The design work shows how video discovery, product evaluation and checkout could fit together. I don’t have verified figures to say whether the design improved engagement, conversion or returns.",
        "I’d test whether shoppers can find the exact item from a video and understand their reward status after acting. I’d also prioritize moderation and test whether ranking for useful product demonstrations serves shoppers better than ranking for views alone.",
      ],
      links: [{ label: "Read the original Stage project notes", href: source }],
    },
  ],
} satisfies Project;
