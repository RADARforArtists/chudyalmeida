/**
 * Artwork registry.
 *
 * Promotional photography and stage reel sourced from Chudy Almeida's supplied
 * promotional assets folder. Individual release cover plates continue to render
 * cleanly until dedicated square release sleeves are supplied.
 */

export const PLACEHOLDER_ART = '/media/placeholder-art.svg';

// Official cover artwork resolved from each release's verified Apple Music
// listing (iTunes Lookup API, artwork served from Apple's CDN). Covers are
// registered here rather than on the release records, so no release ever
// names a cover file directly and unverified entries keep the pending plate.
const CLEARED_COVERS = new Map(Object.entries({
  'vaquinha-vaquinha': 'https://i.scdn.co/image/ab67616d0000b27319fbed8a80f621c3d243fed1',
  unshakable: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/33/5a/62/335a62be-cb25-40d7-e880-932606f6e23b/0.jpg/600x600bb.jpg',
  issues: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b2/e3/62/b2e3627e-18a6-597d-9bcb-8a71751e61e5/0.jpg/600x600bb.jpg',
  'nobody-do-me-like-you': 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0c/78/16/0c781601-937f-3c1e-60c1-6e73d0b48f5e/artwork.jpg/600x600bb.jpg',
  'catch-your-vibe': 'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/f0/c7/eb/f0c7ebdd-6ff4-aa32-083a-dfeaaf6c36ee/5063112152215_cover.jpg/600x600bb.jpg',
  'self-love': 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/4d/cf/e9/4dcfe9f0-e2f9-22f0-714b-1463cb3a5d72/5059805902892_cover.jpg/600x600bb.jpg',
}));

export function coverFor(release) {
  return CLEARED_COVERS.get(release?.id) ?? null;
}

export function isCoverPending(release) {
  return coverFor(release) === null;
}

export const art = {
  stageBackdrop: {
    src: '/media/og-chudyalmeida.jpg',
    alt: 'Chudy Almeida performing live on stage.',
    width: 1200,
    height: 630,
  },
  heroWide: {
    src: '/media/promo/image-1.jpg',
    alt: 'Chudy Almeida performing live on stage with cobalt blue hair and a microphone.',
    width: 1080,
    height: 1620,
  },
  artistPortrait: {
    src: '/media/promo/image-1.jpg',
    alt: 'Chudy Almeida performing live on stage in front of a digital video backdrop.',
    width: 1080,
    height: 1620,
  },
  profilePortrait: {
    src: '/media/promo/image-5.jpg',
    alt: 'Chudy Almeida performing on stage in tailored brown blazer and silver hair.',
    width: 1080,
    height: 1620,
  },
};

export default art;
