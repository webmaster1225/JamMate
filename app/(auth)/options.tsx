import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    Dimensions,
    TouchableOpacity,
    Platform,
    Image,
    Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, FontSizes, Spacing, BorderRadius } from "@/constants/theme";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const scale = (size: number) => (SCREEN_WIDTH / 393) * size;
const verticalScale = (size: number) => (SCREEN_HEIGHT / 852) * size;

export default function AuthOptionsScreen() {
    const router = useRouter();

    // For the demo, we'll navigate to placeholder screens.
    // The client requested no backend functionality for this milestone.
    const handleSignIn = () => {
        router.push("/(auth)/sign-in");
    };

    const handleSignUp = () => {
        router.push("/(auth)/sign-up");
    };

    const handleSocialLogin = (platform: string) => {
        // Show a coming soon alert for the demo
        const platformName = platform.charAt(0).toUpperCase() + platform.slice(1);
        Alert.alert(
            "Coming Soon",
            `${platformName} login is coming soon!`
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" translucent backgroundColor="transparent" />

            <View style={styles.imageContainer}>
                <Image
                    source={require("@/assets/images/auth-bg.png")}
                    style={styles.image}
                    resizeMode="cover"
                />
                <LinearGradient
                    colors={["rgba(187, 18, 18, 0)", "#690004", "#690004"]}
                    locations={[0.53, 0.93, 1]}
                    style={styles.imageGradient}
                />
            </View>

            <View style={styles.contentContainer}>
                <Text style={styles.title}>Welcome</Text>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={[styles.button, styles.outlineButton]}
                        onPress={handleSignIn}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.outlineButtonText}>SIGN IN</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, styles.solidButton]}
                        onPress={handleSignUp}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.solidButtonText}>SIGN UP</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.socialSection}>
                    <Text style={styles.socialText}>Or Continue with</Text>

                    <View style={styles.socialIconsRow}>
                        <TouchableOpacity
                            style={styles.socialIconBtn}
                            onPress={() => handleSocialLogin("facebook")}
                            activeOpacity={0.8}
                        >
                            <Image
                                source={require("@/assets/images/icon-facebook.png")}
                                style={styles.socialIcon}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.socialIconBtn}
                            onPress={() => handleSocialLogin("google")}
                            activeOpacity={0.8}
                        >
                            <Image
                                source={require("@/assets/images/icon-google.png")}
                                style={styles.socialIcon}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.socialIconBtn}
                            onPress={() => handleSocialLogin("apple")}
                            activeOpacity={0.8}
                        >
                            <Image
                                source={require("@/assets/images/icon-apple.png")}
                                style={styles.socialIcon}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#690004", // Solid color blending with gradient
    },
    imageContainer: {
        width: "100%",
        height: verticalScale(485),
        position: "absolute",
        top: 0,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    imageGradient: {
        ...StyleSheet.absoluteFillObject,
    },
    contentContainer: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center",
        paddingHorizontal: Spacing["3xl"],
        paddingBottom: Platform.OS === "ios" ? verticalScale(60) : verticalScale(80),
        zIndex: 1,
    },
    title: {
        fontSize: scale(36),
        fontWeight: "700",
        color: Colors.white,
        textAlign: "center",
        marginBottom: verticalScale(Spacing["4xl"]),
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    buttonContainer: {
        width: "100%",
        gap: verticalScale(Spacing["2xl"]), // Increased from lg to 2xl for slightly more space
        marginBottom: verticalScale(Spacing["4xl"]),
    },
    button: {
        width: "100%",
        height: verticalScale(54),
        borderRadius: BorderRadius.full,
        justifyContent: "center",
        alignItems: "center",
    },
    outlineButton: {
        borderWidth: 1.5,
        borderColor: Colors.white,
        backgroundColor: "transparent",
    },
    solidButton: {
        backgroundColor: Colors.white,
    },
    outlineButtonText: {
        color: Colors.white,
        fontSize: scale(FontSizes.md),
        fontWeight: "700",
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    solidButtonText: {
        color: Colors.primary, // #800020
        fontSize: scale(FontSizes.md),
        fontWeight: "700",
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    socialSection: {
        alignItems: "center",
        width: "100%",
    },
    socialText: {
        color: Colors.white,
        fontSize: scale(FontSizes.sm),
        marginBottom: verticalScale(Spacing.xl),
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    socialIconsRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: scale(Spacing["2xl"]),
    },
    socialIconBtn: {
        width: scale(44),
        height: scale(44),
        justifyContent: "center",
        alignItems: "center",
    },
    socialIcon: {
        width: "100%",
        height: "100%",
    },
});
