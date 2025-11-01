import messages from '@/messages/fa.json';

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}.${NestedKeys<T[K]>}`
          : K
        : never;
    }[keyof T]
  : never;

type TranslationKey = NestedKeys<typeof messages>;

/**
 * Get nested value from object by dot notation path
 */
function getNestedValue(obj: any, path: string): string | undefined {
  return path.split('.').reduce((current, key) => current?.[key], obj);
}

/**
 * Replace placeholders in translation string with values
 */
function interpolate(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    return values[key]?.toString() || match;
  });
}

/**
 * Translation function that supports nested keys and interpolation
 * 
 * @param key - Translation key in dot notation (e.g., 'common.store' or 'common.cart.title')
 * @param values - Optional values for interpolation (e.g., {price: 1000})
 * @returns Translated string
 * 
 * @example
 * ```ts
 * t('common.store')
 * t('products.detail.price', {price: formatPrice(1000)})
 * t('common.toman', {})
 * ```
 */
export function t(key: TranslationKey, values?: Record<string, string | number>): string {
  const translation = getNestedValue(messages, key);

  if (!translation) {
    console.warn(`Translation missing for key: ${key}`);
    return key;
  }

  if (values && Object.keys(values).length > 0) {
    return interpolate(translation, values);
  }

  return translation;
}


