import { MetadataRoute } from 'next';
import { ARCHIVE } from '@/content/arsiv';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://futboltrivia.com.tr';
  const today = new Date().toISOString().split('T')[0];

  const pages: { route: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { route: '',                    priority: 1.0, changeFrequency: 'daily'   },
    { route: '/kariyer-yolu',          priority: 0.9, changeFrequency: 'daily'   },
    { route: '/kariyer-yolu/kolay',    priority: 0.8, changeFrequency: 'weekly'  },
    { route: '/kariyer-yolu/zor',      priority: 0.8, changeFrequency: 'weekly'  },
    { route: '/top10',                 priority: 0.9, changeFrequency: 'daily'   },
    { route: '/top10/kolay',           priority: 0.8, changeFrequency: 'weekly'  },
    { route: '/top10/zor',             priority: 0.8, changeFrequency: 'weekly'  },
    { route: '/listeyi-tamamla',       priority: 0.9, changeFrequency: 'daily'   },
    { route: '/listeyi-tamamla/kolay', priority: 0.8, changeFrequency: 'weekly'  },
    { route: '/listeyi-tamamla/zor',   priority: 0.8, changeFrequency: 'weekly'  },
    { route: '/kadro-bul',             priority: 0.9, changeFrequency: 'daily'   },
    { route: '/kadro-bul/kolay',       priority: 0.8, changeFrequency: 'weekly'  },
    { route: '/kadro-bul/zor',         priority: 0.8, changeFrequency: 'weekly'  },
    { route: '/arsiv',                 priority: 0.7, changeFrequency: 'weekly'  },
    ...ARCHIVE.map(({ slug }) => ({ route: `/arsiv/${slug}`, priority: 0.6, changeFrequency: 'monthly' as const })),
    { route: '/hakkimizda',         priority: 0.6, changeFrequency: 'monthly' },
    { route: '/iletisim',           priority: 0.6, changeFrequency: 'monthly' },
    { route: '/sss',                priority: 0.6, changeFrequency: 'monthly' },
    { route: '/kullanim-sartlari',   priority: 0.4, changeFrequency: 'yearly'  },
    { route: '/gizlilik',           priority: 0.4, changeFrequency: 'yearly'  },
  ];

  return pages.map(({ route, priority, changeFrequency }) => ({
    url: `${baseUrl}${route}`,
    // Yalnızca günlük değişen sayfalar için tarih bildirilir
    ...(changeFrequency === 'daily' || changeFrequency === 'weekly' ? { lastModified: today } : {}),
    changeFrequency,
    priority,
  }));
}