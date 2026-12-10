import React, { useEffect, useState } from 'react';
import { Platform, SafeAreaView, ActivityIndicator, Text, View, Alert } from 'react-native';
import Purchases from 'react-native-purchases';
import RevenueCatUI from 'react-native-purchases-ui';

// TODO: הדבק כאן את ה-Public API Key מ-RevenueCat (Project settings → API keys)
const API_KEY = Platform.select({
  ios: 'appl_XXXXXXXXXXXXXXXX',
  android: 'goog_XXXXXXXXXXXXXXXX',
});

export default function App() {
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        Purchases.configure({ apiKey: API_KEY });
      } catch (e) {
        Alert.alert('שגיאה', String(e));
      }
      setReady(true);
    })();
  }, []);

  if (!ready) return <ActivityIndicator style={{ flex: 1 }} />;

  if (done) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 22 }}>תודה! המנוי פעיל ✅</Text>
      </View>
    );
  }

  // מציג את הפייווול שבניתם ב-RevenueCat Paywall builder (ה-Offering הנוכחי)
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <RevenueCatUI.Paywall
        onPurchaseCompleted={() => setDone(true)}
        onRestoreCompleted={() => setDone(true)}
        onDismiss={() => {}}
      />
    </SafeAreaView>
  );
}
