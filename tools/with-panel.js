/* Puts the pieces from the panel in the place of the first ones (src/data/first-pieces.js).
   own: PRODUCTS and arrivals from there      before, now: the panel's list as it started and as it is.
   What did not change in the panel keeps the finer settings of first-pieces.js (photo angles, sizes to weight). */
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export function withPanel(own, arrivals, before, now) {
  const products = now.filter(piece => piece.shown).map(piece => {
    const old = own.find(p => p.id === piece.id), was = before.find(p => p.id === piece.id);
    const { id, name, collection, type, description, wear, tags, sale, colour, from, to } = piece;
    const next = { ...old, id, name, collection, type, description, wear, tags, sale, colour };
    if (collection === "men") next.isNew = old ? old.isNew : true;
    if (!old || from !== was.from || to !== was.to || piece.weightChecked !== was.weightChecked) next.weight = from === to ? `${from} g` : `${from} to ${to} g`;
    if (!old || !same(piece.photos, was.photos)) {
      const photos = [old?.image, ...(old?.views ?? [])];
      const [image, ...views] = piece.photos.map(photo => { const i = was?.photos.indexOf(photo) ?? -1; return i < 0 ? photo : photos[i]; });
      Object.assign(next, { image, views });
      delete next.detail;
      delete next.focus;
      delete next.mono;
    }
    return next;
  });
  const isNew = id => now.some(p => p.id === id && p.arrival && p.shown);
  return { products, arrivals: [...now.filter(p => isNew(p.id) && p.collection !== "men" && !arrivals.includes(p.id)).map(p => p.id), ...arrivals.filter(isNew)] };
}
