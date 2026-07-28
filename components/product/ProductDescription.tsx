import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type ProductDescriptionProps = {
  description: string;
  brand: string;
  specifications?: Record<string, string>;
};

const FALLBACK_DETAILS = [
  { label: 'Calce', value: 'regular' },
  { label: 'Puntera', value: 'redondeada' },
  { label: 'Cierre', value: 'cordones' },
  { label: 'Base', value: 'baja' },
];

const FALLBACK_COMPOSITION = [
  {
    label: 'Exterior',
    value: '24% Textil, 3.5% Sintético, 52.5% Piel reconstituida, 20% Piel de vacuno',
  },
  { label: 'Forro', value: '100% Textil' },
  { label: 'Plantilla', value: '100% Textil' },
  { label: 'Suela', value: '100% Goma' },
];

const COMPOSITION_KEYS = ['Exterior', 'Forro', 'Plantilla', 'Suela', 'Capellada'];
const SKIP_KEYS = ['Artículo', 'Color'];

export function ProductDescription({
  description,
  brand,
  specifications = {},
}: ProductDescriptionProps) {
  const colors = useThemeColors();
  const [expanded, setExpanded] = useState(false);

  const { details, composition, extraLines } = useMemo(() => {
    const entries = Object.entries(specifications);
    const compositionRows = entries
      .filter(([key]) => COMPOSITION_KEYS.some((k) => key.toLowerCase().includes(k.toLowerCase())))
      .map(([label, value]) => ({ label, value }));

    const detailRows = entries
      .filter(
        ([key]) =>
          !SKIP_KEYS.includes(key) &&
          !COMPOSITION_KEYS.some((k) => key.toLowerCase().includes(k.toLowerCase())),
      )
      .map(([label, value]) => ({
        label,
        value: value === 'Sí' ? '' : value,
      }));

    const extras = detailRows.filter((row) => !row.value).map((row) => row.label);
    const labeledDetails = detailRows.filter((row) => row.value);

    return {
      details: labeledDetails.length > 0 ? labeledDetails : FALLBACK_DETAILS,
      composition: compositionRows.length > 0 ? compositionRows : FALLBACK_COMPOSITION,
      extraLines: extras.length > 0 ? extras : ['Incluye un segundo par de cordones'],
    };
  }, [specifications]);

  return (
    <View style={{ gap: 12 }}>
      <Text
        style={{
          color: colors.text,
          fontSize: 18,
          fontWeight: '700',
          textTransform: 'uppercase',
        }}
      >
        Descripción
      </Text>

      <Text style={{ color: colors.textSecondary, fontSize: 15, lineHeight: 23 }}>
        {description}
      </Text>

      <Pressable onPress={() => setExpanded((prev) => !prev)} hitSlop={8}>
        <Text
          style={{
            color: colors.text,
            fontSize: 14,
            fontWeight: '700',
            textDecorationLine: 'underline',
            textTransform: 'uppercase',
          }}
        >
          {expanded ? 'Ver menos' : 'Ver más'}
        </Text>
      </Pressable>

      {expanded ? (
        <View style={{ gap: 28, marginTop: 8 }}>
          <View style={{ gap: 12 }}>
            <Text
              style={{
                color: colors.text,
                fontSize: 16,
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: 0.4,
              }}
            >
              Detalles
            </Text>
            {details.map((row) => (
              <Text key={row.label} style={{ color: colors.text, fontSize: 14, lineHeight: 22 }}>
                <Text style={{ fontWeight: '700' }}>{row.label}: </Text>
                {row.value}
              </Text>
            ))}
            {extraLines.map((line) => (
              <Text key={line} style={{ color: colors.text, fontSize: 14, lineHeight: 22 }}>
                {line}
              </Text>
            ))}
            <Text style={{ color: colors.text, fontSize: 14, lineHeight: 22 }}>
              Detalles de la marca {brand.toUpperCase()}
            </Text>
          </View>

          <View style={{ gap: 12 }}>
            <Text
              style={{
                color: colors.text,
                fontSize: 16,
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: 0.4,
              }}
            >
              Composición y materiales
            </Text>
            {composition.map((row) => (
              <Text key={row.label} style={{ color: colors.text, fontSize: 14, lineHeight: 22 }}>
                <Text style={{ fontWeight: '700' }}>{row.label}: </Text>
                {row.value}
              </Text>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
}
