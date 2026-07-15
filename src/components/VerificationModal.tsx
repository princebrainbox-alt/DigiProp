import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function VerificationModal({ visible, onClose }: Props) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const inputRef = useRef<TextInput | null>(null);

  useEffect(() => {
    if (visible) {
      setCode("");
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [visible]);

  useEffect(() => {
    if (code.length === 6) {
      // Navigate to home when 6 digits entered
      onClose();
      router.replace("/");
    }
  }, [code]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.centered}
      >
        <View style={styles.overlay} />
        <View style={styles.container}>
          <Text style={styles.title}>Enter verification code</Text>
          <Text style={styles.subtitle}>
            We sent a 6-digit code to your email. Enter it below to continue.
          </Text>

          <View style={styles.inputsRow}>
            <TextInput
              ref={inputRef}
              value={code}
              onChangeText={(t) =>
                setCode(t.replace(/[^0-9]/g, "").slice(0, 6))
              }
              keyboardType="number-pad"
              returnKeyType="done"
              maxLength={6}
              style={styles.hiddenInput}
              autoFocus
            />

            {Array.from({ length: 6 }).map((_, i) => (
              <View key={i} style={styles.digitBox}>
                <Text style={styles.digitText}>{code[i] ?? ""}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.okButton} onPress={onClose}>
            <Text style={styles.okText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  overlay: { ...StyleSheet.absoluteFill, backgroundColor: "rgba(0,0,0,0.25)" },
  container: {
    width: "88%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
  },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 6, color: "#0f1724" },
  subtitle: {
    fontSize: 14,
    color: "#68728f",
    textAlign: "center",
    marginBottom: 20,
  },
  inputsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  hiddenInput: { position: "absolute", opacity: 0, height: 0, width: 0 },
  digitBox: {
    width: 44,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e6e9f2",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 6,
  },
  digitText: { fontSize: 20, fontWeight: "600", color: "#0f1724" },
  okButton: { marginTop: 20 },
  okText: { color: "#6b7280", fontSize: 16 },
});
