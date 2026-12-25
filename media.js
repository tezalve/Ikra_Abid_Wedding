/* The album's contents. big: shown at double size. pos: which part of the photo stays in view when cropped.
   Photo: { src, thumb, caption, by, big, pos }
   Film:  { src, poster, caption, wide }, always a file on this site.
   While a list is empty, the page shows drawings in its place. */
{
const f = (n, caption, wide) => ({ src: `films/${n}.mp4`, poster: `films/${n}.webp`, caption, wide });
const p = (n, caption, more) => ({ src: `photos/${n}.webp`, thumb: `photos/${n}-s.webp`, caption, ...more });
window.album = {
  holud: [
    p('h-06', 'ফুলের গয়নায় ইকরা', { big: true, pos: '50% 34%' }),
    p('h-stage', 'গাঁদা ফুলে সাজানো মঞ্চ', { pos: '50% 60%' }),
    p('h-01', 'ওড়নার ছায়ায় কনের আগমন', { pos: '50% 62%' }),
    p('h-02', 'সবাই মিলে কনেকে নিয়ে আসা', { pos: '45% 50%' }),
    p('h-03', 'গাঁদা ফুলের নিচে'),
    p('h-04', 'মালায় মালায় ঘেরা উঠান'),
    p('h-05', 'কেকে লেখা, আজ ইকরার গায়ে হলুদ', { pos: '50% 85%' }),
    p('h-07', 'মঞ্চের পথে', { pos: '50% 35%' }),
    p('h-11', 'হাসির মুহূর্ত', { big: true, pos: '48% 50%' }),
    p('h-08', 'আলো আর গাঁদার সামনে', { pos: '42% 50%' }),
    p('h-09', 'মঞ্চে তিনজন', { pos: '50% 62%' }),
    p('h-10', 'হাসিমুখে', { pos: '50% 50%' }),
    p('h-12', 'কেক, ফুল আর মোমবাতি', { pos: '45% 50%' }),
    p('h-13', 'হলুদের আয়োজন', { pos: '45% 50%' })
  ],
  akd: [],
  dinner: [
    p('d-04', 'একসঙ্গে রাতের খাবার', { pos: '50% 60%' }),
    p('d-01', 'টেবিল জুড়ে গল্প', { pos: '50% 60%' }),
    p('d-02', 'মুরগির রান কার ভাগে?', { pos: '50% 70%' }),
    p('d-03', 'হাসতে হাসতে খাওয়া', { pos: '50% 60%' })
  ],
  films: [
    f('holud-1', 'কনে এলেন মঞ্চে'),
    f('holud-3', 'মঞ্চে তিনজন'),
    f('holud-2', 'পাশে এসে বসা', 1),
    f('holud-4', 'হাতে হলুদ ছোঁয়ানো', 1),
    f('holud-5', 'কাছ থেকে হলুদ ছোঁয়ানো', 1),
    f('day-1', 'ছোটদের খেলার বিকেল'),
    f('dinner-1', 'খাইয়ে দেওয়ার মুহূর্ত')
  ]
};
}
