// Kardeş projelere giden bağlantılar. utm_content, tıklamanın sitedeki yerini ayırır.
export type PromoPlacement = 'popup' | 'home' | 'game_end';

export function withUtm(url: string, placement: PromoPlacement): string {
  return `${url}/?utm_source=futboltrivia&utm_medium=referral&utm_campaign=crosspromo&utm_content=${placement}`;
}
