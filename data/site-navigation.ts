export const siteMission = '自分の可能性を、思う存分試す。';
export const siteTaglineLines = ['強くなることに、', '没頭しよう。'] as const;
export const siteTagline = siteTaglineLines.join('');

export const mainLinks = [
  { href: '/project', label: 'プロダクト' },
  { href: '/lab', label: 'ラボ' },
  { href: '/journal', label: 'ジャーナル' },
  { href: '/about', label: 'SAについて' },
];

export const saTraining = {
  href: '/project/sa-training',
  appStoreHref: 'https://apps.apple.com/jp/app/sa-training/id6809072425',
  label: 'SA Training',
  priceLabel: '300円・買い切り',
  iconSrc: '/sa-training/icon.jpg',
  description: 'その場で種目を選び、前回の重量と回数を見ながら、今日のセットを記録できるiPhoneアプリ。',
};

export const trainerPath = {
  href: '/project/trainer-path',
  appStoreHref: 'https://apps.apple.com/jp/app/id6822549505',
  label: 'トレーナーパス',
  iconSrc: '/trainer-path/icon.jpg',
  description: 'CPT・CSCSの資格学習と、食事指導やクライアント対応などのケース学習をまとめたiPhone・iPad向けアプリ。',
};

export const mobileApps: {
  href: string;
  label: string;
  description: string;
  iconSrc: string;
  priceLabel?: string;
}[] = [
  saTraining,
  {
    href: '/project/handball-lab',
    label: 'Handball Lab',
    iconSrc: '/handball-lab-icon.png',
    description: 'ハンドボールの配置とプレーをつくり、ステップ再生や動画共有ができるiPhoneアプリ。',
  },
  trainerPath,
];
