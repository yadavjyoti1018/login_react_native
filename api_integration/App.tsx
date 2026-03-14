import React from 'react';
import { View,Text, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App: React.FC = () => {
    return (
        <SafeAreaProvider style={{flex: 1}}>
            <View style={styles.container}>s   
            <Text>Welcome to the App!</Text>
            </View>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default App;