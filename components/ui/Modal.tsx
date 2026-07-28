import { Modal as RNModal, Pressable, View, type ModalProps } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type AppModalProps = ModalProps & {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function Modal({ visible, onClose, children, ...rest }: AppModalProps) {
  const colors = useThemeColors();

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      {...rest}
    >
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: colors.overlay,
          justifyContent: 'center',
          padding: 24,
        }}
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={{
            backgroundColor: colors.surface,
            borderRadius: 24,
            padding: 20,
          }}
        >
          {children}
        </Pressable>
      </Pressable>
    </RNModal>
  );
}
