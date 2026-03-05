import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Dimensions,
    Keyboard,
    Image,
    Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    interpolate,
    Extrapolate,
} from "react-native-reanimated";
import { Colors, FontSizes, Spacing, BorderRadius } from "@/constants/theme";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const scale = (size: number) => (SCREEN_WIDTH / 393) * size;
const verticalScale = (size: number) => (SCREEN_HEIGHT / 852) * size;

export default function SignUpScreen() {
    const router = useRouter();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Reanimated shared value: 0 = keyboard hidden, 1 = keyboard visible
    const keyboardProgress = useSharedValue(0);

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
            () => {
                keyboardProgress.value = withTiming(1, { duration: 300 });
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
            () => {
                keyboardProgress.value = withTiming(0, { duration: 300 });
            }
        );

        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        };
    }, []);

    // Pre-calculate dimensions to prevent calling JS functions (verticalScale/scale) inside UI thread worklets
    const PADDING_TOP_HIDDEN = verticalScale(60);
    const PADDING_TOP_VISIBLE = Platform.OS === 'ios' ? verticalScale(50) : verticalScale(30);
    const PADDING_BOTTOM_HIDDEN = verticalScale(Spacing["2xl"]);
    const PADDING_BOTTOM_VISIBLE = verticalScale(Spacing.lg);

    // Set extra bottom padding for the form container when keyboard is open so it's fully scrollable
    const FORM_PADDING_BOTTOM_HIDDEN = verticalScale(60);
    const FORM_PADDING_BOTTOM_VISIBLE = verticalScale(300);

    const ILLUS_HEIGHT_HIDDEN = scale(164);
    const ILLUS_MB_HIDDEN = verticalScale(Spacing.xl);
    const TITLE_SIZE_HIDDEN = scale(28);
    const TITLE_SIZE_VISIBLE = scale(24);

    // Animated styles for the top section (burgundy area)
    const topSectionAnimatedStyle = useAnimatedStyle(() => {
        // Interpolate padding based on keyboard visibility
        const paddingTop = interpolate(
            keyboardProgress.value,
            [0, 1],
            [PADDING_TOP_HIDDEN, PADDING_TOP_VISIBLE]
        );
        const paddingBottom = interpolate(
            keyboardProgress.value,
            [0, 1],
            [PADDING_BOTTOM_HIDDEN, PADDING_BOTTOM_VISIBLE]
        );

        return {
            paddingTop,
            paddingBottom,
        };
    });

    // Animated styles for the form container (adds bottom padding so we can scroll)
    const formContainerAnimatedStyle = useAnimatedStyle(() => {
        const paddingBottom = interpolate(
            keyboardProgress.value,
            [0, 1],
            [FORM_PADDING_BOTTOM_HIDDEN, FORM_PADDING_BOTTOM_VISIBLE]
        );
        return {
            paddingBottom,
        };
    });

    // Animated styles for the illustration
    const illustrationAnimatedStyle = useAnimatedStyle(() => {
        // Smoothly fade out and shrink the image when keyboard opens
        const opacity = interpolate(keyboardProgress.value, [0, 0.5], [1, 0], Extrapolate.CLAMP);
        const height = interpolate(keyboardProgress.value, [0, 1], [ILLUS_HEIGHT_HIDDEN, 0], Extrapolate.CLAMP);
        const marginBottom = interpolate(keyboardProgress.value, [0, 1], [ILLUS_MB_HIDDEN, 0], Extrapolate.CLAMP);
        const scaleValue = interpolate(keyboardProgress.value, [0, 1], [1, 0.8], Extrapolate.CLAMP);

        return {
            opacity,
            height,
            marginBottom,
            transform: [{ scale: scaleValue }],
        };
    });

    // Animated styles for the title text
    const titleAnimatedStyle = useAnimatedStyle(() => {
        const fontSize = interpolate(keyboardProgress.value, [0, 1], [TITLE_SIZE_HIDDEN, TITLE_SIZE_VISIBLE]);
        return {
            fontSize,
        };
    });

    const handleSignUp = () => {
        Alert.alert(
            "Coming Soon",
            "Sign up is coming soon!"
        );
    };

    const handleNavigateSignIn = () => {
        // Use replace to prevent the navigation stack from piling up indefinitely
        router.replace("/(auth)/sign-in");
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" translucent backgroundColor="transparent" />

            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
            >
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                    overScrollMode="never"
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Top Section - Burgundy */}
                    <Animated.View style={[styles.topSection, topSectionAnimatedStyle]}>
                        <Animated.Image
                            source={require("@/assets/images/signup-illustration.png")}
                            style={[styles.illustration, illustrationAnimatedStyle]}
                            resizeMode="contain"
                        />
                        <Animated.Text style={[styles.headerTitle, titleAnimatedStyle]}>
                            Create Your Account
                        </Animated.Text>
                    </Animated.View>

                    <Animated.View style={[styles.formContainer, formContainerAnimatedStyle]}>
                        {/* Full Name */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Full Name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="John Smith"
                                placeholderTextColor={Colors.textLight}
                                value={fullName}
                                onChangeText={setFullName}
                                autoCapitalize="words"
                            />
                        </View>

                        {/* Email */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="john@email.com"
                                placeholderTextColor={Colors.textLight}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>

                        {/* Password */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Password</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="••••••"
                                placeholderTextColor={Colors.textLight}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />
                        </View>

                        {/* Confirm Password */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Confirm Password</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="••••••"
                                placeholderTextColor={Colors.textLight}
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.button}
                            onPress={handleSignUp}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.buttonText}>SIGN UP</Text>
                        </TouchableOpacity>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Already Sign Up? </Text>
                            <TouchableOpacity onPress={handleNavigateSignIn}>
                                <Text style={styles.footerLink}>Sign In</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primary, // #800020
    },
    topSection: {
        alignItems: "center",
        justifyContent: "flex-end", // Push illustration down a bit
        zIndex: 0,
    },
    illustration: {
        width: scale(164),
    },
    headerTitle: {
        fontWeight: "700",
        color: Colors.white,
        textAlign: "center",
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    keyboardView: {
        flex: 1,
        zIndex: 1, // Stay above top section
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    formContainer: {
        flex: 1,
        backgroundColor: Colors.white,
        borderTopLeftRadius: scale(40),
        borderTopRightRadius: scale(40),
        paddingHorizontal: scale(32),
        paddingTop: verticalScale(40),
        // Slight shadow for the top edge
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 8,
    },
    inputGroup: {
        marginBottom: verticalScale(Spacing["2xl"]),
    },
    label: {
        fontSize: scale(FontSizes.sm),
        color: Colors.black,
        marginBottom: verticalScale(Spacing.xs),
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    input: {
        height: verticalScale(36), // Height for the input area
        fontSize: scale(FontSizes.md),
        color: Colors.black,
        borderBottomWidth: 1,
        borderBottomColor: "#C1C1C1DD", // Border from Figma
        paddingHorizontal: 0, // Inputs usually align with label text
        paddingBottom: verticalScale(8),
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    button: {
        backgroundColor: Colors.primary,
        width: "100%",
        height: verticalScale(54),
        borderRadius: BorderRadius.full,
        justifyContent: "center",
        alignItems: "center",
        marginTop: verticalScale(Spacing.xl),
        marginBottom: verticalScale(Spacing["2xl"]),
    },
    buttonText: {
        color: Colors.white,
        fontSize: scale(FontSizes.md),
        fontWeight: "700",
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: verticalScale(20),
    },
    footerText: {
        color: Colors.textLight,
        fontSize: scale(FontSizes.sm),
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
    footerLink: {
        color: Colors.black, // From Figma, Sign In is black bold
        fontSize: scale(FontSizes.sm),
        fontWeight: "700",
        ...Platform.select({
            ios: { fontFamily: "System" },
            android: { fontFamily: "sans-serif" },
        }),
    },
});
