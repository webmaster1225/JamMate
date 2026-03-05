import { useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    Dimensions,
    Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Colors, FontSizes } from "@/constants/theme";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Responsive scaling based on a 393px wide design (iPhone 14/15 base)
const scale = (size: number) => (SCREEN_WIDTH / 393) * size;
const verticalScale = (size: number) => (SCREEN_HEIGHT / 852) * size;

export default function SplashScreen() {
    const router = useRouter();

    useEffect(() => {
        // Auto-navigate to next screen after 2.5 seconds
        const timer = setTimeout(() => {
            router.replace("/welcome");
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar style="light" translucent backgroundColor="transparent" />

            <View style={styles.content}>
                {/* Treble Clef Icon */}
                <Image
                    source={require("@/assets/images/treble-clef.png")}
                    style={styles.icon}
                    resizeMode="contain"
                />

                {/* App Name */}
                <Text style={styles.appName}>JamMate</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primary,
        justifyContent: "center",
        alignItems: "center",
    },
    content: {
        alignItems: "center",
        justifyContent: "center",
    },
    icon: {
        width: scale(80),
        height: scale(100),
        tintColor: Colors.white,
        marginBottom: verticalScale(16),
    },
    appName: {
        fontSize: scale(FontSizes["4xl"]),
        fontWeight: "700",
        color: Colors.white,
        letterSpacing: 0,
        ...Platform.select({
            ios: {
                fontFamily: "System",
            },
            android: {
                fontFamily: "sans-serif",
            },
        }),
    },
});
