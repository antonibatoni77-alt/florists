/**
 * Rule-based placement recommendation generator. Deliberately not one
 * hardcoded phrase — each independent condition below contributes its own
 * sentence, so the final list adapts to whatever data the sources actually
 * provided.
 */
export function generateRecommendations(input: {
  sunlightCategories?: string[];
  minTempC?: number;
}): string[] {
  const recommendations: string[] = [];
  const sunlight = (input.sunlightCategories ?? []).join(' ').toLowerCase();

  if (sunlight.includes('full_sun') || sunlight.includes('full sun')) {
    recommendations.push('Ставь на южное окно, растению нужно много прямого света');
  } else if (sunlight.includes('part') || sunlight.includes('filtered')) {
    recommendations.push('Восточное или западное окно, рассеянный свет');
  } else if (sunlight.includes('shade')) {
    recommendations.push('Не нужен яркий свет, подойдёт место подальше от окна');
  }

  if (typeof input.minTempC === 'number') {
    if (input.minTempC < 5) {
      recommendations.push('Не боится прохлады, можно держать на застеклённом балконе');
    } else if (input.minTempC > 15) {
      recommendations.push('Боится холода, убирай подальше от окна зимой');
    }
  }

  return recommendations;
}
