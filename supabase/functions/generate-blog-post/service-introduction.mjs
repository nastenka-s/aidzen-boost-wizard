// Apply only to unpublished payloads; saved published prose must never be migrated.
export function withServiceIntroduction(article, ctaUrl) {
  if (article.serviceIntroduction) return article;
  const closing = (article.conclusion || '').trim();
  const service = /Нейродзен/i.test(closing)
    ? closing
    : 'В Нейродзене можно построить натальную карту, Матрицу судьбы и личный прогноз по дате, времени и месту рождения. Первые три расчёта бесплатны.';
  const intro = [service, ...(!/Нейродзен/i.test(closing) && closing ? [closing] : []), ...(article.intro || [])];
  if (!intro.some(p => p.includes('Рассчитать личный прогноз:'))) intro[0] += ` Рассчитать личный прогноз: ${ctaUrl}`;
  return { ...article, intro, conclusion: '', serviceIntroduction: true };
}