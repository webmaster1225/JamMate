import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    Dimensions,
    TouchableOpacity,
    Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, FontSizes, Spacing, BorderRadius } from "@/constants/theme";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Responsive scaling based on a 393px wide design (iPhone 14/15 base)
const scale = (size: number) => (SCREEN_WIDTH / 393) * size;
const verticalScale = (size: number) => (SCREEN_HEIGHT / 852) * size;

export default function WelcomeScreen() {
    const router = useRouter();

    const handleStartAdventure = () => {
        // Navigate to Sign Up screen per Figma spec
        router.push("/(auth)/options");
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" translucent backgroundColor="transparent" />

            <ImageBackground
                source={require("@/assets/images/welcome-bg.png")}
                style={styles.background}
                resizeMode="cover"
            >
                {/* Dark gradient overlay for text readability at bottom */}
                <LinearGradient
                    colors={["transparent", "rgba(0,0,0,0.6)", "rgba(0,0,0,1)"]}
                    style={styles.gradientOverlay}
                    locations={[0.4, 0.7, 1]}
                >
                    <View style={styles.contentContainer}>
                        <Text style={styles.title}>
                            <Text>By musicians for</Text>
                            {"\n"}
                            <Text>musicians</Text>
                        </Text>

                        <Text style={styles.subtitle}>Connect • Create • Compose</Text>

                        <TouchableOpacity
                            style={styles.button}
                            onPress={handleStartAdventure}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.buttonText}>Start Adventure Now</Text>
                        </TouchableOpacity>
                    </View>
                </LinearGradient>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.black,
    },
    background: {
        flex: 1,
        width: "100%",
        height: "100%",
    },
    gradientOverlay: {
        flex: 1,
        justifyContent: "flex-end", // Align content to the bottom
        paddingHorizontal: Spacing["2xl"],
        paddingBottom: Platform.OS === "ios" ? verticalScale(50) : verticalScale(70),
    },
    contentContainer: {
        alignItems: "center",
    },
    title: {
        fontSize: scale(24),
        fontWeight: "700",
        color: Colors.white,
        textAlign: "center",
        marginBottom: verticalScale(16),
        lineHeight: scale(24 * 1.2), // Figma says 100% line-height, but 1.2 adds a bit of breath
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    subtitle: {
        fontSize: scale(16),
        fontWeight: "400",
        color: Colors.white,
        textAlign: "center",
        marginBottom: verticalScale(Spacing["4xl"]),
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    button: {
        backgroundColor: Colors.primary, // #800020
        width: "100%", // Full width minus padding
        maxWidth: scale(320), // Cap width on larger screens like iPads
        height: verticalScale(54),
        borderRadius: BorderRadius.full,
        justifyContent: "center",
        alignItems: "center",
    },
    buttonText: {
        color: Colors.white,
        fontSize: scale(FontSizes.lg),
        fontWeight: "700",
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
});
