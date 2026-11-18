import React from 'react';

import BiographiesPage from '@/app/biographies/page';
import EconomyPage from '@/app/economy/page';
import ImdbPage from '@/app/imdb/page';
import PoemsPage from '@/app/poems/page';
import PoetryPage from '@/app/poetry/page';
import PoetsPage from '@/app/poets/page';
import VideoPage from '@/app/video/page';

import StandardCategoryView from '@/app/standardcategoryview/StandardCategoryView/page';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  switch (slug.toLowerCase()) {
    case 'biographies': return <BiographiesPage />;
    case 'economy': return <EconomyPage />;
    case 'imdb': return <ImdbPage />;
    case 'poems': return <PoemsPage />;
    case 'poetry': return <PoetryPage />;
    case 'poets': return <PoetsPage />;
    case 'video': return <VideoPage />;
    default:
      // Prop göndermiyoruz, bileşen URL'den kendi okuyor
      return <StandardCategoryView />;
  }
}
