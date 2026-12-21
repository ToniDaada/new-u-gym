import { EyeIcon, EyeSlashIcon } from 'phosphor-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, View, type TextInputProps } from 'react-native';

import { Text, TextInput } from '@/components/shared/app-text';
import { Fonts, FontSizes, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = TextInputProps & {
  label: string;
  error?: string;
  secure?: boolean;
  prefix?: string;
};

export function AuthField({ label, error, secure, prefix, style, ...rest }: Props) {
  const theme = useTheme();
  const [hidden, setHidden] = useState(!!secure);
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrap}>
      <Text variant="label" style={{ marginBottom: Spacing.two }}>{label}</Text>
      <View
        style={[
          styles.box,
          {
            backgroundColor: theme.card,
            borderColor: error ? theme.error : focused ? theme.primary : theme.border,
          },
        ]}
      >
        {prefix ? <Text variant="strong" color="textSecondary">{prefix}</Text> : null}
        <TextInput
          {...rest}
          secureTextEntry={hidden}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          placeholderTextColor={theme.textSecondary}
          style={[styles.input, { color: theme.text }, style]}
        />
        {secure ? (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10} accessibilityLabel={hidden ? 'Show password' : 'Hide password'}>
            {hidden ? (
              <EyeIcon size={20} color={theme.textSecondary} weight="fill" />
            ) : (
              <EyeSlashIcon size={20} color={theme.textSecondary} weight="fill" />
            )}
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text variant="small" color="error" style={{ marginTop: Spacing.one + 2 }}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: Spacing.three },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderWidth: 1,
    borderRadius: Radius.md - 2,
    borderCurve: 'continuous',
    paddingHorizontal: Spacing.three,
  },
  input: { flex: 1, paddingVertical: Spacing.three, fontFamily: Fonts.medium, fontSize: FontSizes.size14 },
});
