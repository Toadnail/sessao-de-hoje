import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function PrimaryButton({
    title,
    onPress,
    disabled,
}: {
    title: string;
    onPress: () => void;
    disabled?: boolean;
}) {
    return (
        <TouchableOpacity
            style={[styles.button, disabled && styles.disabled]}
            onPress={onPress}
            activeOpacity={0.8}
            disabled={disabled}
        >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#C9A227",
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 12,
        marginTop: 20,
        elevation: 4,
    },
    disabled: {
        opacity: 0.6,
    },
    text: {
        color: "#000",
        fontWeight: "700",
        fontSize: 16,
        letterSpacing: 1,
    },
});