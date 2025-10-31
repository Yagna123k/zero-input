import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { CheckCircle, TrendingUp, ThumbsUp, ThumbsDown } from 'lucide-react-native';
import { MOCK_RECENT_APPS } from '../Constants';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import TopNav from '../components/TopNav';

type FeedbackNavigationProp = StackNavigationProp<RootStackParamList, 'Feedback'>;

interface Props { navigation: FeedbackNavigationProp }

const feedbackReasons = [
    { id: 'wrong_app', label: 'Wrong app predicted' },
    { id: 'wrong_time', label: 'Wrong time' },
    { id: 'wrong_context', label: 'Wrong context / location' },
    { id: 'other', label: 'Other' },
];

const Feedback: React.FC<Props> = ({ navigation }) => {
    const [feedbackType, setFeedbackType] = useState<'positive' | 'negative' | null>(null);
    const [reason, setReason] = useState<string | null>(null);
    const [isCommentVisible, setIsCommentVisible] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [selectedApp, setSelectedApp] = useState<string | null>(null);

    const handleFeedbackTypeSelect = (type: 'positive' | 'negative') => {
        setFeedbackType(type);
        if (type === 'positive') setReason(null);
    };

    const handleSubmit = () => {
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFeedbackType(null);
            setReason(null);
            setIsCommentVisible(false);
            setSelectedApp(null);
        }, 4000);
    };

    if (submitted) {
        return (
            <View style={styles.centered}>
                <Text style={styles.thanksTitle}>✨ Thanks!</Text>
                <Text style={styles.thanksText}>ZeroInput just got a little smarter.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
            <TopNav />

            <View style={styles.header}>
                <Text style={styles.title}>Your Insights</Text>
            </View>
            {/* Feedback Type */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>How was today’s prediction?</Text>
                <View style={styles.row}>
                    <TouchableOpacity
                        style={[styles.feedbackButton, feedbackType === 'positive' && styles.feedbackButtonSelected]}
                        onPress={() => handleFeedbackTypeSelect('positive')}
                    >
                        <ThumbsUp size={18} color={feedbackType === 'positive' ? 'white' : '#A1A1A3'} />
                        <Text style={[styles.feedbackText, feedbackType === 'positive' && { color: 'white' }]}>Accurate</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.feedbackButton, feedbackType === 'negative' && styles.feedbackButtonSelected]}
                        onPress={() => handleFeedbackTypeSelect('negative')}
                    >
                        <ThumbsDown size={18} color={feedbackType === 'negative' ? 'white' : '#A1A1A3'} />
                        <Text style={[styles.feedbackText, feedbackType === 'negative' && { color: 'white' }]}>Missed It</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Negative Feedback Reasons */}
            {feedbackType === 'negative' && (
                <View style={styles.card}>
                    <Text style={styles.cardSubtitle}>What happened?</Text>
                    {feedbackReasons.map(r => (
                        <TouchableOpacity
                            key={r.id}
                            style={[styles.reasonButton, reason === r.id && styles.reasonButtonSelected]}
                            onPress={() => setReason(r.id)}
                        >
                            <Text style={styles.reasonText}>{r.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}

            {/* Wrong App Selection */}
            {reason === 'wrong_app' && (
                <View style={styles.card}>
                    <Text style={styles.cardSubtitle}>Which app should have been predicted?</Text>
                    <Picker
                        selectedValue={selectedApp}
                        onValueChange={(itemValue) => setSelectedApp(itemValue)}
                        style={styles.picker}
                    >
                        <Picker.Item label="Select an app..." value="" />
                        {MOCK_RECENT_APPS.map(app => (
                            <Picker.Item key={app.id} label={app.name} value={app.id} />
                        ))}
                    </Picker>
                    <Text style={styles.optionalText}>We’ll learn from this next time. All data stays on your device.</Text>
                </View>
            )}

            {/* Comment Section */}
            <View style={styles.card}>
                {isCommentVisible ? (
                    <View>
                        <Text style={styles.cardSubtitle}>Anything you'd like to tell us?</Text>
                        <TextInput
                            multiline
                            numberOfLines={4}
                            placeholder="Tap to type..."
                            placeholderTextColor="#A1A1A3"
                            style={styles.textArea}
                        />
                    </View>
                ) : (
                    <TouchableOpacity onPress={() => setIsCommentVisible(true)}>
                        <Text style={styles.commentText}>Anything you'd like to tell us?</Text>
                    </TouchableOpacity>
                )}
                <Text style={styles.optionalText}>Optional — helps improve prediction logic.</Text>
            </View>

            {/* Last Feedback Info */}
            <View style={[styles.card, styles.row]}>
                <View style={styles.iconWrapper}>
                    <CheckCircle size={24} color="#4ade80" />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.reasonText}>Your last feedback:</Text>
                    <Text style={styles.feedbackText}>Corrected Spotify prediction (3 days ago)</Text>
                    <View style={styles.trendRow}>
                        <TrendingUp size={14} color="#4ade80" strokeWidth={2.5} />
                        <Text style={styles.trendSmall}>Accuracy improved by +3% since then</Text>
                    </View>
                </View>
            </View>

            {/* Submit Button */}
            {feedbackType && (
                <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                    <Text style={styles.submitText}>Submit Feedback</Text>
                </TouchableOpacity>
            )}

        </ScrollView>
    );
};

export const styles = StyleSheet.create({
    // Main container for the scroll view
    container: {
        flex: 1,
        backgroundColor: '#1C1C1E',
        padding: 16,
    },
    header: {
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        color: '#fff',
        fontWeight: 'bold',
    },
    // Centered view for the "Thanks" message
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: '60%',
    },

    // "Thanks" title text
    thanksTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FF4C29',
        marginBottom: 8,
    },

    // "Thanks" description text
    thanksText: {
        fontSize: 16,
        color: '#A1A1A3',
    },

    // Card container
    card: {
        backgroundColor: '#2C2C2E',
        borderRadius: 24,
        padding: 16,
        marginBottom: 16,
    },

    // Card title text
    cardTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#A1A1A3',
        marginBottom: 8,
        textAlign: 'center',
    },

    // Card subtitle text
    cardSubtitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#A1A1A3',
        marginBottom: 8,
    },

    // Row container for horizontal layouts
    row: {
        flexDirection: 'row',
        gap: 12, // React Native >= 0.70 supports gap
        justifyContent: 'space-between',
        marginBottom: 8,
    },

    // Feedback button style
    feedbackButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 12,
        borderRadius: 24,
        backgroundColor: '#1C1C1E',
    },

    // Feedback button when selected
    feedbackButtonSelected: {
        backgroundColor: '#FF4C29',
    },

    // Feedback text inside button
    feedbackText: {
        color: '#A1A1A3',
        fontWeight: '600',
    },

    // Negative feedback reason button
    reasonButton: {
        padding: 12,
        borderRadius: 16,
        backgroundColor: '#1C1C1E',
        marginBottom: 8,
    },

    // Negative reason button selected
    reasonButtonSelected: {
        backgroundColor: 'rgba(255,76,41,0.2)',
    },

    // Text inside reason button
    reasonText: {
        color: '#A1A1A3',
        fontWeight: '500',
    },

    // Picker for app selection
    picker: {
        backgroundColor: '#1C1C1E',
        borderRadius: 16,
        color: '#A1A1A3',
        marginBottom: 8,
    },

    // Optional text below picker or comment
    optionalText: {
        fontSize: 12,
        color: '#A1A1A3',
        textAlign: 'center',
        marginTop: 4,
    },

    // Comment placeholder text
    commentText: {
        color: '#A1A1A3',
        textAlign: 'center',
        paddingVertical: 8,
    },

    // Text area for user comment
    textArea: {
        backgroundColor: '#1C1C1E',
        borderColor: '#3A3A3C',
        borderWidth: 1,
        borderRadius: 16,
        padding: 12,
        color: '#A1A1A3',
        textAlignVertical: 'top',
    },

    // Icon wrapper for last feedback
    iconWrapper: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: 'rgba(44,44,46,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },

    // Row for trend info
    trendRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
    },

    // Trend text (green)
    trendText: {
        color: '#4ade80',
        fontWeight: '600',
        fontSize: 14,
    },

    // Small trend text
    trendSmall: {
        color: '#4ade80',
        fontSize: 12,
    },

    // Submit button container
    submitButton: {
        backgroundColor: '#FF4C29',
        borderRadius: 24,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 16,
    },

    // Submit button text
    submitText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 16,
    },
});

export default Feedback;