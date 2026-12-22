const domain = process.env.SHOPIFY_STORE_DOMAIN;
const accessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

export const PRINT_CLUB_HANDLE = "print-club";
export const PRINT_CLUB_GIFT_HANDLE = "print-club-gift";
// Club products live on /print-club, not in the shop grid.
const CLUB_HANDLES = [PRINT_CLUB_HANDLE, PRINT_CLUB_GIFT_HANDLE];

async function shopifyFetch(query, variables = {}) {
  const res = await fetch(`https://${domain}/api/2026-01/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Shopify-Storefront-Private-Token": accessToken,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Shopify fetch failed: ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

// Reusable cart fields
const CART_FIELDS = `
  id
  checkoutUrl
  lines(first: 100) {
    edges {
      node {
        id
        quantity
        attributes { key value }
        sellingPlanAllocation {
          sellingPlan { id name }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            price { amount currencyCode }
            product {
              title
              handle
              images(first: 1) {
                edges { node { url altText width height } }
              }
            }
          }
        }
      }
    }
  }
  cost {
    totalAmount { amount currencyCode }
    subtotalAmount { amount currencyCode }
  }
`;

export async function getAllProducts() {
  const data = await shopifyFetch(`
    query {
      products(first: 30, sortKey: CREATED_AT, reverse: true) {
        edges {
          node {
            id
            title
            handle
            description
            descriptionHtml
            tags
            createdAt
            images(first: 5) {
              edges { node { url altText width height } }
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  price { amount currencyCode }
                  availableForSale
                }
              }
            }
          }
        }
      }
    }
  `);
  return data.products.edges
    .map((e) => e.node)
    .filter((p) => !CLUB_HANDLES.includes(p.handle));
}

export async function getProduct(handle) {
  const data = await shopifyFetch(
    `query getProduct($handle: String!) {
      product(handle: $handle) {
        id title handle description descriptionHtml tags
        images(first: 5) {
          edges { node { url altText width height } }
        }
        variants(first: 10) {
          edges {
            node {
              id title
              price { amount currencyCode }
              availableForSale
            }
          }
        }
      }
    }`,
    { handle },
  );
  return data.product;
}

export async function getCart(cartId) {
  const res = await fetch(`https://${domain}/api/2026-01/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Shopify-Storefront-Private-Token": accessToken,
    },
    body: JSON.stringify({
      query: `query getCart($cartId: ID!) {
        cart(id: $cartId) { ${CART_FIELDS} }
      }`,
      variables: { cartId },
    }),
    cache: "no-store",
  });
  const json = await res.json();
  return json.data.cart;
}

export async function createCart() {
  const data = await shopifyFetch(`
    mutation {
      cartCreate {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }
  `);
  return data.cartCreate.cart;
}

export async function addToCart(
  cartId,
  merchandiseId,
  quantity = 1,
  { sellingPlanId, attributes } = {},
) {
  const line = { merchandiseId, quantity };
  if (sellingPlanId) line.sellingPlanId = sellingPlanId;
  if (attributes?.length) line.attributes = attributes;

  const data = await shopifyFetch(
    `mutation addToCart($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }`,
    { cartId, lines: [line] },
  );
  const errors = data.cartLinesAdd.userErrors;
  if (errors?.length) throw new Error(errors[0].message);
  return data.cartLinesAdd.cart;
}

export async function removeFromCart(cartId, lineIds) {
  const data = await shopifyFetch(
    `mutation removeFromCart($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }`,
    { cartId, lineIds },
  );
  return data.cartLinesRemove.cart;
}

export async function updateCartLine(cartId, lineId, quantity) {
  const data = await shopifyFetch(
    `mutation updateCartLine($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }`,
    { cartId, lines: [{ id: lineId, quantity }] },
  );
  return data.cartLinesUpdate.cart;
}

// ---------------------------------------------------------------------------
// Print club (subscription products)
//
// The club is sold as normal Shopify products with selling plans attached by
// a subscriptions app. Nothing here is tied to a specific app: any app that
// creates selling plans (Shopify Subscriptions, Appstle, Loop, etc.) works.
// ---------------------------------------------------------------------------

const MONEY = "amount currencyCode";

export async function getSubscriptionProduct(handle) {
  const data = await shopifyFetch(
    `query getSubscriptionProduct($handle: String!) {
      product(handle: $handle) {
        id title handle description descriptionHtml
        requiresSellingPlan
        images(first: 6) {
          edges { node { url altText width height } }
        }
        sellingPlanGroups(first: 5) {
          edges {
            node {
              name
              sellingPlans(first: 10) {
                edges {
                  node {
                    id
                    name
                    description
                    recurringDeliveries
                  }
                }
              }
            }
          }
        }
        variants(first: 10) {
          edges {
            node {
              id title availableForSale
              price { ${MONEY} }
              sellingPlanAllocations(first: 20) {
                edges {
                  node {
                    sellingPlan { id }
                    checkoutChargeAmount { ${MONEY} }
                    priceAdjustments {
                      price { ${MONEY} }
                      perDeliveryPrice { ${MONEY} }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }`,
    { handle },
  );
  return data.product;
}

// Flattens a subscription product into the options shown on the club page.
// Each option is either a selling plan on a variant, or (for products with no
// selling plans, e.g. a one-time gift) the variant itself.
export function getMembershipOptions(product) {
  if (!product) return [];
  const variants = product.variants?.edges?.map((e) => e.node) || [];

  const plans = new Map();
  for (const group of product.sellingPlanGroups?.edges || []) {
    for (const { node } of group.node.sellingPlans.edges) {
      plans.set(node.id, node);
    }
  }

  const options = [];
  for (const variant of variants) {
    const allocations =
      variant.sellingPlanAllocations?.edges?.map((e) => e.node) || [];

    for (const allocation of allocations) {
      const plan = plans.get(allocation.sellingPlan.id);
      if (!plan) continue;
      const adjustment = allocation.priceAdjustments?.[0];
      const charge = allocation.checkoutChargeAmount;
      const perDelivery = adjustment?.perDeliveryPrice || charge;
      const deliveries = Math.max(
        1,
        Math.round(parseFloat(charge.amount) / parseFloat(perDelivery.amount)),
      );
      options.push({
        key: `${variant.id}::${plan.id}`,
        variantId: variant.id,
        sellingPlanId: plan.id,
        name: plan.name,
        description: plan.description,
        recurring: plan.recurringDeliveries,
        charge,
        perDelivery,
        deliveries,
        availableForSale: variant.availableForSale,
      });
    }

    if (!product.requiresSellingPlan && allocations.length === 0) {
      // One-time variants named like "6 months" cover that many prints.
      const months = parseInt(variant.title.match(/(\d+)\s*month/i)?.[1], 10);
      const deliveries = months > 0 ? months : null;
      options.push({
        key: variant.id,
        variantId: variant.id,
        sellingPlanId: null,
        name: variant.title === "Default Title" ? product.title : variant.title,
        description: null,
        recurring: false,
        charge: variant.price,
        perDelivery: deliveries
          ? {
              amount: (parseFloat(variant.price.amount) / deliveries).toFixed(
                2,
              ),
              currencyCode: variant.price.currencyCode,
            }
          : null,
        deliveries,
        availableForSale: variant.availableForSale,
      });
    }
  }

  // Shortest commitment first (monthly before 3, 6, 12 months prepaid).
  return options.sort(
    (a, b) =>
      (a.deliveries || 0) - (b.deliveries || 0) ||
      parseFloat(a.charge.amount) - parseFloat(b.charge.amount),
  );
}

export function getStoreAccountUrl() {
  return domain ? `https://${domain}/account` : null;
}

// A product counts as new for 30 days after it's added in Shopify.
export function isNewProduct(product, days = 30) {
  if (!product?.createdAt) return false;
  return Date.now() - new Date(product.createdAt).getTime() < days * 864e5;
}

export function formatPrice(amount, currencyCode = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(parseFloat(amount));
}
