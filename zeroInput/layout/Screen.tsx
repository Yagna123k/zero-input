import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import TopNav from '../components/TopNav';

interface ScreenProps {
    title: string;
    children: React.ReactNode;
}

const Screen: React.FC<ScreenProps> = ({ title, children }) => {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <TopNav />
            <Text style={styles.title}>{title}</Text>
            {children}
        </ScrollView>
    );
};

export default Screen;

const styles = StyleSheet.create({
    container: {
        padding: 20,
        paddingTop: 20,
        backgroundColor: '#1C1C1E',
        flexGrow: 1,
    },
    title: {
        fontSize: 32,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom:24
    },
});