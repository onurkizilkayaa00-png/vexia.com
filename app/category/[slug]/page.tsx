import React from 'react';

// Özel tasarımlı sayfalarımız
import EconomyPage from '@/app/economy/page'; 
import VideoPage from '@/app/video/page'; 

// Ortak şablon bileşenimiz
import StandardCategoryView from '@/app/standardcategoryview/page';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  switch (slug.toLowerCase()) {
    case 'economy':
    case 'biographies':
      return <EconomyPage />;
      
    case 'video':
      return <VideoPage />;

    default:
      return <StandardCategoryView />;
  }
}
