import React from 'react';

// Özel tasarımlı sayfalarımız (kendi klasörlerinde duruyorlar)
import EconomyPage from '@/app/economy/page'; 
import VideoPage from '@/app/video/page'; 

// Az önce kodlarını eklediğin ortak şablon dosyamız
import StandardCategoryView from '@/app/standardcategoryview/page';

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  // Gelen kategori adına (slug) bakarak hangi tasarımın açılacağını seçiyoruz
  switch (slug.toLowerCase()) {
    case 'economy':
    case 'biographies':
      return <EconomyPage />; // Özel economy tasarımı
      
    case 'video':
      return <VideoPage />; // Özel video tasarımı

    default:
      // world, politics, tech, travel gibi diğer TÜM standart kategoriler
      // doğrudan ortak şablona gider ve hangi kategoride olduğunu (slug) bilir.
      return <StandardCategoryView slug={slug} />;
  }
}
