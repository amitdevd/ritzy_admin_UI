import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients } from '@/theme';
import { Button, Input, RadioGroup, Row } from './primitives';
import { FadeIn, Pulse, overlay } from './motion';
import { styles as s } from '@/styles/components/ui/modals.styles';

export function AppModal({
  visible,
  onClose,
  title,
  children,
  width = 520,
  footer,
}: {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  width?: number;
  footer?: React.ReactNode;
}) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.overlay} onPress={onClose}>
        <FadeIn from="scale" duration={260} style={[s.appModalBlock, { maxWidth: width }]}>
        <Pressable style={s.sheet}>
          <LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.topBar} />
          <View style={s.header}>
            <Text style={s.title}>{title}</Text>
            <Pressable onPress={onClose} hitSlop={10} style={s.close} accessibilityLabel="Close">
              <Ionicons name="close" size={18} color={colors.text} />
            </Pressable>
          </View>
          <ScrollView style={s.appModalScroll} contentContainerStyle={s.appModalContent}>
            {children}
          </ScrollView>
          {footer && <View style={s.footer}>{footer}</View>}
        </Pressable>
        </FadeIn>
      </Pressable>
    </Modal>
  );
}

/** Green-check confirmation used after every successful action in the wireframes. Auto-closes. */
export function SuccessModal({ message, onClose }: { message: string | null; onClose: () => void }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, 1800);
    return () => clearTimeout(t);
  }, [message, onClose]);
  return (
    <Modal transparent visible={!!message} animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.overlay} onPress={onClose}>
        <FadeIn from="scale" duration={240} style={s.successModalBlock}>
          <View style={[s.sheet, s.successModalBlock2]}>
            <View style={s.successModalBlock3}>
              <Pulse color={colors.success} size={76} />
              <FadeIn from="pop" delay={120}>
                <LinearGradient colors={gradients.success} style={s.successIcon}>
                  <Ionicons name="checkmark" size={38} color="#fff" />
                </LinearGradient>
              </FadeIn>
            </View>
            <FadeIn delay={260} offset={8}>
              <Text style={[s.title, s.successModalText]}>{message}</Text>
            </FadeIn>
          </View>
        </FadeIn>
      </Pressable>
    </Modal>
  );
}

export function ConfirmModal({
  visible,
  title = 'Are you sure?',
  message,
  confirmText = 'Yes',
  onConfirm,
  onClose,
  danger,
}: {
  visible: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  onConfirm: () => void;
  onClose: () => void;
  danger?: boolean;
}) {
  return (
    <AppModal visible={visible} onClose={onClose} title={title} width={420}>
      <Text style={s.body}>{message}</Text>
      <Row style={s.confirmModalRow}>
        <Button title="No" variant="ghost" onPress={onClose} />
        <Button title={confirmText} variant={danger ? 'danger' : 'primary'} onPress={onConfirm} />
      </Row>
    </AppModal>
  );
}

/** Cancel-ride style modal: radio reasons + optional free text. */
export function ReasonModal({
  visible,
  title,
  question,
  reasons,
  freeText,
  onSubmit,
  onClose,
}: {
  visible: boolean;
  title: string;
  question?: string;
  reasons?: string[];
  freeText?: boolean;
  onSubmit: (reason: string) => void;
  onClose: () => void;
}) {
  const [val, setVal] = useState(reasons?.[0] ?? '');
  const [text, setText] = useState('');
  return (
    <AppModal visible={visible} onClose={onClose} title={title} width={460}>
      {!!question && <Text style={[s.body, s.reasonModalText]}>{question}</Text>}
      {reasons && (
        <>
          <Text style={[s.body, s.reasonModalLabel]}>Select reason for cancellation</Text>
          <RadioGroup options={reasons} value={val} onChange={setVal} />
        </>
      )}
      {freeText && <Input multiline placeholder="Add reason…" value={text} onChangeText={setText} containerStyle={s.reasonModalField} />}
      <Button title="Submit" onPress={() => onSubmit(freeText ? text : val)} style={s.reasonModalButton} />
    </AppModal>
  );
}

/** Send Message / notification composer (title + description). */
export function SendMessageModal({ visible, onClose, onSend, to }: { visible: boolean; onClose: () => void; onSend: () => void; to?: string }) {
  return (
    <AppModal visible={visible} onClose={onClose} title={to ? `Send Message · ${to}` : 'Send Message'}>
      <View style={s.sendMessageModalBlock}>
        <Input label="Notification Title" placeholder="Enter title" />
        <Input label="Notification Description" placeholder="Write your message…" multiline />
        <Button title="Send" icon="paper-plane-outline" onPress={onSend} style={s.sendMessageModalButton} />
      </View>
    </AppModal>
  );
}

export const CANCEL_REASONS = ['Customer requested cancellation', 'Driver not reachable', 'Vehicle issue', 'Duplicate booking'];

[AppModal, SuccessModal, ConfirmModal, ReasonModal, SendMessageModal].forEach(overlay);
