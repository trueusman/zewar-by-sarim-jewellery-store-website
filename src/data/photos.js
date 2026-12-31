/* DUMMY PHOTOS from Unsplash and Pexels, loaded over the internet. Replace every
   dummy("...") and pexels(...) with the client's own photo before the site goes live. */
export const dummy = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
/* the client's own photos, in public/images/products: <id>-1.jpg is the main one */
export const own = id => ({ image: `/images/products/${id}-1.jpg`, views: [2, 3].map(n => `/images/products/${id}-${n}.jpg`) });
/* dummy photos cropped from Pexels, in public/images/dummy; count: how many photos there are */
export const stock = (id, count = 1) => ({ image: `/images/dummy/${id}-1.jpg`, views: Array.from({ length: count - 1 }, (_, n) => `/images/dummy/${id}-${n + 2}.jpg`) });
export const pexels = (id, w = 800) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
