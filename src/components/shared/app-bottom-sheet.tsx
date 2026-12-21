import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { XIcon } from 'phosphor-react-native';
import { forwardRef, useCallback, useImperativeHandle, useRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/shared/app-text';
import { Fonts, FontSizes, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type AppBottomSheetRef = { present: () => void; dismiss: () => void };

type Props = { title: string; children: ReactNode; onDismiss?: () => void };

/** Sizes to its content. Same title/close header layout as Qart's sheets. */
export const AppBottomSheet = forwardRef<AppBottomSheetRef, Props>(
  ({ title, children, onDismiss }, ref) => {
    const theme = useTheme();
    const insets = useSafeAreaInsets();
    const modalRef = useRef<BottomSheetModal>(null);

    useImperativeHandle(ref, () => ({
      present: () => modalRef.current?.present(),
      dismiss: () => modalRef.current?.dismiss(),
    }));

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} pressBehavior="close" opacity={0.45} />
      ),
      [],
    );

    return (
      <BottomSheetModal
        ref={modalRef}
        enableDynamicSizing
        onDismiss={onDismiss}
        backdropComponent={renderBackdrop}
        backgroundStyle={{ backgroundColor: theme.background, borderRadius: Radius.lg + 8 }}
        handleIndicatorStyle={{ backgroundColor: theme.border, width: 40 }}
      >
        <BottomSheetView style={{ paddingHorizontal: Spacing.four - 4, paddingBottom: Math.max(insets.bottom, Spacing.three) + Spacing.three }}>
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <Text style={{ fontFamily: Fonts.semibold, fontSize: FontSizes.size16, color: theme.textSecondary }}>{title}</Text>
            <Pressable
              accessibilityLabel="Close"
              onPress={() => modalRef.current?.dismiss()}
              style={[styles.close, { backgroundColor: theme.cardSelected }]}
            >
              <XIcon size={20} color={theme.text} weight="bold" />
            </Pressable>
          </View>
          {children}
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);
AppBottomSheet.displayName = 'AppBottomSheet';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: Spacing.three - 4,
    marginBottom: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  close: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
});
