import {
  Alert,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useEffect, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";

import colors from "@/src/constants/colors";
import { ImageItem } from "@/src/utils/image";
import { DescriptionSection } from "./DescriptionSection";
import { ImageSection } from "./ImageSection";

interface ExpandedImageCardProps {
  image: ImageItem;
  onClose: () => void;
  onSaveComment: (comment: string) => void;
  onDelete: () => Promise<void>;
}

const ExpandedImageCard = ({ image, onClose, onSaveComment, onDelete }: ExpandedImageCardProps) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const [comment, setComment] = useState(image.comment || "");
  const [isDeleting, setIsDeleting] = useState(false);

  const getFormattedDate = (dateString: string) => {
    if (!dateString) return "Data não disponível";

    const date = new Date(dateString);
    return (
      date.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }) +
      " às " +
      date.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  const handleSave = () => {
    onSaveComment(comment);
  };

  const handleDelete = async () => {
    if (isDeleting) return;

    Alert.alert(
      "Apagar registro",
      "Tem certeza que deseja apagar esta imagem permanentemente? Esta ação não pode ser desfeita.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Apagar",
          style: "destructive",
          onPress: async () => {
            setIsDeleting(true);
            try {
              await onDelete();
            } finally {
              setIsDeleting(false);
            }
          },
        },
      ]
    );
  };

  return (
    <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={handleClose}>
          <BlurView intensity={10} tint="dark" style={StyleSheet.absoluteFill} />
        </TouchableWithoutFeedback>

        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
            <Animated.View style={[styles.contentWrapper, { transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.container}>
              <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                <Ionicons name="close" size={24} color="red" />
              </TouchableOpacity>

              <ImageSection image={image.image_url} />

              <DescriptionSection
                photoDate={getFormattedDate(image.created_at)}
                comment={comment}
                setComment={setComment}
                onSave={handleSave}
                onDelete={handleDelete}
                isDeleting={isDeleting}
              />
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    zIndex: 999,
  },
  keyboardContainer: {
    flex: 1,
    width: "100%",
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  contentWrapper: {
    width: "90%",
    maxWidth: 345,
  },
  container: {
    width: "100%",
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 0,
    overflow: "hidden",
  },
  closeButton: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 10,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    borderRadius: 16,
    padding: 4,
  },
});

export default ExpandedImageCard;
