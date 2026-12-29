import React from 'react';
import {
  CheckCircle,
  ExternalLink,
  Instagram,
  Quote,
  Sparkles,
  Star
} from 'lucide-react';
import { REVIEWS } from '../data/initialProducts';
import { useStore } from '../context/StoreContext';

export const CustomerReviewsSection: React.FC = () => {
  const { setSelectedProduct, products } = useStore();

  const instagramPosts = [
    {
      id: 'ig-1',
      image: '/src/assets/images/velora_varsity_jacket_1798540105202.jpg',
      handle: '@velorajackets',
      caption: 'The Heritage Crest Varsity in deep teal and cream leather. Styled by @daniyal in Islamabad.',
      likes: '2.4K',
      productId: 'velora-varsity-heritage',
    },
    {
      id: 'ig-2',
      image: '/src/assets/images/velora_leather_jacket_1798540104151.jpg',
      handle: '@velorajackets',
      caption: 'Italian full-grain calfskin biker jacket with hand-burnished copper hardware.',
      likes: '3.8K',
      productId: 'velora-calfskin-biker',
    },
    {
      id: 'ig-3',
      image: '/src/assets/images/velora_puffer_jacket_1798540104056.jpg',
      handle: '@velorajackets',
      caption: 'Sub-zero warmth in Hunza Valley. The Alpine Diamond Quilt in warm ivory.',
      likes: '4.1K',
      productId: 'velora-alpine-puffer',
    },
    {
      id: 'ig-4',
      image: '/src/assets/images/velora_winter_coat_1798540105930.jpg',
      handle: '@velorajackets',
      caption: 'Pure Italian cashmere double-breasted overcoat. Editorial evening styling.',
      likes: '1.9K',
      productId: 'velora-cashmere-overcoat',
    },
  ];

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#061C20] border-t border-[#B96F48]/20">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#082C2E] border border-[#B96F48]/40 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#D69A72]" />
            <span className="text-[11px] font-semibold tracking-widest text-[#D69A72] uppercase">
              100K+ Patrons Worldwide
            </span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#F4EBDD] font-medium tracking-tight">
            Loved By Style Connoisseurs
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-[#D69A72]">
            Authentic experiences from verified Velora owners across Pakistan.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-[#082C2E]/70 border border-[#B96F48]/25 hover:border-[#B96F48]/70 shadow-lg flex flex-col justify-between space-y-4 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="space-y-3">
                {/* Rating and Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-300">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-300" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#B96F48]/40" />
                </div>

                {/* Jacket Tag */}
                <span className="block text-[11px] font-medium text-[#D69A72] tracking-wide line-clamp-1">
                  Ordered: {rev.jacketPurchased}
                </span>

                {/* Review Text */}
                <p className="text-xs text-[#D9B99A]/90 leading-relaxed font-light italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author and Verification */}
              <div className="pt-3 border-t border-[#B96F48]/15 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-editorial font-medium text-[#F4EBDD]">{rev.author}</h4>
                  <span className="text-[10px] text-[#D9B99A]/60">{rev.location}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified Buyer</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Lookbook Gallery */}
        <div className="space-y-6 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B96F48]/20 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D69A72] uppercase tracking-wider mb-1">
                <Instagram className="w-4 h-4" />
                <span>Velora On The Street</span>
              </div>
              <h3 className="font-editorial text-2xl text-[#F4EBDD]">
                Follow @velorajackets on Instagram
              </h3>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-[#D69A72] hover:text-[#F4EBDD] flex items-center gap-1.5 transition-colors"
            >
              <span>View Full Lookbook</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramPosts.map((post) => {
              const matchedProduct = products.find((p) => p.id === post.productId);

              return (
                <div
                  key={post.id}
                  onClick={() => {
                    if (matchedProduct) setSelectedProduct(matchedProduct);
                  }}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-[#082C2E] border border-[#B96F48]/30 cursor-pointer shadow-md"
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-[#061C20]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
                    <span className="text-[11px] font-mono text-[#D69A72]">{post.likes} likes</span>
                    <div>
                      <p className="text-[11px] text-[#F4EBDD] line-clamp-2">{post.caption}</p>
                      <span className="mt-2 inline-block text-[10px] font-semibold text-[#B96F48] underline">
                        Shop this style →
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
