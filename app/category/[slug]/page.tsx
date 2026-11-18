import React from 'react';

// Özel tasarıma sahip tüm sayfalarımız
import BiographiesPage from '@/app/biographies/page';
import EconomyPage from '@/app/economy/page';
import ImdbPage from '@/app/imdb/page';
import PoemsPage from '@/app/poems/page';
import PoetryPage from '@/app/poetry/page';
import PoetsPage from '@/app/poets/page';
import VideoPage from '@/app/video/page';

// Standart ortak kategoriler için geçici olarak doğrudan ortak sayfayı gösteriyoruz
import StandardCategoryPage from '@/app/standardcategoryview/page';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  // Gelen kategori adına göre özel sayfaları yönlendiriyoruz
  switch (slug.toLowerCase()) {
    case 'biographies':
      return <BiographiesPage />;
      
    case 'economy':
      return <EconomyPage />;
      
    case 'imdb':
      return <ImdbPage />;
      
    case 'poems':
      return <PoemsPage />;
      
    case 'poetry':
      return <PoetryPage />;
      
    case 'poets':
      return <PoetsPage />;
      
    case 'video':
      return <VideoPage />;

    default:
      // Diğer tüm standart kategoriler (the-feed, travel, world vb.) doğrudan standart görünümü açar
      return <StandardCategoryPage />;
  }
}
